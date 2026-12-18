-- FILE ONLY — NOT APPLIED. Kiisi applies via Supabase dashboard after review.
-- Future opaque-token revocation + suppression (Hydrogen Task 0/3).
create table if not exists public.interest_tokens (
  id uuid primary key default gen_random_uuid(),
  token_hash text not null unique,
  rc_number text not null,
  intent text not null check (intent in ('interested','january_reminder')),
  expires_at timestamptz not null,
  revoked_at timestamptz,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.email_suppression (
  email text primary key,
  reason text not null,
  created_at timestamptz not null default now()
);
alter table public.interest_tokens enable row level security;
alter table public.email_suppression enable row level security;
