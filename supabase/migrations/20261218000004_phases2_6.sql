-- Phases 2-6. FILE ONLY: apply via Supabase dashboard after review,
-- after 20261218000002 and 20261218000003. Idempotent where practical.
--
-- PRE-CHECKS (constraints validate existing rows; each query must return
-- no rows before applying, or fix the data first):
--   select id, quote_status from public.compliance_quotes
--     where quote_status not in ('draft','sent','approved','rejected','expired');
--   select id from public.compliance_quotes where grand_total_kobo is not null
--     and (cac_filing_fee_total_kobo is null or cac_penalty_total_kobo is null
--       or status_report_fee_kobo is null or other_costs_kobo is null
--       or official_fee_source is null or official_fee_verified_at is null
--       or grand_total_kobo <> budutech_service_total_kobo
--         + cac_filing_fee_total_kobo + cac_penalty_total_kobo
--         + status_report_fee_kobo + other_costs_kobo);
--   select id from public.compliance_quotes
--     where filing_year_count not between 1 and 30
--       or budutech_fee_per_year_kobo < 0 or budutech_service_total_kobo < 0
--       or coalesce(cac_filing_fee_total_kobo,0) < 0
--       or coalesce(cac_penalty_total_kobo,0) < 0
--       or coalesce(status_report_fee_kobo,0) < 0
--       or coalesce(other_costs_kobo,0) < 0
--       or budutech_service_total_kobo
--         <> filing_year_count * budutech_fee_per_year_kobo;
--   select email from public.email_suppression
--     where email <> lower(btrim(email)) or btrim(reason) = '';

-- Phase 2: payment-instruction state (values supplied by Emmanuel later;
-- nothing seeded, no bank details in code or migration). Client approval
-- uses the existing approved_at column from 20261217000001; no duplicate
-- client_approved_at column is added.
alter table public.compliance_quotes add column if not exists payment_instructions text;
alter table public.compliance_quotes drop constraint if exists compliance_quotes_status_check;
alter table public.compliance_quotes add constraint compliance_quotes_status_check
  check (quote_status in ('draft','sent','approved','rejected','expired'));
alter table public.compliance_quotes drop constraint if exists compliance_quotes_amounts_check;
alter table public.compliance_quotes add constraint compliance_quotes_amounts_check
  check (filing_year_count between 1 and 30
    and budutech_fee_per_year_kobo >= 0
    and budutech_service_total_kobo
      = filing_year_count * budutech_fee_per_year_kobo
    and coalesce(cac_filing_fee_total_kobo, 0) >= 0
    and coalesce(cac_penalty_total_kobo, 0) >= 0
    and coalesce(status_report_fee_kobo, 0) >= 0
    and coalesce(other_costs_kobo, 0) >= 0);
-- Grand total may only exist when every official/other amount was
-- explicitly supplied (0 = verified nil) with source + verification
-- date, and it must equal the sum of its parts. An omitted amount can
-- never silently become ₦0 in a final total.
alter table public.compliance_quotes drop constraint if exists compliance_quotes_grand_total_verified_check;
alter table public.compliance_quotes add constraint compliance_quotes_grand_total_verified_check
  check (grand_total_kobo is null
    or (cac_filing_fee_total_kobo is not null
      and cac_penalty_total_kobo is not null
      and status_report_fee_kobo is not null
      and other_costs_kobo is not null
      and official_fee_source is not null
      and btrim(official_fee_source) <> ''
      and official_fee_verified_at is not null
      and grand_total_kobo = budutech_service_total_kobo
        + cac_filing_fee_total_kobo + cac_penalty_total_kobo
        + status_report_fee_kobo + other_costs_kobo));

-- Phase 3: suppression rows must be stored normalised, so a direct
-- insert of 'A@B.com' can never bypass a check for 'a@b.com'.
alter table public.email_suppression drop constraint if exists email_suppression_normalised_check;
alter table public.email_suppression add constraint email_suppression_normalised_check
  check (email = lower(btrim(email)) and btrim(reason) <> '');

-- Phase 4: January 2027 reminder is email-only (Emmanuel, 18 Dec 2026).
-- reminder_type must match the interested-flow writer:
-- 'january_annual_returns' (not 'january_2027').
alter table public.compliance_reminders add column if not exists channel text not null default 'email';
alter table public.compliance_reminders drop constraint if exists compliance_reminders_january_email_only_check;
alter table public.compliance_reminders add constraint compliance_reminders_january_email_only_check
  check (reminder_type is distinct from 'january_annual_returns' or channel = 'email');
create index if not exists compliance_reminders_due_idx
  on public.compliance_reminders (scheduled_for) where reminder_status = 'pending';
create index if not exists compliance_quotes_lead_idx
  on public.compliance_quotes (lead_id, created_at desc);
-- Phase 3 suppression table itself is in 20261218000002; not redefined here.
