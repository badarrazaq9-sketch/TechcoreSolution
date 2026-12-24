import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { FORM_OFFER, isSeriousIntent, matchFaq } from "@/lib/chat-faq";
import { geminiReply } from "@/lib/chat-gemini";
import {
  allMessages,
  chatStorageConfigured,
  claimLeadCreation,
  createConversation,
  findConversation,
  recentMessages,
  releaseLeadClaim,
  saveMessage,
  touchConversation,
} from "@/lib/chat-store";
import { sendChatLeadNotification, sendChatNotification, sendChatStartedNotification } from "@/lib/ntfy";
import { MAX_PAYLOAD_BYTES, clientIp, isAllowedOrigin, logBotTrap, payloadTooLarge } from "@/lib/security";
import { saveSubmission } from "@/lib/submissions";

// Website chat for CoreTechSolution, same pattern as DezignLoop:
// visitor messages save to Supabase (chat_conversations/chat_messages,
// brand='CoreTechSolution'), replies come from Gemini free tier when
// GEMINI_API_KEY is set, otherwise the saved answer bank.
// No upfront form; a small form appears only for serious intent.
// mode='human' (team took over in the dashboard): the AI reply stops,
// visitor messages still save, and human replies reach the visitor
// through the widget poll (GET below).
// Interest: serious intent marks interested=true; with an email on
// file a contact lead is created once in coretech_submissions
// (lead_created_at guards duplicates) plus an ntfy ping; without an
// email the AI asks for one.
// Honest failure: if storage is not configured, the visitor still gets
// an answer but is told the message could not be saved (saved: false),
// and the lead form only reports success when it really saved.
const ACK =
  "Thanks for your message. Our team will reply here shortly. If you leave the page, we will follow up on your email.";
const EMAIL_ASK = " By the way, what is your name, and what email should we use if we need to follow up?";
const INTEREST_EMAIL_ASK =
  " So our team can follow up with the right details, what email and phone number should we use? Please share them here.";
const PHONE_ASK = " And what phone number is best if our team needs to call you about this?";
const FORM_ACK = "Thank you, your details are saved. Our team will contact you shortly to confirm the next step.";

const attempts = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 60;

function rateLimited(request: Request): boolean {
  const ip = clientIp(request);
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  attempts.set(ip, [...recent, now]);
  return false;
}

export async function POST(request: Request) {
  if (payloadTooLarge(request)) {
    await logBotTrap("chat", request, "oversized-payload");
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }
  if (!isAllowedOrigin(request)) {
    await logBotTrap("chat", request, "bad-origin");
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  if (rateLimited(request)) {
    return NextResponse.json({ error: "Too many messages. Please wait a little and try again." }, { status: 429 });
  }

  let payload: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_PAYLOAD_BYTES) {
      await logBotTrap("chat", request, "oversized-payload");
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid message." }, { status: 400 });
  }

  const body = String(payload.message || "").trim().slice(0, 2000);
  if (!body) return NextResponse.json({ error: "Message required." }, { status: 400 });
  const name = String(payload.name || "").trim().slice(0, 120);
  const email = String(payload.email || "").trim().slice(0, 200);
  const page = String(payload.page || "").slice(0, 500);

  const capturedEmail = (body.match(/[^@\s]+@[^@\s]+\.[^@\s]+/) || [""])[0].replace(/[.,;]+$/, "");
  const capturedPhone = ((body.match(/(?:phone|call|whatsapp|number)[^0-9+]{0,20}(\+?[0-9][0-9\s().-]{6,}[0-9])/) || body.match(/(\+\d[\d\s().-]{7,}\d)/) || [])[1] || '').trim().slice(0,40);
  const capturedName =
    (body.match(/my name is ([A-Za-z][A-Za-z' -]{0,60})/i) || [])[1]?.trim().replace(/[.,;]+$/, "") || "";

  const token =
    typeof payload.token === "string" && /^[A-Za-z0-9-]{16,64}$/.test(payload.token)
      ? payload.token
      : randomUUID();

  const isLeadForm = body.startsWith("Lead form:");
  const serious = isSeriousIntent(body);

  // Save first (conversation + visitor message). saved=false is reported
  // honestly to the widget; we never claim a message reached the team
  // when it did not.
  let convo = chatStorageConfigured() ? await findConversation(token) : null;
  if (!convo && chatStorageConfigured()) {
    convo = await createConversation({
      token,
      name: name || capturedName,
      email: email || capturedEmail,
      page: page || "https://coretechsolution.site",
      interested: serious || isLeadForm,
    });
  }
  let saved = false;
  let history: { sender: string; body: string }[] = [];
  if (convo) {
    saved = await saveMessage(convo.id, "visitor", body);
    if (saved) {
      await touchConversation(convo.id, {
        ...(!convo.email && capturedEmail ? { email: capturedEmail } : {}),
        ...(!convo.name && capturedName ? { name: capturedName } : {}),
        ...(serious || isLeadForm ? { interested: true } : {}),
      });
      history = (await recentMessages(convo.id)).slice(1).reverse();
    }
  }

  const effectiveName = convo?.name || name || capturedName;
  const effectiveEmail = convo?.email || email || capturedEmail;
  const interested = Boolean(convo?.interested || serious || isLeadForm);
  const humanMode = convo?.mode === "human";

  // Lead form also lands in coretech_submissions so it shows in the
  // admin-only dashboard view alongside contact/complaint/refund.
  let formSaved = false;
  if (isLeadForm) {
    formSaved = await saveSubmission({
      type: "contact",
      name: name || capturedName || "Chat visitor",
      email: email || capturedEmail,
      brand: "CoreTechSolution",
      reference: "",
      message: body,
      details: { source: "website chat", page, ...(convo ? { conversation_id: convo.id } : {}), ...(capturedPhone ? { phone: capturedPhone } : {}) },
    });
    saved = saved || formSaved;
    if (!saved) {
      return NextResponse.json(
        { error: "Your details could not be saved right now. Please use the contact form on this website." },
        { status: 503 },
      );
    }
    // The form already created the lead; mark it so the interest path
    // below never creates a second one for this conversation.
    if (formSaved && convo && !convo.lead_created_at) {
      await claimLeadCreation(convo.id);
    }
  }

  // Interest + email = one contact lead, exactly once. The claim flips
  // lead_created_at first; if the insert fails the claim is released
  // so a later message can retry instead of losing the lead.
  if (!isLeadForm && convo && saved && interested && effectiveEmail && !convo.lead_created_at) {
    const claimed = await claimLeadCreation(convo.id);
    if (claimed) {
      const visitorLines = [...history.filter((m) => m.sender === "visitor").map((m) => m.body), body];
      const leadSaved = await saveSubmission({
        type: "contact",
        name: effectiveName || "Chat visitor",
        email: effectiveEmail,
        brand: "CoreTechSolution",
        reference: "",
        message: `Chat lead: ${visitorLines.join(" | ").slice(0, 1500)}`,
        details: { source: "website chat", page, conversation_id: convo.id, ...(capturedPhone ? { phone: capturedPhone } : {}) },
      });
      if (leadSaved) {
        // Privacy: ntfy carries brand + type + time only.
        await sendChatLeadNotification();
      } else {
        await releaseLeadClaim(convo.id);
      }
    }
  }

  // Human takeover: no AI reply. The visitor message is saved above,
  // the team sees it in the dashboard, and their reply appears in the
  // widget through the poll. Empty reply = widget shows nothing extra.
  if (humanMode && !isLeadForm) {
    if (convo && saved) await sendChatNotification();
    return NextResponse.json({ token, reply: "", saved, mode: "human", showLeadForm: false });
  }

  const hasEmail = Boolean(effectiveEmail);
  const firstMessage = !history.some((m) => m.sender === "visitor");
  let reply: string;
  if (isLeadForm) {
    reply = FORM_ACK;
  } else {
    const ai = await geminiReply(body, history, hasEmail);
    const faq = matchFaq(body);
    reply = ai
      ? ai + (serious ? FORM_OFFER : "")
      : faq
        ? faq.answer + (!hasEmail && firstMessage ? EMAIL_ASK : "") + (serious ? FORM_OFFER : "")
        : ACK + (!hasEmail && firstMessage ? EMAIL_ASK : "");
    // Interested but no email yet: the AI must ask for one so the lead
    // can be created when the visitor shares it.
    if (interested && !hasEmail && !/email/i.test(reply)) {
      reply += INTEREST_EMAIL_ASK;
    } else if (interested && hasEmail && !capturedPhone && !/phone/i.test(reply)) {
      reply += PHONE_ASK;
    }
  }

  if (convo && saved) {
    await saveMessage(convo.id, "ai", reply);
    // Privacy: brand + type + time only. AI chat start pings at once
    // (Muzammil 25 Dec); lead form pings as interested chat; ordinary
    // follow-up messages do not re-ping.
    if (firstMessage && !isLeadForm) await sendChatStartedNotification();
    else if (isLeadForm) await sendChatLeadNotification();
  }

  return NextResponse.json({
    token,
    reply,
    saved,
    mode: humanMode ? "human" : "ai",
    showLeadForm: serious && !isLeadForm,
  });
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") || "";
  if (!/^[A-Za-z0-9-]{16,64}$/.test(token)) return NextResponse.json({ messages: [] });
  const convo = await findConversation(token);
  if (!convo) return NextResponse.json({ messages: [] });
  // Poll returns every sender (visitor/ai/human team replies), so a
  // human reply from the dashboard shows up in the widget as-is.
  return NextResponse.json({ messages: await allMessages(convo.id), mode: convo.mode || "ai" });
}
