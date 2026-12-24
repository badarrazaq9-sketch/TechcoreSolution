// Decoy endpoint: nothing legitimate calls this. Any hit is logged
// (server log + suspicious_events + ntfy), then returns a plain 404.
import { logBotTrap } from "@/lib/security";

export async function GET(request: Request) {
  await logBotTrap("bot-trap", request, "decoy-hit");
  return new Response("Not found", { status: 404 });
}

export async function POST(request: Request) {
  await logBotTrap("bot-trap", request, "decoy-hit");
  return new Response("Not found", { status: 404 });
}
