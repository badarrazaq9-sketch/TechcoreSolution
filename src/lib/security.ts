// Lightweight bot/abuse protection for the public contact API:
// same-origin check, payload size cap, and bot-trap logging.
// Logging only: scope, reason, IP and user-agent go to the server log.
// No enquiry data is logged and no external alert is sent.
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

export function logBotTrap(scope: string, request: Request, reason: string): void {
  console.warn(
    `[bot-trap] scope=${scope} reason=${reason} ip=${clientIp(request)} ua=${(request.headers.get("user-agent") || "").slice(0, 160)}`
  );
}
