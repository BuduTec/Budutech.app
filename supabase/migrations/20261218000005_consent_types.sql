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
alter table public.consent_records
  drop constraint if exists consent_records_consent_type_check;
alter table public.consent_records
  add constraint consent_records_consent_type_check
  check (consent_type in ('service_request','marketing_email',
    'marketing_whatsapp','reminder','whatsapp_contact',
    'reminder_email_only'));
