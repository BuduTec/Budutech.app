// Phase 2: quote calculation. BuduTech service charge is the only approved
// rate (₦7,000 per filing year, Emmanuel 18 Dec 2026). Official CAC charges
// are never defaulted: grand total stays null until a human supplies the
// verified amounts with source + verification date (spec 9.4 / 12.4).
export const BUDUTECH_FEE_PER_YEAR_KOBO = 700_000; // ₦7,000 in kobo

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
  grandTotalKobo: number | null;
  blockers: string[];
};

function validKobo(v: unknown): v is number {
  return typeof v === "number" && Number.isSafeInteger(v) && v >= 0;
}

export function calculateQuote(input: QuoteInput): QuoteCalc {
  const blockers: string[] = [];
  if (!Number.isSafeInteger(input.filingYearCount) || input.filingYearCount < 1 || input.filingYearCount > 30)
    blockers.push("filingYearCount must be an integer between 1 and 30");
  const years = blockers.length ? 0 : input.filingYearCount;
  const serviceTotal = years * BUDUTECH_FEE_PER_YEAR_KOBO;

  const officialFields = [
    input.cacFilingFeeTotalKobo, input.cacPenaltyTotalKobo,
    input.statusReportFeeKobo, input.otherCostsKobo,
  ];
  for (const v of officialFields)
    if (v !== undefined && v !== null && !validKobo(v))
      blockers.push("official/other amounts must be non-negative integer kobo");

  const anyOfficial = officialFields.some((v) => v !== undefined && v !== null);
  const source = (input.officialFeeSource || "").trim();
  const verifiedAt = input.officialFeeVerifiedAt || "";
  const verifiedDateOk = !!verifiedAt && !Number.isNaN(Date.parse(verifiedAt))
    && Date.parse(verifiedAt) <= Date.now();
  if (anyOfficial && !source) blockers.push("officialFeeSource is required with official amounts");
  if (anyOfficial && !verifiedDateOk)
    blockers.push("officialFeeVerifiedAt must be a valid past/present date with official amounts");

  // Final total only when filing fee + penalty were both explicitly verified
  // (0 is allowed if the human verified nil). Status-report/other default 0
  // only in that verified case; otherwise they are not silently assumed.
  const officialVerified = !blockers.length
    && validKobo(input.cacFilingFeeTotalKobo) && validKobo(input.cacPenaltyTotalKobo)
    && !!source && verifiedDateOk;
  const grandTotalKobo = officialVerified
    ? serviceTotal + (input.cacFilingFeeTotalKobo as number)
      + (input.cacPenaltyTotalKobo as number)
      + (validKobo(input.statusReportFeeKobo) ? input.statusReportFeeKobo : 0)
      + (validKobo(input.otherCostsKobo) ? input.otherCostsKobo : 0)
    : null;
  if (!officialVerified && !blockers.length)
    blockers.push("official CAC charges not yet verified: quote stays draft, no grand total, no statutory amount requested");

  return {
    budutechFeePerYearKobo: BUDUTECH_FEE_PER_YEAR_KOBO,
    budutechServiceTotalKobo: serviceTotal,
    officialVerified, grandTotalKobo, blockers,
  };
}
