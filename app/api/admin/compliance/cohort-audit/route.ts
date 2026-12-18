import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { auditCohort, type CohortRow } from "@/lib/compliance/cohort-audit";
import { listSuppressedEmails, normalizeEmail } from "@/lib/compliance/suppression";

const NO_STORE = { "Cache-Control": "private, no-store" };
const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: NO_STORE });

// Phase 5: audit supplied cohort rows (max 500). Nothing is stored or
// sent. The live DB suppression list is always merged in and the audit
// FAILS CLOSED (502) if it cannot be read: a caller-supplied list alone
// must never produce a "sendable" verdict for a suppressed contact.
export async function POST(req: Request) {
  if (!(await isAdmin())) return json({ error: "Unauthorized" }, 401);
  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return json({ error: "Invalid body" }, 400);
  const body = raw as Record<string, unknown>;
  const rows = body.rows;
  if (!Array.isArray(rows) || rows.length > 500)
    return json({ error: "rows must be an array of at most 500" }, 400);
  if (rows.some((r) => !r || typeof r !== "object" || Array.isArray(r)))
    return json({ error: "every row must be an object" }, 400);

  const suppressed = new Set<string>();
  if (body.suppressed_emails !== undefined) {
    if (!Array.isArray(body.suppressed_emails) || body.suppressed_emails.length > 5000)
      return json({ error: "suppressed_emails must be an array of at most 5000" }, 400);
    for (const entry of body.suppressed_emails) {
      const email = normalizeEmail(entry);
      if (!email)
        return json({ error: "suppressed_emails contains an invalid email; fix the list, nothing was audited" }, 400);
      suppressed.add(email);
    }
  }
  try {
    for (const email of await listSuppressedEmails()) suppressed.add(email);
  } catch {
    return json({ error: "Suppression list unavailable; audit refused, do not send" }, 502);
  }
  return json({
    ...auditCohort(rows as CohortRow[], suppressed),
    suppressionDbChecked: true,
    suppressionListSize: suppressed.size,
  });
}
