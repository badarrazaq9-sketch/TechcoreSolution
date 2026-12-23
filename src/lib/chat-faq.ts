// Saved answer bank for the CoreTechSolution website chat: instant replies
// for common questions, zero investment, no API needed. Gemini (when
// GEMINI_API_KEY is set) answers beyond this bank; this bank is the
// fallback so chat never breaks. Facts here must stay merchant-safe:
// no invented legal details, prices, addresses or team emails.
export interface FaqEntry { topic: string; keywords: string[]; answer: string }

export const FORM_OFFER =
  " If you would like our team to follow up, fill the small form in this chat with your name, email, phone and a line about what you need.";

export const CHAT_FAQ: FaqEntry[] = [
  { topic: "greeting", keywords: ["hi", "hello", "hey", "good morning", "good afternoon"], answer: "Hi, welcome to CoreTechSolution Ltd. We operate DezignLoop and TechCore Studio and build websites, custom software and business automation. How can I help?" },
  { topic: "who", keywords: ["who are you", "who is coretech", "what is coretechsolution", "about your company", "legitimate", "real company", "company"], answer: "CoreTechSolution Ltd is the company behind DezignLoop (our USA-focused design and software brand) and TechCore Studio (our UK-focused software brand). We plan, build and support websites, custom software and automation with clear scope, written milestones and support after launch." },
  { topic: "brands", keywords: ["dezignloop", "techcore", "your brands", "brands"], answer: "DezignLoop is our design and software brand with a USA focus, and TechCore Studio is our software brand with a UK focus. Both are operated by CoreTechSolution Ltd, and both serve clients across the USA and UK, fully online." },
  { topic: "statement", keywords: ["statement", "card statement", "bank statement", "charge on my card", "unknown charge", "payment name", "descriptor"], answer: "Payments for DezignLoop and TechCore Studio projects are processed by CoreTechSolution Ltd, so that is the name that appears on your card or bank statement. If you do not recognise a payment, please use our complaint form on this website with your invoice reference and we will check it for you." },
  { topic: "complaint", keywords: ["complaint", "complain", "unhappy", "problem with my project", "not satisfied"], answer: "Sorry to hear that. Please use the Complaints form on this website (link in the footer) with your invoice reference, and our team will review it. Complaints go directly to our admin team." },
  { topic: "refund", keywords: ["refund", "money back", "cancel my project", "cancellation"], answer: "You can request a refund using the Refund Request form on this website (link in the footer). Please include your invoice reference, payment date and amount so we can find your payment quickly. Our refund and cancellation policies are also linked in the footer." },
  { topic: "payment", keywords: ["payment", "pay", "milestone", "upfront", "deposit", "invoice", "how do i pay"], answer: "We work in simple milestones: a small upfront payment to start, then payments as each stage is approved. Payments are processed by CoreTechSolution Ltd, which is the name on your statement. Our team confirms the exact plan in your written quote." },
  { topic: "services", keywords: ["what services do you offer", "services do you offer", "what services", "services", "service", "what do you offer", "what do you do"], answer: "We build business websites and web applications, custom software such as dashboards and customer portals, AI and business automation, and we provide maintenance and support after launch. Tell us what you need and we will point you to the right service." },
  { topic: "website", keywords: ["website", "web design", "landing page", "redesign", "web development"], answer: "We design and build fast, modern business websites around clear goals and measurable enquiries. Tell us about your business and whether you need a new site or a redesign, and we will suggest the best option." },
  { topic: "software", keywords: ["software", "app", "mobile", "ios", "android", "dashboard", "portal", "automation"], answer: "We build custom software, dashboards, customer portals and automation that replace manual work and disconnected spreadsheets. Tell us what it should do and who will use it, and we will outline features, timeline and cost." },
  { topic: "cost", keywords: ["cost", "price", "how much", "charge", "budget", "quote", "estimate"], answer: "Price depends on the size of the project, so we give an exact quote after a few details, in writing, with deliverables and milestones. Tell us what you need and your rough budget, and our team will send a quote by email." },
  { topic: "process", keywords: ["process", "how does it work", "steps", "start", "get started", "begin"], answer: "Simple process: we confirm your goal and budget, send a written proposal with deliverables and milestones, build in reviewable stages, test and launch, then support you after launch. You review at every step." },
  { topic: "timeline", keywords: ["how long", "timeline", "deadline", "when can", "delivery"], answer: "Timeline depends on scope. A small business website is usually a few weeks, larger software takes longer. Tell us your deadline and we will confirm what is realistic in your written proposal." },
  { topic: "support", keywords: ["support", "maintenance", "after launch", "help after", "updates"], answer: "After launch we stay available for support, updates, monitoring and improvements under an agreed plan, so you are not left alone with your website or software." },
  { topic: "policies", keywords: ["privacy", "terms", "policy", "policies", "gdpr", "cookie"], answer: "Our privacy policy, terms of service, refund policy, cancellation policy and other policies are linked in the footer of this website, so you can read exactly how we work before you start." },
  { topic: "location", keywords: ["where are you", "location", "based", "country", "usa", "uk", "london", "texas"], answer: "CoreTechSolution Ltd operates DezignLoop with a USA focus and TechCore Studio with a UK focus. We serve clients across the USA and UK, fully online, with calls and email updates at every step." },
  { topic: "meeting", keywords: ["meeting", "schedule", "book a call", "zoom", "appointment", "talk to someone", "speak to"], answer: "Of course. Fill the small form in this chat with your name, email, phone and a line about what you need, and our team will confirm your free call." },
  { topic: "contact", keywords: ["contact", "email", "phone", "call", "talk to", "reach"], answer: "You can keep chatting here, use the contact form on this website, email support@coretechsolution.site, or call or WhatsApp us on +44 7828 704078." },
  { topic: "thanks", keywords: ["thank", "thanks", "great", "perfect", "okay", "ok"], answer: "You are welcome. If you would like, leave your details in the small form in this chat and our team will follow up with next steps." },
];

const TIE_PRIORITY = ["complaint", "refund", "statement", "meeting", "who", "brands", "services", "software", "website", "cost", "payment", "process", "timeline", "support", "policies", "location", "contact", "greeting", "thanks"];

function keywordMatches(text: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}s?([^a-z0-9]|$)`).test(text);
}

export function matchFaq(message: string): FaqEntry | null {
  const text = message.toLowerCase();
  let best: FaqEntry | null = null;
  let bestScore = 0;
  for (const entry of CHAT_FAQ) {
    const matched = entry.keywords.filter((k) => keywordMatches(text, k));
    if (!matched.length) continue;
    const score = Math.max(...matched.map((k) => k.length)) * 10 + matched.length;
    const tieWin = best !== null && score === bestScore &&
      TIE_PRIORITY.indexOf(entry.topic) < TIE_PRIORITY.indexOf(best.topic);
    if (score > bestScore || tieWin) { best = entry; bestScore = score; }
  }
  return best;
}

export function isSeriousIntent(message: string): boolean {
  const text = message.toLowerCase();
  return /(quote|price|cost|budget|start|begin|hire|meeting|book|call|project|website|software|app|complaint|refund)/.test(text);
}
