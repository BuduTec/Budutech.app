-- Phase 1 admin CRM lifecycle. FILE ONLY: Kiisi applies via Supabase dashboard.
-- Pre-check before applying (constraint validates existing rows):
--   select distinct lead_status from public.compliance_leads;
-- Every value must be in the list below, or the constraint creation fails.
alter table public.compliance_leads add column if not exists internal_notes text;
alter table public.compliance_leads add column if not exists next_action text;
alter table public.compliance_leads add column if not exists next_action_at timestamptz;
alter table public.compliance_leads drop constraint if exists compliance_leads_lead_status_check;
alter table public.compliance_leads add constraint compliance_leads_lead_status_check
  check (lead_status in ('new','contacted','reviewing','quoted','approved','filing','completed','lost','suppressed'));
create index if not exists compliance_leads_next_action_idx on public.compliance_leads (next_action_at) where next_action_at is not null;
-- email_suppression is defined in 20261218000002; not redefined here.
