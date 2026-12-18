// Phase 5: cohort/enrichment audit. Pure function over supplied rows:
// counts, dedupe and sendability flags only. It never invents contacts,
// filing status or director/phone data (not in the collected CAC data).
import { normalizeEmail } from "./suppression";

export type CohortRow = {
  company_name?: unknown; rc_number?: unknown;
  incorporation_year?: unknown; category?: unknown;
  email?: unknown; notes?: unknown;
};

export function auditCohort(rows: CohortRow[], suppressed: Set<string> = new Set()) {
  const seenRc = new Set<string>(); const seenName = new Set<string>();
  const bySegment: Record<string, number> = {};
  let duplicates = 0, missingEmail = 0, invalidEmail = 0,
    mismatchFlagged = 0, suppressedCount = 0, sendable = 0;
  const excluded: { rc: string; reason: string }[] = [];

  for (const row of rows) {
    const name = typeof row.company_name === "string" ? row.company_name.trim() : "";
    const rc = typeof row.rc_number === "string" || typeof row.rc_number === "number"
      ? String(row.rc_number).trim() : "";
    const year = typeof row.incorporation_year === "number" ? row.incorporation_year : NaN;
    const category = typeof row.category === "string" ? row.category.trim() : "unknown";
    const segment = `${Number.isFinite(year) ? year : "unknown"}:${category || "unknown"}`;
    bySegment[segment] = (bySegment[segment] || 0) + 1;

    const nameKey = name.toLowerCase().replace(/\s+/g, " ");
    if ((rc && seenRc.has(rc)) || (nameKey && seenName.has(nameKey))) {
      duplicates++; excluded.push({ rc, reason: "duplicate RC or name" }); continue;
    }
    if (rc) seenRc.add(rc);
    if (nameKey) seenName.add(nameKey);

    const notes = typeof row.notes === "string" ? row.notes.toLowerCase() : "";
    if (notes.includes("mismatch")) {
      mismatchFlagged++; excluded.push({ rc, reason: "RC mismatch - verify" }); continue;
    }
    if (!name || !rc) { excluded.push({ rc, reason: "missing name or RC" }); continue; }
    const rawEmail = typeof row.email === "string" ? row.email.trim() : "";
    if (!rawEmail) { missingEmail++; excluded.push({ rc, reason: "contact needed" }); continue; }
    const email = normalizeEmail(rawEmail);
    if (!email) { invalidEmail++; excluded.push({ rc, reason: "invalid email format" }); continue; }
    if (suppressed.has(email)) {
      suppressedCount++; excluded.push({ rc, reason: "suppressed" }); continue;
    }
    sendable++;
  }
  return {
    total: rows.length, uniqueRc: seenRc.size, bySegment, duplicates,
    missingEmail, invalidEmail, mismatchFlagged, suppressedCount,
    sendable, excluded: excluded.slice(0, 200),
    filingStatus: "Not verified",
  };
}
