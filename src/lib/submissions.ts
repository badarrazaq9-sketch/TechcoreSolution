// Server-only storage for website form submissions (contact, questionnaire,
// complaint, refund) in the shared Supabase project, table coretech_submissions.
// The unified dashboard reads this table for the admin-only view.
// Env (server-only, set in Vercel): SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
// Returns false when storage is not configured or the insert fails, so
// callers can answer honestly instead of showing a fake success.

export interface Submission {
  type: "contact" | "questionnaire" | "complaint" | "refund";
  name: string;
  email: string;
  brand: string;
  reference: string;
  message: string;
  details: Record<string, string>;
}

export async function saveSubmission(sub: Submission): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/coretech_submissions`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        type: sub.type,
        name: sub.name,
        email: sub.email,
        brand: sub.brand,
        reference: sub.reference || null,
        message: sub.message,
        details: sub.details,
        source: "coretechsolution.site",
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
