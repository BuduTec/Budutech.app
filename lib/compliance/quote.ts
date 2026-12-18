// Phase 2: quote calculation. BuduTech service charge is the only approved
// rate (₦7,000 per filing year, Emmanuel 18 Dec 2026). Official CAC charges
// are never defaulted: the grand total stays null until a human supplies
// ALL FOUR official/other amounts explicitly (0 = verified nil, omitted =
// unknown) with source + verification date (spec: final total only after
// the relevant official charges have been verified).
export const BUDUTECH_FEE_PER_YEAR_KOBO = 700_000; // ₦7,000 in kobo
// Typo guard: no single official/other line above ₦1bn is accepted.
export const MAX_OFFICIAL_LINE_KOBO = 100_000_000_000;

export type QuoteInput = {
  filingYearCount: number;
  cacFilingFeeTotalKobo?: number | null;
  cacPenaltyTotalKobo?: number | null;
  statusReportFeeKobo?: number | null;
  otherCostsKobo?: number | null;
  officialFeeSource?: string | null;
  officialFeeVerifiedAt?: string | null;
};

export type QuoteCalc = {
  budutechFeePerYearKobo: number;
  budutechServiceTotalKobo: number;
  officialVerified: boolean;
  // Normalised ISO verification timestamp when a valid source+date were
  // supplied, even if the quote is still draft (partial official amounts).
  officialFeeVerifiedAtIso: string | null;
  grandTotalKobo: number | null;
  blockers: string[];
};

function validKobo(v: unknown): v is number {
  return typeof v === "number" && Number.isSafeInteger(v)
    && v >= 0 && v <= MAX_OFFICIAL_LINE_KOBO;
}

// Strict ISO date (YYYY-MM-DD, real calendar day) or ISO datetime with an
// explicit timezone. Date.parse alone rolls 2026-02-30 into March and
// accepts ambiguous strings like "Dec 18 2026"; both are rejected here.
export function parseVerifiedAt(raw: string): string | null {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (dateOnly) {
    const [y, m, d] = [Number(dateOnly[1]), Number(dateOnly[2]), Number(dateOnly[3])];
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d)
      return null;
    return dt.toISOString();
  }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/.test(raw)) {
    const t = Date.parse(raw);
    // Reject rolled-over calendar days inside datetimes too.
    const day = raw.slice(0, 10);
    if (Number.isNaN(t) || !parseVerifiedAt(day)) return null;
    return new Date(t).toISOString();
  }
  return null;
}

export function calculateQuote(input: QuoteInput): QuoteCalc {
  const blockers: string[] = [];
  const yearsOk = Number.isSafeInteger(input.filingYearCount)
    && input.filingYearCount >= 1 && input.filingYearCount <= 30;
  if (!yearsOk)
    blockers.push("filingYearCount must be an integer between 1 and 30");
  const serviceTotal = (yearsOk ? input.filingYearCount : 0) * BUDUTECH_FEE_PER_YEAR_KOBO;

  const fields: [string, number | null | undefined][] = [
    ["cacFilingFeeTotalKobo", input.cacFilingFeeTotalKobo],
    ["cacPenaltyTotalKobo", input.cacPenaltyTotalKobo],
    ["statusReportFeeKobo", input.statusReportFeeKobo],
    ["otherCostsKobo", input.otherCostsKobo],
  ];
  for (const [name, v] of fields)
    if (v !== undefined && v !== null && !validKobo(v))
      blockers.push(`${name} must be integer kobo between 0 and ${MAX_OFFICIAL_LINE_KOBO}`);

  const anyOfficial = fields.some(([, v]) => v !== undefined && v !== null);
  const source = typeof input.officialFeeSource === "string"
    ? input.officialFeeSource.trim() : "";
  if (source.length > 300) blockers.push("officialFeeSource must be at most 300 characters");
  const verifiedIso = typeof input.officialFeeVerifiedAt === "string"
    ? parseVerifiedAt(input.officialFeeVerifiedAt.trim()) : null;
  const verifiedDateOk = !!verifiedIso && Date.parse(verifiedIso) <= Date.now();
  if (anyOfficial && !source)
    blockers.push("officialFeeSource is required with official amounts");
  if (anyOfficial && !verifiedDateOk)
    blockers.push("officialFeeVerifiedAt must be a real ISO date/datetime, not in the future, with official amounts");
  if (!anyOfficial && (source || input.officialFeeVerifiedAt) && (!source || !verifiedDateOk))
    blockers.push("officialFeeSource and a valid officialFeeVerifiedAt must be supplied together");

  const allAmounts = fields.every(([, v]) => validKobo(v));
  const officialVerified = !blockers.length && allAmounts && !!source && verifiedDateOk;
  let grandTotalKobo: number | null = null;
  if (officialVerified) {
    const total = serviceTotal + fields.reduce((sum, [, v]) => sum + (v as number), 0);
    if (Number.isSafeInteger(total)) grandTotalKobo = total;
    else blockers.push("grand total exceeds safe integer range; check amounts");
  }
  if (!officialVerified && !blockers.length)
    blockers.push("official CAC charges not yet verified: quote stays draft, no grand total, no statutory amount requested");

  return {
    budutechFeePerYearKobo: BUDUTECH_FEE_PER_YEAR_KOBO,
    budutechServiceTotalKobo: serviceTotal,
    officialVerified,
    officialFeeVerifiedAtIso: source && verifiedDateOk ? verifiedIso : null,
    grandTotalKobo, blockers,
  };
}
