import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { isAdmin } from "@/lib/admin/auth";
import { calculateQuote, parseVerifiedAt } from "@/lib/compliance/quote";
import { complianceRest } from "@/lib/compliance/suppression";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NO_STORE = { "Cache-Control": "private, no-store" };
const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: NO_STORE });

// Phase 2: create a DRAFT quote only. No payment instructions are invented
// (bank details/T&Cs are Blocked on Emmanuel), nothing is sent to a client.
export async function POST(req: Request) {
  if (!(await isAdmin())) return json({ error: "Unauthorized" }, 401);
  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return json({ error: "Invalid body" }, 400);
  const b = raw as Record<string, unknown>;
  if (typeof b.lead_id !== "string" || !UUID_RE.test(b.lead_id))
    return json({ error: "Invalid lead_id" }, 400);

  // Optional text: absent/null is fine, a wrong type or over-length value
  // is a 400 rather than silently stored as null/truncated.
  const text = (k: string, max: number): string | null | undefined => {
    if (b[k] === undefined || b[k] === null) return null;
    if (typeof b[k] !== "string" || (b[k] as string).trim().length > max) return undefined;
    return (b[k] as string).trim() || null;
  };
  const scope = text("scope_description", 2000);
  const exclusions = text("exclusions", 2000);
  const source = text("official_fee_source", 300);
  if (scope === undefined || exclusions === undefined || source === undefined)
    return json({ error: "Invalid text field (type or length)" }, 400);
  if (b.official_fee_verified_at !== undefined && b.official_fee_verified_at !== null
    && typeof b.official_fee_verified_at !== "string")
    return json({ error: "Invalid official_fee_verified_at" }, 400);

  // valid_until must be a real calendar date, not in the past; an invalid
  // value is a 400, never silently dropped to null.
  let validUntil: string | null = null;
  if (b.valid_until !== undefined && b.valid_until !== null) {
    const iso = typeof b.valid_until === "string"
      ? parseVerifiedAt(b.valid_until.trim()) : null;
    const todayUtc = new Date().toISOString().slice(0, 10);
    if (!iso || typeof b.valid_until !== "string"
      || !/^\d{4}-\d{2}-\d{2}$/.test(b.valid_until.trim())
      || b.valid_until.trim() < todayUtc)
      return json({ error: "valid_until must be a real YYYY-MM-DD date, today or later" }, 400);
    validUntil = b.valid_until.trim();
  }

  const num = (k: string) => (b[k] === undefined || b[k] === null ? null : b[k] as number);
  const calc = calculateQuote({
    filingYearCount: b.filing_year_count as number,
    cacFilingFeeTotalKobo: num("cac_filing_fee_total_kobo"),
    cacPenaltyTotalKobo: num("cac_penalty_total_kobo"),
    statusReportFeeKobo: num("status_report_fee_kobo"),
    otherCostsKobo: num("other_costs_kobo"),
    officialFeeSource: source,
    officialFeeVerifiedAt: typeof b.official_fee_verified_at === "string"
      ? b.official_fee_verified_at : null,
  });
  const hardBlockers = calc.blockers.filter((x) => !x.startsWith("official CAC charges not yet"));
  if (hardBlockers.length)
    return json({ error: "Invalid quote", blockers: hardBlockers }, 400);

  try {
    // The lead must exist and be quotable; a missing lead is a 404, not a
    // misleading 502 from the foreign-key failure.
    const leadQ = new URLSearchParams({
      select: "id,lead_status", id: `eq.${b.lead_id}`, limit: "1",
    });
    const leads = await complianceRest(`compliance_leads?${leadQ}`);
    const lead = Array.isArray(leads) ? leads[0] : null;
    if (!lead) return json({ error: "Lead not found" }, 404);
    if (lead.lead_status === "lost" || lead.lead_status === "suppressed")
      return json({ error: `Lead is ${lead.lead_status}; not quotable` }, 409);

    const quoteNumber = `BTQ-${randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase()}`;
    const rows = await complianceRest("compliance_quotes", {
      method: "POST",
      body: JSON.stringify({
        lead_id: b.lead_id,
        quote_number: quoteNumber,
        currency: "NGN",
        filing_year_count: b.filing_year_count,
        budutech_fee_per_year_kobo: calc.budutechFeePerYearKobo,
        budutech_service_total_kobo: calc.budutechServiceTotalKobo,
        cac_filing_fee_total_kobo: num("cac_filing_fee_total_kobo"),
        cac_penalty_total_kobo: num("cac_penalty_total_kobo"),
        status_report_fee_kobo: num("status_report_fee_kobo"),
        other_costs_kobo: num("other_costs_kobo"),
        official_fee_source: calc.officialFeeVerifiedAtIso ? source : null,
        official_fee_verified_at: calc.officialFeeVerifiedAtIso,
        grand_total_kobo: calc.grandTotalKobo,
        scope_description: scope,
        exclusions,
        quote_status: "draft",
        valid_until: validUntil,
      }),
    });
    const quote = Array.isArray(rows) ? rows[0] : null;
    if (!quote) return json({ error: "Quote save returned no row" }, 502);
    let auditOk = true;
    try {
      await complianceRest("compliance_audit_logs", { method: "POST",
        body: JSON.stringify({ lead_id: b.lead_id, actor: "admin",
          action: "quote_draft_created",
          detail: { quote_number: quoteNumber, officialVerified: calc.officialVerified } }) });
    } catch { auditOk = false; }
    return json({ quote, calc, auditOk,
      paymentInstructions: "Blocked: bank/payment details and quote T&Cs need Emmanuel's confirmation; none invented." }, 201);
  } catch { return json({ error: "Quote save failed; migration/env may be pending" }, 502); }
}
