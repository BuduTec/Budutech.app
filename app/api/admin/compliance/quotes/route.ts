import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { isAdmin } from "@/lib/admin/auth";
import { calculateQuote } from "@/lib/compliance/quote";
import { complianceRest } from "@/lib/compliance/suppression";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Phase 2: create a DRAFT quote only. No payment instructions are invented
// (bank details/T&Cs are Blocked on Emmanuel), nothing is sent to a client.
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const b = raw as Record<string, unknown>;
  if (typeof b.lead_id !== "string" || !UUID_RE.test(b.lead_id))
    return NextResponse.json({ error: "Invalid lead_id" }, { status: 400 });
  const num = (k: string) => (b[k] === undefined || b[k] === null ? null : b[k] as number);
  const calc = calculateQuote({
    filingYearCount: b.filing_year_count as number,
    cacFilingFeeTotalKobo: num("cac_filing_fee_total_kobo"),
    cacPenaltyTotalKobo: num("cac_penalty_total_kobo"),
    statusReportFeeKobo: num("status_report_fee_kobo"),
    otherCostsKobo: num("other_costs_kobo"),
    officialFeeSource: typeof b.official_fee_source === "string" ? b.official_fee_source : null,
    officialFeeVerifiedAt: typeof b.official_fee_verified_at === "string" ? b.official_fee_verified_at : null,
  });
  const hardBlockers = calc.blockers.filter((x) => !x.startsWith("official CAC charges not yet"));
  if (hardBlockers.length)
    return NextResponse.json({ error: "Invalid quote", blockers: hardBlockers }, { status: 400 });
  const text = (k: string, max: number) =>
    typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) || null : null;
  try {
    const rows = await complianceRest("compliance_quotes", {
      method: "POST",
      body: JSON.stringify({
        lead_id: b.lead_id,
        quote_number: `BTQ-${randomUUID().slice(0, 8).toUpperCase()}`,
        currency: "NGN",
        filing_year_count: b.filing_year_count,
        budutech_fee_per_year_kobo: calc.budutechFeePerYearKobo,
        budutech_service_total_kobo: calc.budutechServiceTotalKobo,
        cac_filing_fee_total_kobo: num("cac_filing_fee_total_kobo"),
        cac_penalty_total_kobo: num("cac_penalty_total_kobo"),
        status_report_fee_kobo: num("status_report_fee_kobo"),
        other_costs_kobo: num("other_costs_kobo"),
        official_fee_source: text("official_fee_source", 300),
        official_fee_verified_at: calc.officialVerified ? b.official_fee_verified_at : null,
        grand_total_kobo: calc.grandTotalKobo,
        scope_description: text("scope_description", 2000),
        exclusions: text("exclusions", 2000),
        quote_status: "draft",
        valid_until: typeof b.valid_until === "string" && /^\d{4}-\d{2}-\d{2}$/.test(b.valid_until)
          ? b.valid_until : null,
      }),
    });
    const quote = Array.isArray(rows) ? rows[0] : null;
    let auditOk = true;
    try {
      await complianceRest("compliance_audit_logs", { method: "POST",
        body: JSON.stringify({ lead_id: b.lead_id, actor: "admin",
          action: "quote_draft_created",
          detail: { officialVerified: calc.officialVerified } }) });
    } catch { auditOk = false; }
    return NextResponse.json({ quote, calc, auditOk,
      paymentInstructions: "Blocked: bank/payment details and quote T&Cs need Emmanuel's confirmation; none invented." });
  } catch { return NextResponse.json({ error: "Quote save failed; migration/env may be pending" }, { status: 502 }); }
}
