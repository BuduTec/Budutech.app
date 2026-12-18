-- Corrective: interested-flow consent types.
-- FILE ONLY: apply via Supabase dashboard after review, before the pilot send.
--
-- Bug: app/api/annual-returns/interested/route.ts inserts consent_type
-- 'whatsapp_contact' (separate unticked WhatsApp permission) and
-- 'reminder_email_only' (January 2027 email-only reminder), but the
-- consent_records check from 20261217000001 only allows
-- ('service_request','marketing_email','marketing_whatsapp','reminder').
-- The batch insert is rejected as a whole, silently losing even the
-- service_request consent record for those leads.
--
-- Fix: widen the check to include the two precise types the route writes.
-- Existing values stay valid; no data is changed. The precise types are
-- kept instead of mapping to 'marketing_whatsapp'/'reminder' so WhatsApp
-- contact permission is never overstated as marketing consent, and the
-- email-only nature of the January reminder stays explicit.
--
-- Pre-check (must return no rows; any other value needs a decision first):
--   select distinct consent_type from public.consent_records
--     where consent_type not in ('service_request','marketing_email',
--       'marketing_whatsapp','reminder','whatsapp_contact',
--       'reminder_email_only');
-- Drop whatever check constraint currently governs consent_type, by
-- inspection rather than assumed name: if the live table was created by a
-- variant script with a different constraint name, dropping only the
-- default name would no-op and the old check would keep rejecting the
-- new types alongside the widened one.
do $$
declare c record;
begin
  for c in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace nsp on nsp.oid = rel.relnamespace
    where nsp.nspname = 'public'
      and rel.relname = 'consent_records'
      and con.contype = 'c'
      and pg_get_constraintdef(con.oid) ilike '%consent_type%'
  loop
    execute format('alter table public.consent_records drop constraint %I', c.conname);
  end loop;
end $$;
alter table public.consent_records
  add constraint consent_records_consent_type_check
  check (consent_type in ('service_request','marketing_email',
    'marketing_whatsapp','reminder','whatsapp_contact',
    'reminder_email_only'));
