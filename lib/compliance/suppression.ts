// Phase 3: suppression. Table public.email_suppression is defined in
// migration 20261218000002 (file only until applied). Checks FAIL CLOSED:
// if the table/env is unavailable the caller must not send. Every entry
// point normalises the email itself, so a caller passing "A@B.com" can
// never miss a suppression stored as "a@b.com".
export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length < 3 || email.length > 254) return null;
  const at = email.lastIndexOf("@");
  if (at < 1 || at !== email.indexOf("@")) return null;
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  if (local.length > 64 || local.startsWith(".") || local.endsWith(".")
    || local.includes("..") || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local))
    return null;
  const labels = domain.split(".");
  if (labels.length < 2) return null;
  for (const label of labels)
    if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(label)) return null;
  if (!/^[a-z]{2,}$/.test(labels[labels.length - 1])) return null;
  return email;
}

function cfg() {
  const rawUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!rawUrl || !key) return null;
  let url: URL;
  try { url = new URL(rawUrl); } catch { return null; }
  // Never send the service-role key over plain HTTP (localhost mocks aside).
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol !== "https:" && !(local && url.protocol === "http:")) return null;
  return { url: rawUrl, key };
}

async function req(path: string, init: RequestInit = {}) {
  const c = cfg(); if (!c) throw new Error("Supabase env not configured");
  const extra = (init.headers || {}) as Record<string, string>;
  const r = await fetch(`${c.url}/rest/v1/${path}`, {
    ...init, cache: "no-store", signal: AbortSignal.timeout(10_000),
    headers: {
      // Caller may set Prefer only; auth/content headers cannot be overridden.
      Prefer: extra.Prefer || "return=representation",
      apikey: c.key, Authorization: `Bearer ${c.key}`,
      "Content-Type": "application/json",
    },
  });
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
  const text = await r.text();
  return text ? JSON.parse(text) : null;
}

export async function isSuppressed(emailRaw: string): Promise<boolean> {
  const email = normalizeEmail(emailRaw);
  if (!email) throw new Error("Invalid email");
  const rows = await req(
    `email_suppression?select=email&email=eq.${encodeURIComponent(email)}&limit=1`);
  if (!Array.isArray(rows)) throw new Error("Suppression check malformed; do not send");
  return rows.length > 0;
}

// Insert-only: an opted-out contact is never removed by this API.
// Returns true when a new row was inserted, false when already suppressed.
export async function addSuppression(emailRaw: string, reasonRaw: string) {
  const email = normalizeEmail(emailRaw);
  const reason = typeof reasonRaw === "string" ? reasonRaw.trim() : "";
  if (!email) throw new Error("Invalid email");
  if (!reason || reason.length > 200) throw new Error("Invalid suppression reason");
  const rows = await req("email_suppression", {
    method: "POST",
    headers: { Prefer: "return=representation,resolution=ignore-duplicates" },
    body: JSON.stringify({ email, reason }),
  });
  return Array.isArray(rows) && rows.length > 0;
}

// Full suppression set for cohort audits. Paginates and FAILS CLOSED:
// if the list exceeds maxRows the audit must not claim anyone sendable
// from a silently truncated list.
export async function listSuppressedEmails(maxRows = 10_000): Promise<Set<string>> {
  const out = new Set<string>();
  const page = 1000;
  for (let offset = 0; offset <= maxRows; offset += page) {
    const rows = await req(
      `email_suppression?select=email&order=email.asc&limit=${page}&offset=${offset}`);
    if (!Array.isArray(rows)) throw new Error("Suppression list malformed; do not send");
    for (const row of rows) {
      const email = normalizeEmail((row as { email?: unknown })?.email);
      if (email) out.add(email);
    }
    if (rows.length < page) return out;
    if (out.size > maxRows) break;
  }
  throw new Error("Suppression list too large to verify; do not send");
}

export { req as complianceRest };
