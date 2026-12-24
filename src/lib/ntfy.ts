// Best-effort ntfy.sh pings, same privacy rule as DezignLoop:
// brand + type + time only, never name/email/message text.
// Configure with NTFY_TOPIC in Vercel. Silently no-ops when unset and
// never throws, so a notification problem cannot break the site.
async function sendNotification(title: string, body: string, tags: string): Promise<boolean> {
  const topic = process.env.NTFY_TOPIC;
  if (!topic || !/^[A-Za-z0-9_-]+$/.test(topic)) return false;
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
  try {
    const res = await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
      method: "POST",
      headers: { Title: title, Priority: "high", Tags: tags },
      body: `${body} — ${time}`,
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendChatNotification(): Promise<boolean> {
  return sendNotification("New lead — CoreTechSolution", "Chat", "briefcase");
}

// A chat visitor showed interest and left an email, so a contact lead
// was created once in coretech_submissions.
export async function sendChatLeadNotification(): Promise<boolean> {
  const [a, b] = await Promise.all([
    sendNotifyAppAlert({ kind: "chat", title: "Interested chat — CoreTechSolution",
      message: `Serious visitor in live chat — ${pkTimeNow()} PKT. Open Live Chats to join.` }),
    sendNotification("New lead — CoreTechSolution", "Chat lead with email", "briefcase"),
  ]);
  return a || b;
}

// Bot-trap hit (decoy endpoint, honeypot, bad origin, oversized
// payload). Type only; no IP or personal data in the ping.
export async function sendSuspiciousNotification(type: string): Promise<boolean> {
  void sendNotifyAppAlert({ kind: "security", title: "Suspicious activity — CoreTechSolution",
    message: `Bot trap: ${type.slice(0, 60)} — ${pkTimeNow()} PKT.` });
  return sendNotification(
    "Suspicious activity — CoreTechSolution",
    `Bot trap: ${type.slice(0, 60)}`,
    "warning",
  );
}

// DezignLoop Notify app bridge (25 Dec 2026): dashboard lead/chat/
// complaint/refund also pings Muzammil's Notify app instantly.
// Auth = SHA-256 hash of the shared Supabase service-role key
// (server-only env), raw secret never travels. Brand+type+time only.
export function pkTimeNow(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", hour12: false,
  }).format(new Date());
}

export async function sendNotifyAppAlert(input: {
  kind: "lead" | "chat" | "complaint" | "refund" | "security";
  title: string;
  message: string;
}): Promise<boolean> {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!secret) return false;
  try {
    const { createHash } = await import("crypto");
    const proof = createHash("sha256").update(`coretech-notify-admin:${secret}`).digest("hex");
    const res = await fetch(
      "https://dezignloop-notify-2x4t.vercel.app/api/internal/dashboard-alert",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-coretech-admin-proof": proof },
        body: JSON.stringify({
          kind: input.kind, brand: "CoreTechSolution", title: input.title,
          message: input.message, origin: "site",
          idempotencyKey: `site:CoreTechSolution:${input.kind}:${Date.now()}`,
          link: "https://unified-leads-dashboard-one.vercel.app",
        }),
        signal: AbortSignal.timeout(8000),
      }
    );
    return res.ok;
  } catch { return false; }
}

// AI chat started (Muzammil 25 Dec): first visitor message pings at once.
export async function sendChatStartedNotification(): Promise<boolean> {
  const [a, b] = await Promise.all([
    sendNotifyAppAlert({ kind: "chat", title: "AI chat started — CoreTechSolution",
      message: `A visitor just started AI chat — ${pkTimeNow()} PKT. Open Live Chats to watch or join.` }),
    sendNotification("AI chat started — CoreTechSolution", "Chat", "briefcase"),
  ]);
  return a || b;
}
