# Annual Returns Phases 2–6 (Hydrogen plan, Kiisi-built/audited)

Labels: Verified / Implemented / Unverified / Blocked / Not done.
No live send, payment, deploy or merge is authorised by this document.

## Phase 2 — Quote / payment design: Implemented (draft only)
- `POST /api/admin/compliance/quotes` (admin session required) creates a
  draft in `compliance_quotes` for an existing, quotable lead (missing
  lead = 404; lost/suppressed = 409). BuduTech fee ₦7,000/filing year in
  integer kobo.
- Grand total stays null until a human supplies ALL FOUR official/other
  amounts explicitly (0 = verified nil; omitted = unknown, never
  silently ₦0) with source + a real ISO verification date. Amounts are
  capped per line as a typo guard. The DB constraint enforces the same
  rule, including grand total = sum of parts.
- Blocked: bank/payment instructions and quote T&Cs need Emmanuel's
  confirmation. None are invented, seeded or sent. Client approval uses
  the existing `approved_at` column, not an automated flow yet.
- Not done: quote PDF/print view, client-facing approval link, payment
  collection. Payment status fields already exist on `compliance_cases`.

## Phase 3 — Sender sync / suppression: Implemented (suppression core)
- `GET/POST /api/admin/compliance/suppression`; insert-only, no delete
  route, checks fail closed (502 = do not send). Emails are normalised
  inside every library entry point and by a DB check constraint, so
  case/whitespace variants cannot bypass suppression.
- Blocked/Unverified: `email_suppression` table is migration
  `20261218000002` file-only until applied; Sender token/plan/webhook and
  bounce/complaint sync are unverified — no Sender API call is made here.
- Not done: automatic Sender group sync. Pilot import stays manual and
  approval-gated (Phase 6).

## Phase 4 — January automation: Implemented (dry-run queue only)
- Canonical: 4 Jan 2027 09:00 Africa/Lagos, email only, WhatsApp number
  collected but no January WhatsApp. Reminder rows carry
  `reminder_type = 'january_annual_returns'` (written by the
  interested-flow route); the queue query and the email-only DB
  constraint use that exact string.
- `GET /api/admin/compliance/january-reminders` returns the dry-run
  queue, paginated (truncation is reported, never silent). Nothing is
  due before the canonical moment; duplicate leads are counted once;
  invalid/early scheduled rows are reported as anomalies. There is
  deliberately no send handler, and suppression is NOT checked by this
  queue (`suppressionChecked: false`).
- Activation needs Emmanuel's plain-words approval, suppression + email
  check per recipient, Sender test to Emmanuel first, and legal/facts
  recheck before sending.

## Phase 5 — Enrichment / cohort audit: Implemented (audit tool)
- `POST /api/admin/compliance/cohort-audit` (admin, max 500 rows):
  segment counts, canonical RC/name dedupe (`RC123` = `123`),
  missing identity/year/email, invalid email, RC-mismatch flags,
  duplicate-email reporting, sendable count. The live DB suppression
  list is always merged in; if it cannot be read the audit is refused
  (502, fail-closed) rather than trusting a caller-supplied list.
- Filing status stays Not verified; director/phone are not in collected
  data and are never invented.
- Verified state carried in: 1,462/4,500 rows, 105 with email, CAC
  cooldown until 18 Dec 2026 20:38 WAT. Enrichment itself (capturing
  email in the same collection run, 2024 companies first) continues in
  the collection schedule, not in this code.

## Phase 6 — Pilot runbook / launch gate: Implemented (gate, not launch)
1. Migrations 0002 → 0003 → 0004 applied via Supabase dashboard (run
   the pre-check queries in 0004 first); `ADMIN_PASSWORD` set in Vercel
   Production by Emmanuel (secure route, never chat); admin login +
   quote/suppression/queue routes tested live.
2. Cohort audit on the exact pilot rows; exclusions listed with reasons;
   suppression checked against the DB; personalisation fields present
   for every row.
3. Test send to Emmanuel only, real signed links; click-through proof:
   lead saved, alert at compliance@budutech.app, thank-you received.
4. Emmanuel approves exact pilot recipients in plain words (current
   candidate: 8 sendable 2024 companies; nothing sent yet).
5. Send pilot only; report bounce/complaint/reply/opt-out before scaling.
- Blocked: legal review sign-off, Sender webhook verification, live
  Supabase/RLS verification, compliance@ forwarding arrival proof.

## Audit
Typecheck/build, pure-logic adversarial tests and mock-Supabase route
tests are reported in the PR. Live Supabase behaviour is Unverified
until migrations/env are in place.
