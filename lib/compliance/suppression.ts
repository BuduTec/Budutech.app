// Phase 3: suppression. Table public.email_suppression is defined in
// migration 20261218000002 (file only until applied). Checks FAIL CLOSED:
// if the table/env is unavailable the caller must not send.
export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return null;
  return email;
}
function cfg() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url, key } : null;
}
async function req(path: string, init: RequestInit = {}) {
  const c = cfg(); if (!c) throw new Error("Supabase env not configured");
  const r = await fetch(`${c.url}/rest/v1/${path}`, {
    ...init, cache: "no-store",
    headers: { apikey: c.key, Authorization: `Bearer ${c.key}`,
      "Content-Type": "application/json", Prefer: "return=representation",
      ...(init.headers || {}) },
  });
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
  const text = await r.text();
  return text ? JSON.parse(text) : null;
}
export async function isSuppressed(email: string): Promise<boolean> {
  const rows = await req(`email_suppression?select=email&email=eq.${encodeURIComponent(email)}&limit=1`);
  return Array.isArray(rows) && rows.length > 0;
}
export async function addSuppression(email: string, reason: string) {
  // Insert-only: an opted-out contact is never removed/re-added by this API.
  const rows = await req("email_suppression", {
    method: "POST",
    headers: { Prefer: "return=representation,resolution=ignore-duplicates" },
    body: JSON.stringify({ email, reason: reason.slice(0, 200) }),
  });
  return Array.isArray(rows) && rows.length > 0;
}
export { req as complianceRest };
