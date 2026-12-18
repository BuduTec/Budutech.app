// Phase 5: cohort/enrichment audit. Pure function over supplied rows:
// counts, dedupe and sendability flags only. It never invents contacts,
// filing status or director/phone data (not in the collected CAC data).
// "sendable" means: unique RC/name, identity present, valid email, and
// not in the suppression set handed in. The route merges the live DB
// suppression list (fail-closed) before calling this.
import { normalizeEmail } from "./suppression";

export type CohortRow = {
  company_name?: unknown; rc_number?: unknown;
  incorporation_year?: unknown; category?: unknown;
  email?: unknown; notes?: unknown;
};

// "RC123", "123", "0123" and 123 are the same CAC record.
export function canonicalRc(raw: unknown): string {
  if (typeof raw !== "string" && typeof raw !== "number") return "";
  const s = String(raw).trim().toUpperCase().replace(/^RC[\s-]*/, "").replace(/[\s-]/g, "");
  if (/^\d+$/.test(s)) return s.replace(/^0+(?=\d)/, "");
  return s.slice(0, 64);
}

function parseYear(raw: unknown): number | null {
  const n = typeof raw === "number" ? raw
    : typeof raw === "string" && /^\d{4}$/.test(raw.trim()) ? Number(raw.trim())
    : NaN;
  return Number.isSafeInteger(n) && n >= 1900 && n <= 2100 ? n : null;
}

export function auditCohort(rows: CohortRow[], suppressedInput: Set<string> = new Set()) {
  const suppressed = new Set<string>();
  for (const entry of suppressedInput) {
    const email = normalizeEmail(entry);
    if (email) suppressed.add(email);
  }
  const allRc = new Set<string>();
  const seenRc = new Set<string>(); const seenName = new Set<string>();
  const seenEmail = new Set<string>();
  const bySegment: Record<string, number> = {};
  let duplicates = 0, missingEmail = 0, invalidEmail = 0, missingIdentity = 0,
    invalidYear = 0, mismatchFlagged = 0, suppressedCount = 0, sendable = 0,
    duplicateEmailRows = 0;
  const excluded: { rc: string; reason: string }[] = [];

  for (const row of rows) {
    if (!row || typeof row !== "object" || Array.isArray(row)) {
      missingIdentity++;
      bySegment["unknown:unknown"] = (bySegment["unknown:unknown"] || 0) + 1;
      excluded.push({ rc: "", reason: "row is not an object" });
      continue;
    }
    const name = typeof row.company_name === "string"
      ? row.company_name.trim().slice(0, 500) : "";
    const rc = canonicalRc(row.rc_number);
    if (rc) allRc.add(rc);
    const year = parseYear(row.incorporation_year);
    if (year === null) invalidYear++;
    const category = typeof row.category === "string"
      ? row.category.trim().toLowerCase().slice(0, 60) : "";
    const segment = `${year ?? "unknown"}:${category || "unknown"}`;
    bySegment[segment] = (bySegment[segment] || 0) + 1;

    const nameKey = name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if ((rc && seenRc.has(rc)) || (nameKey && seenName.has(nameKey))) {
      duplicates++; excluded.push({ rc, reason: "duplicate RC or name" }); continue;
    }
    if (rc) seenRc.add(rc);
    if (nameKey) seenName.add(nameKey);

    if (!name || !rc) {
      missingIdentity++;
      excluded.push({ rc, reason: "missing name or RC" }); continue;
    }
    const notes = typeof row.notes === "string"
      ? row.notes.toLowerCase().slice(0, 2000) : "";
    const mismatchResolved = /mismatch[^.]{0,40}(resolved|cleared|fixed)/.test(notes)
      || notes.includes("no mismatch");
    if (!mismatchResolved && /rc mismatch|mismatch\s*[-\u2013\u2014]?\s*verify/.test(notes)) {
      mismatchFlagged++; excluded.push({ rc, reason: "RC mismatch - verify" }); continue;
    }
    const rawEmail = typeof row.email === "string" ? row.email.trim() : "";
    if (!rawEmail) { missingEmail++; excluded.push({ rc, reason: "contact needed" }); continue; }
    const email = normalizeEmail(rawEmail);
    if (!email) { invalidEmail++; excluded.push({ rc, reason: "invalid email format" }); continue; }
    if (suppressed.has(email)) {
      suppressedCount++; excluded.push({ rc, reason: "suppressed" }); continue;
    }
    // Same inbox for several companies is reported, not silently merged:
    // each company is still sendable, but the pilot must expect repeats.
    if (seenEmail.has(email)) duplicateEmailRows++;
    else seenEmail.add(email);
    sendable++;
  }
  return {
    total: rows.length, uniqueRc: allRc.size, bySegment, duplicates,
    missingIdentity, invalidYear, missingEmail, invalidEmail,
    mismatchFlagged, suppressedCount, sendable,
    uniqueSendableEmails: seenEmail.size, duplicateEmailRows,
    excludedCount: excluded.length,
    excludedTruncated: excluded.length > 200,
    excluded: excluded.slice(0, 200),
    filingStatus: "Not verified",
  };
}
