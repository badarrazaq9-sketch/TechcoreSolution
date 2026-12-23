// Best-effort ntfy.sh ping for new chat activity, same privacy rule as
// DezignLoop: brand + type + time only, never name/email/message text.
// Configure with NTFY_TOPIC in Vercel. Silently no-ops when unset and
// never throws, so a notification problem cannot break the chat.
export async function sendChatNotification(): Promise<boolean> {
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
      headers: { Title: "New lead — CoreTechSolution", Priority: "high", Tags: "briefcase" },
      body: `Chat — ${time}`,
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
