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
  return sendNotification("New lead — CoreTechSolution", "Chat lead with email", "briefcase");
}

// Bot-trap hit (decoy endpoint, honeypot, bad origin, oversized
// payload). Type only; no IP or personal data in the ping.
export async function sendSuspiciousNotification(type: string): Promise<boolean> {
  return sendNotification(
    "Suspicious activity — CoreTechSolution",
    `Bot trap: ${type.slice(0, 60)}`,
    "warning",
  );
}
