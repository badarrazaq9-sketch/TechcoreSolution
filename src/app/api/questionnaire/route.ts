import { NextResponse } from "next/server";
import { MAX_PAYLOAD_BYTES, isAllowedOrigin, logBotTrap, payloadTooLarge } from "@/lib/security";
import { saveSubmission } from "@/lib/submissions";
import { pkTimeNow, sendNotifyAppAlert } from "@/lib/ntfy";
import {
  findQuestionnaireService,
  hearAboutOptions,
  questionnaireBrands,
} from "@/lib/questionnaire";

// Project questionnaire submissions. Saved to Supabase
// (coretech_submissions) with type "questionnaire" — separate from
// complaint/refund — and shown in the dashboard as a lead, with the
// same admin/seller visibility as contact enquiries. Never returns a
// fake success: if storage fails, the visitor is told to contact us
// another way.
const attempts = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  if (payloadTooLarge(request)) {
    await logBotTrap("questionnaire", request, "oversized-payload");
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }
  if (!isAllowedOrigin(request)) {
    await logBotTrap("questionnaire", request, "bad-origin");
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
      await logBotTrap("questionnaire", request, "oversized-payload");
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch { return NextResponse.json({ error: "Invalid questionnaire." }, { status: 400 }); }
  if (clean(body.website, 100)) {
    await logBotTrap("questionnaire", request, "honeypot");
    return NextResponse.json({ ok: true });
  }

  const service = findQuestionnaireService(clean(body.service, 60));
  if (!service) return NextResponse.json({ error: "Please choose a service." }, { status: 400 });

  const brandChoice = clean(body.brand, 60);
  const brand = (questionnaireBrands as readonly string[]).includes(brandChoice) ? brandChoice : "Not sure";
  const hearAboutRaw = clean(body.hearAbout, 60);
  const hearAbout = (hearAboutOptions as readonly string[]).includes(hearAboutRaw) ? hearAboutRaw : "";
  const referralName = hearAbout === "Referral" ? clean(body.referralName, 120) : "";
  const hearAboutOther = hearAbout === "Other" ? clean(body.hearAboutOther, 120) : "";

  const rawAnswers = body.answers && typeof body.answers === "object" ? (body.answers as Record<string, unknown>) : {};
  const answers: { label: string; value: string }[] = [];
  const answerDetails: Record<string, string> = {};
  for (const question of service.questions) {
    let value = clean(rawAnswers[question.id], 2000);
    if (question.kind === "select" && value && !(question.options || []).includes(value)) value = "";
    if (question.required && !value) {
      return NextResponse.json({ error: "Please answer the required questions for the chosen service." }, { status: 400 });
    }
    if (value) {
      answers.push({ label: question.label, value });
      answerDetails[`answer_${question.id}`] = value;
    }
  }

  const sub = {
    name: clean(body.name, 100),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    business: clean(body.business, 120),
    budget: clean(body.budget, 80),
    timeline: clean(body.timeline, 80),
  };
  const consent = body.consent === "on" || body.consent === true;
  if (!sub.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sub.email) || !consent) {
    return NextResponse.json({ error: "Please complete the required fields with a valid email." }, { status: 400 });
  }

  const hearLine = hearAbout
    ? `How did you hear about us: ${hearAbout}${referralName ? ` (${referralName})` : ""}${hearAboutOther ? ` (${hearAboutOther})` : ""}`
    : "";
  const message = [
    `Service: ${service.label}`,
    `Preferred brand: ${brand}`,
    ...answers.map((answer) => `${answer.label}: ${answer.value}`),
    sub.business ? `Business: ${sub.business}` : "",
    sub.phone ? `Phone: ${sub.phone}` : "",
    sub.budget ? `Budget: ${sub.budget}` : "",
    sub.timeline ? `Timeline: ${sub.timeline}` : "",
    hearLine,
  ].filter(Boolean).join("\n").slice(0, 8000);

  const details: Record<string, string> = {
    kind: "questionnaire",
    service: service.label,
    serviceSlug: service.slug,
    brandChoice: brand,
    company: sub.business,
    phone: sub.phone,
    budget: sub.budget,
    timeline: sub.timeline,
    hearAbout,
    referralName,
    hearAboutOther,
    ...answerDetails,
  };
  const brandColumn = brand === "Not sure" ? "CoreTechSolution" : brand;

  let saved = await saveSubmission({
    type: "questionnaire",
    name: sub.name,
    email: sub.email,
    brand: brandColumn,
    reference: sub.business,
    message,
    details,
  });
  if (!saved) {
    // A lead must never be lost: if the questionnaire type is rejected
    // (for example a database constraint that predates it), store the
    // same answers as a contact lead, still marked as a questionnaire
    // in details, and log it so the constraint can be fixed.
    console.error("questionnaire save failed, retrying as contact lead");
    saved = await saveSubmission({
      type: "contact",
      name: sub.name,
      email: sub.email,
      brand: brandColumn,
      reference: sub.business,
      message,
      details,
    });
  }
  if (!saved) {
    return NextResponse.json({ error: "Online delivery is not available right now." }, { status: 503 });
  }
  await sendNotifyAppAlert({
    kind: "lead",
    title: "New questionnaire — CoreTechSolution",
    message: `Questionnaire (${service.label}) — ${pkTimeNow()} PKT. Open the dashboard to reply.`,
  });
  return NextResponse.json({ ok: true });
}
