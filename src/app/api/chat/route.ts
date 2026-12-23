import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { FORM_OFFER, isSeriousIntent, matchFaq } from "@/lib/chat-faq";
import { geminiReply } from "@/lib/chat-gemini";
import {
  allMessages,
  chatStorageConfigured,
  createConversation,
  findConversation,
  recentMessages,
  saveMessage,
  touchConversation,
} from "@/lib/chat-store";
import { sendChatNotification } from "@/lib/ntfy";
import { MAX_PAYLOAD_BYTES, clientIp, isAllowedOrigin, logBotTrap, payloadTooLarge } from "@/lib/security";
import { saveSubmission } from "@/lib/submissions";

// Website chat for CoreTechSolution, same pattern as DezignLoop:
// visitor messages save to Supabase (chat_conversations/chat_messages,
// page_url marks them as CoreTech), replies come from Gemini free tier
// when GEMINI_API_KEY is set, otherwise the saved answer bank.
// No upfront form; a small form appears only for serious intent.
// Honest failure: if storage is not configured, the visitor still gets
// an answer but is told the message could not be saved (saved: false),
// and the lead form only reports success when it really saved.
const ACK =
  "Thanks for your message. Our team will reply here shortly. If you leave the page, we will follow up on your email.";
const EMAIL_ASK = " By the way, what is your name, and what email should we use if we need to follow up?";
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
    logBotTrap("chat", request, "oversized-payload");
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }
  if (!isAllowedOrigin(request)) {
    logBotTrap("chat", request, "bad-origin");
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  if (rateLimited(request)) {
    return NextResponse.json({ error: "Too many messages. Please wait a little and try again." }, { status: 429 });
  }

  let payload: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_PAYLOAD_BYTES) {
      logBotTrap("chat", request, "oversized-payload");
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
      });
      history = (await recentMessages(convo.id)).slice(1).reverse();
    }
  }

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
      details: { source: "website chat", page },
    });
    saved = saved || formSaved;
    if (!saved) {
      return NextResponse.json(
        { error: "Your details could not be saved right now. Please use the contact form on this website." },
        { status: 503 },
      );
    }
  }

  const hasEmail = Boolean(convo?.email || capturedEmail || email);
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
  }

  if (convo && saved) {
    await saveMessage(convo.id, "ai", reply);
    // Privacy: ntfy carries brand + type + time only.
    await sendChatNotification();
  }

  return NextResponse.json({ token, reply, saved, showLeadForm: serious && !isLeadForm });
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") || "";
  if (!/^[A-Za-z0-9-]{16,64}$/.test(token)) return NextResponse.json({ messages: [] });
  const convo = await findConversation(token);
  if (!convo) return NextResponse.json({ messages: [] });
  return NextResponse.json({ messages: await allMessages(convo.id) });
}
