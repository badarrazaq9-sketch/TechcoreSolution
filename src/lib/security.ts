// Lightweight bot/abuse protection for the public APIs: same-origin
// check, payload size cap, and bot-trap logging. A trap hit is logged
// to the server log, inserted into suspicious_events (brand + type +
// ip + path, no enquiry or personal data in detail) for the dashboard,
// and pinged on ntfy when NTFY_TOPIC is configured. When storage or
// ntfy env is missing it quietly stays console-log only and never
// throws, so the site cannot break because of logging.
import { logSuspiciousEvent } from "@/lib/chat-store";
import { sendSuspiciousNotification } from "@/lib/ntfy";

export const MAX_PAYLOAD_BYTES = 51200;

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = new URL(origin).hostname;
    return (
      host === "coretechsolution.site" ||
      host === "www.coretechsolution.site" ||
      host === "localhost" ||
      host.endsWith(".vercel.app")
    );
  } catch {
    return false;
  }
}

export function payloadTooLarge(request: Request, maxBytes = MAX_PAYLOAD_BYTES): boolean {
  const length = Number(request.headers.get("content-length") || 0);
  return length > maxBytes;
}

// ntfy throttle: a bot hammering the decoy must not flood the phone.
// The database row is still written for every hit; only the ping is
// limited to once per type+ip per 10 minutes per server instance.
const lastPing = new Map<string, number>();
const PING_WINDOW_MS = 10 * 60 * 1000;

export async function logBotTrap(scope: string, request: Request, reason: string): Promise<void> {
  const ip = clientIp(request);
  console.warn(
    `[bot-trap] scope=${scope} reason=${reason} ip=${ip} ua=${(request.headers.get("user-agent") || "").slice(0, 160)}`
  );
  try {
    let path = "";
    try {
      path = new URL(request.url).pathname;
    } catch {
      path = "";
    }
    await logSuspiciousEvent({ type: reason, ip, path, detail: `scope:${scope}` });
    const key = `${reason}:${ip}`;
    const now = Date.now();
    if (now - (lastPing.get(key) || 0) >= PING_WINDOW_MS) {
      lastPing.set(key, now);
      await sendSuspiciousNotification(reason);
    }
  } catch {
    // Logging must never break the request it is protecting.
  }
}
