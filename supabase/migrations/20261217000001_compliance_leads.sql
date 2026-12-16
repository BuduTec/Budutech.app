-- BuduTech Annual Returns V1: lead capture + compliance workflow tables.
-- Apply in the BuduTech Supabase project (NOT JP Academy) before enabling
-- SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY on the website.
-- RLS is enabled with no public policies: only the server (service role)
-- and authorised staff tooling can access these records.

create table if not exists public.compliance_leads (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  company_name text not null,
  rc_number text not null,
  incorporation_year int not null,
  incorporation_date date,
  company_type text,
  member_count_category text,
  agm_status text,
  previous_returns_status text,
  help_with text,
  preferred_contact_channel text not null check (preferred_contact_channel in ('whatsapp','email')),
  contact_name text,
  email text,
  phone text,
  lead_source text not null default 'annual_returns_website',
  campaign_name text,
  campaign_segment text,
  lead_status text not null default 'new',
  assigned_to text,
  service_consent boolean not null default false,
  marketing_consent boolean not null default false,
  consent_text_version text,
  utm jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_contacted_at timestamptz,
  closed_at timestamptz
);

create table if not exists public.consent_records (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.compliance_leads(id) on delete cascade,
  consent_type text not null check (consent_type in ('service_request','marketing_email','marketing_whatsapp','reminder')),
  is_granted boolean not null,
  consent_text_version text,
  source_page text,
  created_at timestamptz not null default now(),
  withdrawn_at timestamptz,
  withdrawal_source text
);

create table if not exists public.compliance_reviews (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.compliance_leads(id) on delete cascade,
  reviewer_id text,
  review_date timestamptz not null default now(),
  record_source text,
  record_checked_at timestamptz,
  incorporation_details_verified boolean,
  filing_history_summary text,
  possible_outstanding_years jsonb,
  company_status_observed text,
  status_evidence_reference text,
  agm_information text,
  uncertainties text,
  recommended_next_step text,
  review_notes text,
  approved_by text
);

create table if not exists public.compliance_quotes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.compliance_leads(id) on delete cascade,
  quote_number text unique,
  currency text not null default 'NGN',
  filing_year_count int not null,
  budutech_fee_per_year_kobo bigint not null,
  budutech_service_total_kobo bigint not null,
  cac_filing_fee_total_kobo bigint,
  cac_penalty_total_kobo bigint,
  status_report_fee_kobo bigint,
  other_costs_kobo bigint,
  official_fee_source text,
  official_fee_verified_at timestamptz,
  grand_total_kobo bigint,
  scope_description text,
  exclusions text,
  quote_status text not null default 'draft',
  valid_until date,
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.compliance_cases (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.compliance_leads(id) on delete cascade,
  quote_id uuid references public.compliance_quotes(id),
  case_status text not null default 'new',
  approved_scope text,
  documents_received_status text,
  payment_status text,
  statutory_payment_status text,
  filing_submission_reference text,
  submitted_at timestamptz,
  cac_response_status text,
  completed_at timestamptz,
  delivery_reference text,
  assigned_staff_id text,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.compliance_reminders (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.compliance_leads(id) on delete cascade,
  reminder_type text,
  scheduled_for timestamptz,
  consent_record_id uuid references public.consent_records(id),
  reminder_status text not null default 'pending',
  last_legal_review_at timestamptz,
  sent_at timestamptz,
  cancelled_at timestamptz
);

create table if not exists public.compliance_audit_logs (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.compliance_leads(id) on delete set null,
  actor text,
  action text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.compliance_leads enable row level security;
alter table public.consent_records enable row level security;
alter table public.compliance_reviews enable row level security;
alter table public.compliance_quotes enable row level security;
alter table public.compliance_cases enable row level security;
alter table public.compliance_reminders enable row level security;
alter table public.compliance_audit_logs enable row level security;

create index if not exists compliance_leads_status_idx on public.compliance_leads (lead_status, created_at desc);
create index if not exists compliance_leads_rc_idx on public.compliance_leads (rc_number);
