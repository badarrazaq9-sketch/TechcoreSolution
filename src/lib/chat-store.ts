// Server-only chat storage in the shared Supabase project, same tables
// the DezignLoop chat uses (chat_conversations / chat_messages).
// CoreTech conversations carry brand='CoreTechSolution' (page_url also
// marks them). mode='human' means a team member has taken over from the
// dashboard: the AI stays silent and human replies reach the visitor
// through the widget poll. interested/lead_created_at track the
// one-time contact lead created from a chat.
// Env (server-only, set in Vercel): SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
// (same values as the DezignLoop project). Every helper returns
// null/false when storage is not configured or a call fails, so the
// chat route can answer honestly instead of showing a fake success.

export const CHAT_BRAND = "CoreTechSolution";

export interface ChatConversation {
  id: string;
  name: string | null;
  email: string | null;
  brand: string | null;
  mode: string | null;
  interested: boolean | null;
  lead_created_at: string | null;
}

export interface ChatMessage {
  id: string;
  sender: string;
  body: string;
  created_at: string;
}

function config(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

async function rest(path: string, init: RequestInit = {}): Promise<Response | null> {
  const cfg = config();
  if (!cfg) return null;
  try {
    return await fetch(`${cfg.url}/rest/v1/${path}`, {
      ...init,
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        "Content-Type": "application/json",
        ...(init.headers || {}),
      },
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return null;
  }
}

export function chatStorageConfigured(): boolean {
  return config() !== null;
}

export async function findConversation(token: string): Promise<ChatConversation | null> {
  const res = await rest(
    `chat_conversations?visitor_token=eq.${encodeURIComponent(token)}&select=id,name,email,brand,mode,interested,lead_created_at&limit=1`,
  );
  if (res && res.ok) {
    const rows = (await res.json().catch(() => [])) as ChatConversation[];
    return rows[0] || null;
  }
  // Fallback for a database without the brand/mode columns yet: the
  // chat keeps working in AI mode instead of breaking.
  const legacy = await rest(
    `chat_conversations?visitor_token=eq.${encodeURIComponent(token)}&select=id,name,email&limit=1`,
  );
  if (!legacy || !legacy.ok) return null;
  const rows = (await legacy.json().catch(() => [])) as Partial<ChatConversation>[];
  const row = rows[0];
  if (!row || !row.id) return null;
  return {
    id: row.id,
    name: row.name ?? null,
    email: row.email ?? null,
    brand: null,
    mode: "ai",
    interested: false,
    lead_created_at: null,
  };
}

export async function createConversation(input: {
  token: string;
  name: string;
  email: string;
  page: string;
  interested?: boolean;
}): Promise<ChatConversation | null> {
  const base = {
    visitor_token: input.token,
    name: input.name || null,
    email: input.email || null,
    page_url: input.page || "https://coretechsolution.site",
  };
  let res = await rest("chat_conversations", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({
      ...base,
      brand: CHAT_BRAND,
      mode: "ai",
      interested: Boolean(input.interested),
    }),
  });
  if (!res || !res.ok) {
    // Retry without the newer columns so an unmigrated database still
    // saves the conversation instead of losing the visitor.
    res = await rest("chat_conversations", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(base),
    });
  }
  if (!res || !res.ok) return null;
  const rows = (await res.json().catch(() => [])) as Partial<ChatConversation>[];
  const row = rows[0];
  if (!row || !row.id) return null;
  return {
    id: row.id,
    name: row.name ?? null,
    email: row.email ?? null,
    brand: row.brand ?? CHAT_BRAND,
    mode: row.mode ?? "ai",
    interested: row.interested ?? Boolean(input.interested),
    lead_created_at: row.lead_created_at ?? null,
  };
}

export async function saveMessage(conversationId: string, sender: string, body: string): Promise<boolean> {
  const res = await rest("chat_messages", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ conversation_id: conversationId, sender, body }),
  });
  return Boolean(res && res.ok);
}

export async function touchConversation(
  conversationId: string,
  patch: { name?: string; email?: string; interested?: boolean },
): Promise<void> {
  const body: Record<string, unknown> = {
    last_message_at: new Date().toISOString(),
    brand: CHAT_BRAND,
    ...(patch.name ? { name: patch.name } : {}),
    ...(patch.email ? { email: patch.email } : {}),
    ...(patch.interested ? { interested: true } : {}),
  };
  const res = await rest(`chat_conversations?id=eq.${encodeURIComponent(conversationId)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(body),
  });
  if (res && res.ok) return;
  // Legacy fallback without brand/interested columns.
  delete body.brand;
  delete body.interested;
  await rest(`chat_conversations?id=eq.${encodeURIComponent(conversationId)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(body),
  });
}

// Atomically claim the one-time lead creation for a conversation:
// only the caller that flips lead_created_at from null wins, so
// retries or parallel messages can never create the lead twice.
export async function claimLeadCreation(conversationId: string): Promise<boolean> {
  const res = await rest(
    `chat_conversations?id=eq.${encodeURIComponent(conversationId)}&lead_created_at=is.null`,
    {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ lead_created_at: new Date().toISOString() }),
    },
  );
  if (!res || !res.ok) return false;
  const rows = (await res.json().catch(() => [])) as { id: string }[];
  return rows.length > 0;
}

// Undo a claim when the lead insert itself failed, so a later visitor
// message can try again instead of the lead being lost forever.
export async function releaseLeadClaim(conversationId: string): Promise<void> {
  await rest(`chat_conversations?id=eq.${encodeURIComponent(conversationId)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ lead_created_at: null }),
  });
}

// Suspicious-activity log for the dashboard. Brand + type + ip + path
// only; detail carries the scope, never enquiry or personal data.
// Returns false quietly when storage is not configured or the table
// is missing, so callers can fall back to the server log alone.
export async function logSuspiciousEvent(input: {
  type: string;
  ip: string;
  path: string;
  detail: string;
}): Promise<boolean> {
  const res = await rest("suspicious_events", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      brand: CHAT_BRAND,
      type: input.type.slice(0, 80),
      ip: input.ip.slice(0, 80),
      path: input.path.slice(0, 300),
      detail: input.detail.slice(0, 200),
    }),
  });
  return Boolean(res && res.ok);
}

export async function recentMessages(conversationId: string, limit = 9): Promise<ChatMessage[]> {
  const res = await rest(
    `chat_messages?conversation_id=eq.${encodeURIComponent(conversationId)}&select=id,sender,body,created_at&order=created_at.desc&limit=${limit}`,
  );
  if (!res || !res.ok) return [];
  return (await res.json().catch(() => [])) as ChatMessage[];
}

export async function allMessages(conversationId: string): Promise<ChatMessage[]> {
  const res = await rest(
    `chat_messages?conversation_id=eq.${encodeURIComponent(conversationId)}&select=id,sender,body,created_at&order=created_at.asc&limit=100`,
  );
  if (!res || !res.ok) return [];
  return (await res.json().catch(() => [])) as ChatMessage[];
}
