import { NextResponse } from "next/server";
import { MAX_PAYLOAD_BYTES, isAllowedOrigin, logBotTrap, payloadTooLarge } from "@/lib/security";
import { saveSubmission } from "@/lib/submissions";
import { pkTimeNow, sendNotifyAppAlert } from "@/lib/ntfy";

const attempts = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  if (payloadTooLarge(request)) {
    await logBotTrap("contact", request, "oversized-payload");
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }
  if (!isAllowedOrigin(request)) {
    await logBotTrap("contact", request, "bad-origin");
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return NextResponse.json({ error: "Too many enquiries from this connection. Please wait before trying again." }, { status: 429 });
  attempts.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_PAYLOAD_BYTES) {
      await logBotTrap("contact", request, "oversized-payload");
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch { return NextResponse.json({ error: "Invalid enquiry." }, { status: 400 }); }
  if (clean(body.website, 100)) {
    await logBotTrap("contact", request, "honeypot");
    return NextResponse.json({ ok: true });
  }

  const enquiry = {
    name: clean(body.name, 100),
    email: clean(body.email, 160),
    company: clean(body.company, 120),
    service: clean(body.service, 80),
    message: clean(body.message, 4000),
    consent: body.consent === "on" || body.consent === true,
    source: "coretechsolution.site contact form",
    receivedAt: new Date().toISOString(),
  };
  if (!enquiry.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email) || enquiry.message.length < 10 || !enquiry.consent) {
    return NextResponse.json({ error: "Please complete the required fields with a valid email and project details." }, { status: 400 });
  }

  // Primary route: save to Supabase so the enquiry reaches the admin
  // dashboard even while the hello@ mailbox is not receiving mail.
  const saved = await saveSubmission({
    type: "contact",
    name: enquiry.name,
    email: enquiry.email,
    brand: "CoreTechSolution",
    reference: enquiry.company,
    message: enquiry.message,
    details: { service: enquiry.service, company: enquiry.company },
  });
  if (saved) {
    await sendNotifyAppAlert({ kind: "lead", title: "New lead — CoreTechSolution", message: `Contact — ${pkTimeNow()} PKT. Open the dashboard to reply.` });
    return NextResponse.json({ ok: true });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "hello@coretechsolution.site";
  const from = process.env.CONTACT_FROM_EMAIL;

  try {
    if (webhook) {
      const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json", ...(process.env.CONTACT_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}` } : {}) }, body: JSON.stringify(enquiry) });
      if (!res.ok) throw new Error("webhook failed");
    } else if (resendKey && from) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], reply_to: enquiry.email, subject: `Website enquiry: ${enquiry.service}`, text: `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nCompany: ${enquiry.company}\nService: ${enquiry.service}\n\n${enquiry.message}` }),
      });
      if (!res.ok) throw new Error("email failed");
    } else {
      return NextResponse.json({ error: "Online enquiry delivery is not configured yet." }, { status: 503 });
    }
  } catch {
    return NextResponse.json({ error: "Your enquiry could not be delivered." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
