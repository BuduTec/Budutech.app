# Annual Returns V1 — operations

Route: `/annual-returns` (After Registration campaign).

## What V1 includes
- Educational landing page + guide sections, timing explainer (educational only,
  no CAC lookup, no definitive deadline), fee transparency, FAQs, WhatsApp CTA.
- Lead form with separate service-request consent (required) and marketing
  consent (optional, never pre-ticked), honeypot, server validation, best-effort
  rate limiting, UTM capture.
- API `POST /api/annual-returns/request-check` storing leads server-side only.
- Supabase migration for leads, consent records, reviews, quotes, cases,
  reminders and audit logs (RLS on, no public policies).

## Required configuration before launch
Set ONE durable store, otherwise the form honestly returns 503:
- `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (BuduTech project, after applying
  `supabase/migrations/20261217000001_compliance_leads.sql`), or
- `COMPLIANCE_LEAD_WEBHOOK_URL` (CRM/automation endpoint).

Never expose the service-role key to the browser.

## Guardrails (do not weaken)
- BuduTech is not CAC; disclosure stays on page, form and quotations.
- BuduTech service fee ₦7,000/filing year (confirmed by Emmanuel 17 Dec 2026);
  complex cases confirmed per quotation. Campaign WhatsApp: +234 902 759 1229
  (site.whatsapp in lib/site.ts, already the live site number).
  Official CAC fees/penalties/status-report costs are NEVER hard-coded or
  published unverified; verify against current assessment, record source + date,
  get client approval before statutory payment.
- Incorporation year alone never proves due/overdue/INACTIVE. Human review
  before any company-specific status claim, quotation or filing.
- Public CAC data is not marketing consent. Marketing only to consented leads,
  with working unsubscribe + suppression list.
- Never collect CAC/bank passwords or identity documents in the initial form.

## Workflow
new → assigned → awaiting_review → awaiting_client_information → review_complete
→ potentially_due / potential_outstanding_filings / not_currently_due →
quotation_pending → quotation_sent → awaiting_approval → awaiting_payment →
in_progress → submitted → completed (or on_hold / not_proceeding / opted_out).

Free preliminary check = basic identity/public-information review only.
Paid verification = deeper filing-history review + official status report where
required/funded + written assessment, quoted and approved first.

## Still needed before production launch
Legal review of explanations/privacy/terms; admin dashboard + staff roles; transactional
email templates + unsubscribe; quote PDF/payment; case-tracking portal.
Fee/WhatsApp confirmed and merge approved by Emmanuel 17 Dec 2026. Do not
send live marketing without Emmanuel's approval.
