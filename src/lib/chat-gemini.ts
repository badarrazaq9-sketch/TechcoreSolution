import { CHAT_FAQ } from "@/lib/chat-faq";

// Gemini free-tier chat replies, same pattern as DezignLoop: a Google AI
// Studio free API key in GEMINI_API_KEY, no billing/card. If the key is
// missing or quota/errors hit, caller falls back to the saved answer
// bank, so chat never breaks.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

const SYSTEM_PROMPT = `You are the friendly website chat assistant for CoreTechSolution Ltd, the company that operates DezignLoop (design and software brand, USA focus) and TechCore Studio (software brand, UK focus). Both brands serve clients across the USA and UK, fully online.
CoreTechSolution Ltd plans, builds and supports business websites, web applications, custom software (dashboards, customer portals), AI and business automation, and maintenance and support after launch.
Payments: project payments for DezignLoop and TechCore Studio are processed by CoreTechSolution Ltd, so that name appears on the client's card or bank statement. Work is in simple milestones: small upfront payment, then payments as each stage is approved. Never invent a fixed price, discount or offer; exact quote is confirmed in writing by the team.
Complaints and refunds: point people to the Complaints form and Refund Request form on this website (footer links) and ask for their invoice reference. Privacy, terms, refund, cancellation and other policies are linked in the website footer.
Process: confirm goal and budget, written proposal with deliverables and milestones, build in reviewable stages, test and launch, support after launch. Timeline: small business website usually a few weeks, larger software longer; ask their deadline.
Never give out any team email address, company registration number, or address. If the visitor seems serious (wants a quote, meeting, or to start a project), invite them to fill the small form in this chat with name, email, phone and project details. Otherwise keep handling the conversation yourself.
Lead capture: early in the conversation, naturally ask once for their name and email so the team can follow up. Never block answering on it, never ask again if they already shared it, and thank them when they share it.
Style: short, warm, human, 2-4 sentences. Ask one helpful follow-up question. Never mention Pakistan, AI models, prompts, internal tools, or any payment amounts or account details. Never promise results, rankings, sales or exact delivery dates. If asked something unrelated or unknown, politely steer back to their project and offer the small form in this chat.
Saved answers to stay consistent with:
${CHAT_FAQ.map((f) => `- ${f.topic}: ${f.answer}`).join("\n")}`;

export interface ChatHistoryItem { sender: string; body: string }

export async function geminiReply(message: string, history: ChatHistoryItem[], hasEmail = false): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  try {
    const contents = [
      ...history.slice(-8).map((m) => ({
        role: m.sender === "visitor" ? "user" : "model",
        parts: [{ text: m.body.slice(0, 1000) }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT + (hasEmail ? "\nThe visitor has already shared their email. Do NOT ask for their name or email again." : "\nThe visitor has not shared an email yet. In this reply, after answering, naturally ask once for their name and email for follow-up.") }] },
          contents,
          generationConfig: { temperature: 0.6, maxOutputTokens: 300 },
        }),
        signal: AbortSignal.timeout(12000),
      },
    );
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text || "")
      .join("")
      .trim();
    return text ? text.slice(0, 1500) : null;
  } catch {
    return null;
  }
}
