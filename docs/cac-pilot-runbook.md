# CAC Annual Returns Pilot Runbook

Decisions: 2024 companies first [I'm interested]; 2025 [Remind me in January], email-only 4 Jan 2027 09:00 Africa/Lagos (Emmanuel). WhatsApp compulsory, E.164 stored, separate optional WhatsApp permission. ₦7,000/year, official separate. Not CAC, no overdue claim.

## Pre-send gate
1. Verify batch emails individually; suppression/opt-out check; exclude typo/mismatch rows.
2. Merge PR only on Emmanuel word; set INTEREST_LINK_SECRET in Vercel (Kiisi, never Hydrogen).
3. Regenerate opaque links with real secret; test token tamper/expiry, no PII in URL, no Pixel/GA on interested page.
4. Sender test to Emmanuel first; click through; verify lead saved, alert compliance@budutech.app, thank-you received, re-click dedupes.
5. Send approved pilot only (8 sendable 2024 companies). Report bounce/complaint/reply before larger batch.

## January reminder
Ops sends email only 4 Jan 2027 09:00 WAT to pending compliance_reminders. No WhatsApp reminder.

## Migration
supabase/migrations/20261218000002_interest_tokens_suppression.sql is FILE ONLY, not applied. Kiisi applies via dashboard after review; current code does not depend on it.
