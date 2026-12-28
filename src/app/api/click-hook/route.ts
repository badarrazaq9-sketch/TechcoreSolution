import { NextResponse } from "next/server";
import { clientIp, isAllowedOrigin } from "@/lib/security";

// Visitor click hook endpoint: receives high-intent click + page_view
// beacons from src/components/ClickHook.tsx and inserts them into the
// shared visitor_clicks table (same Supabase project the submissions use)
// so they appear on the unified dashboard. Always answers 200 so a
// tracking failure can never surface to the visitor; ok:false means the
// event was not stored.

const ALLOWED = new Set([
  "page_view",
  "whatsapp",
  "call",
  "email",
  "pricing",
  "contact",
  "questionnaire",
  "chat",
  "quote",
  "complaint",
  "refund",
]);

const MAX_BODY_BYTES = 4096;
const WINDOW_MS = 60 * 1000;
const LIMIT = 60; // per IP per minute (page views + clicks together)
const attempts = new Map<string, number[]>();

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function cleanPath(value: unknown, max: number): string {
  const raw = clean(value, max);
  if (!raw.startsWith("/")) return "";
  return raw.split(/[?#]/)[0].slice(0, max);
}

function cleanTarget(value: unknown): string {
  const raw = clean(value, 300);
  const lower = raw.toLowerCase();
  // Phone/email/WhatsApp targets keep only the scheme, never the number
  // or address itself.
  if (lower.startsWith("tel:")) return "tel:";
  if (lower.startsWith("mailto:")) return "mailto:";
  if (lower.startsWith("whatsapp:")) return "whatsapp:";
  return cleanPath(raw, 300);
}

export async function POST(request: Request) {
  const fail = () => NextResponse.json({ ok: false });
  try {
    if (!isAllowedOrigin(request)) return fail();

    const ip = clientIp(request);
    const now = Date.now();
    const recent = (attempts.get(ip) || []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= LIMIT) return fail();
    attempts.set(ip, [...recent, now]);
    if (attempts.size > 5000) attempts.clear();

    const raw = await request.text();
    if (!raw || new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return fail();
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
    } catch {
      return fail();
    }
    if (!body || typeof body !== "object") return fail();

    const clickType = clean(body.click_type, 32);
    if (!ALLOWED.has(clickType)) return fail();
    const pagePath = cleanPath(body.page_path, 300);
    if (!pagePath) return fail();
    const sessionId = clean(body.session_id, 64).replace(/[^A-Za-z0-9_-]/g, "");
    if (!sessionId) return fail();

    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return fail();

    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/visitor_clicks`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        brand: "CoreTechSolution",
        click_type: clickType,
        label: clean(body.label, 80) || null,
        page_path: pagePath,
        target: cleanTarget(body.target) || null,
        referrer: clean(body.referrer, 500) || null,
        session_id: sessionId,
        country: clean(request.headers.get("x-vercel-ip-country"), 8) || null,
        ip: ip === "unknown" ? null : ip.slice(0, 64),
        user_agent: clean(request.headers.get("user-agent"), 300) || null,
      }),
    });
    return NextResponse.json({ ok: res.ok });
  } catch {
    return fail();
  }
}
