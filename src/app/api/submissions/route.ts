import { NextResponse } from "next/server";
import { MAX_PAYLOAD_BYTES, isAllowedOrigin, logBotTrap, payloadTooLarge } from "@/lib/security";
import { saveSubmission } from "@/lib/submissions";
import { pkTimeNow, sendNotifyAppAlert } from "@/lib/ntfy";

// Complaint and refund form submissions. Saved to Supabase
// (coretech_submissions) and visible only in the admin dashboard.
// Never returns a fake success: if storage is not configured or the
// insert fails, the visitor is told to email instead.
const attempts = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  if (payloadTooLarge(request)) {
    await logBotTrap("submissions", request, "oversized-payload");
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }
  if (!isAllowedOrigin(request)) {
    await logBotTrap("submissions", request, "bad-origin");
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return NextResponse.json({ error: "Too many messages from this connection. Please wait before trying again." }, { status: 429 });
  attempts.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_PAYLOAD_BYTES) {
      await logBotTrap("submissions", request, "oversized-payload");
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch { return NextResponse.json({ error: "Invalid message." }, { status: 400 }); }
  if (clean(body.website, 100)) {
    await logBotTrap("submissions", request, "honeypot");
    return NextResponse.json({ ok: true });
  }

  const type: "complaint" | "refund" | null = body.type === "refund" ? "refund" : body.type === "complaint" ? "complaint" : null;
  if (!type) return NextResponse.json({ error: "Invalid message type." }, { status: 400 });

  const sub = {
    type,
    name: clean(body.name, 100),
    email: clean(body.email, 160),
    brand: clean(body.brand, 60) || "CoreTechSolution",
    reference: clean(body.reference, 120),
    message: clean(body.message, 4000),
    details: {
      paymentDate: clean(body.paymentDate, 20),
      amount: clean(body.amount, 60),
    },
  };
  const consent = body.consent === "on" || body.consent === true;
  if (!sub.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sub.email) || sub.message.length < 10 || !consent || (type === "refund" && !sub.reference)) {
    return NextResponse.json({ error: "Please complete the required fields with a valid email and details." }, { status: 400 });
  }

  const saved = await saveSubmission(sub);
  if (!saved) {
    return NextResponse.json({ error: "Online delivery is not available right now." }, { status: 503 });
  }
  await sendNotifyAppAlert({
    kind: type,
    title: type === "complaint" ? "Complaint received — CoreTechSolution" : "Refund request — CoreTechSolution",
    message: `${type === "complaint" ? "Complaint" : "Refund"} — ${pkTimeNow()} PKT. Open the dashboard to reply.`,
  });
  return NextResponse.json({ ok: true });
}
