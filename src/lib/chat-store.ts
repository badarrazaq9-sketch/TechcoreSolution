// Server-only chat storage in the shared Supabase project, same tables
// the DezignLoop chat uses (chat_conversations / chat_messages).
// CoreTech conversations are told apart by page_url (coretechsolution.site).
// Env (server-only, set in Vercel): SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
// (same values as the DezignLoop project). Every helper returns
// null/false when storage is not configured or a call fails, so the
// chat route can answer honestly instead of showing a fake success.

export interface ChatConversation {
  id: string;
  name: string | null;
  email: string | null;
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
    `chat_conversations?visitor_token=eq.${encodeURIComponent(token)}&select=id,name,email&limit=1`,
  );
  if (!res || !res.ok) return null;
  const rows = (await res.json().catch(() => [])) as ChatConversation[];
  return rows[0] || null;
}

export async function createConversation(input: {
  token: string;
  name: string;
  email: string;
  page: string;
}): Promise<ChatConversation | null> {
  const res = await rest("chat_conversations", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({
      visitor_token: input.token,
      name: input.name || null,
      email: input.email || null,
      page_url: input.page || "https://coretechsolution.site",
    }),
  });
  if (!res || !res.ok) return null;
  const rows = (await res.json().catch(() => [])) as ChatConversation[];
  return rows[0] || null;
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
  patch: { name?: string; email?: string },
): Promise<void> {
  await rest(`chat_conversations?id=eq.${encodeURIComponent(conversationId)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      last_message_at: new Date().toISOString(),
      ...(patch.name ? { name: patch.name } : {}),
      ...(patch.email ? { email: patch.email } : {}),
    }),
  });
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
