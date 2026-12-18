-- Phases 2-6. FILE ONLY: apply via Supabase dashboard after review,
-- after 20261218000002 and 20261218000003. Idempotent where practical.
-- Phase 2: quote approval/payment-instruction state (values supplied by
-- Emmanuel later; nothing seeded, no bank details in code or migration).
alter table public.compliance_quotes add column if not exists payment_instructions text;
alter table public.compliance_quotes add column if not exists client_approved_at timestamptz;
alter table public.compliance_quotes drop constraint if exists compliance_quotes_status_check;
alter table public.compliance_quotes add constraint compliance_quotes_status_check
  check (quote_status in ('draft','sent','approved','rejected','expired'));
-- Grand total may only exist with a verified official-fee source/date.
alter table public.compliance_quotes drop constraint if exists compliance_quotes_grand_total_verified_check;
alter table public.compliance_quotes add constraint compliance_quotes_grand_total_verified_check
  check (grand_total_kobo is null
    or (official_fee_source is not null and official_fee_verified_at is not null));
-- Phase 4: January 2027 reminder is email-only (Emmanuel, 18 Dec 2026).
alter table public.compliance_reminders add column if not exists channel text not null default 'email';
alter table public.compliance_reminders drop constraint if exists compliance_reminders_january_email_only_check;
alter table public.compliance_reminders add constraint compliance_reminders_january_email_only_check
  check (reminder_type is distinct from 'january_2027' or channel = 'email');
create index if not exists compliance_reminders_due_idx
  on public.compliance_reminders (scheduled_for) where reminder_status = 'pending';
create index if not exists compliance_quotes_lead_idx
  on public.compliance_quotes (lead_id, created_at desc);
-- Phase 3 suppression table itself is in 20261218000002; not redefined here.
