# Admin Compliance CRM Phase 1

Route: `/admin/compliance` (noindex; GA/Meta Pixel suppressed on `/admin`).
Auth: `ADMIN_PASSWORD` (12+ chars) + optional `ADMIN_SESSION_SECRET`
(16+ chars; shorter values are ignored and the password signs sessions),
httpOnly strict cookie, 8h, sign-out button. Note: with a session secret
set, rotating the password does not invalidate live sessions — rotate the
secret too. Login rate-limit: 5 failed attempts / 15 min per IP, in-memory
per instance (best-effort, not durable).

Lifecycle: new → contacted → reviewing → quoted → approved → filing →
completed; lost/suppressed terminal. Reopening a terminal lead clears
`closed_at`. Assignment, next action (+ date), internal notes; updates
write `compliance_audit_logs` best-effort — the API returns `auditOk`
and the UI warns if that write failed. List shows newest 200 leads.

Guardrails: filing status not verified until individually checked;
₦7,000/filing year service charge, official CAC charges separate;
not CAC. No outreach is sent by this admin.

Before use: apply migration `20261218000003_admin_compliance_crm.sql`
via Supabase dashboard (file only in this PR; run its pre-check query
first), set env vars in Vercel (`ADMIN_PASSWORD`, optional
`ADMIN_SESSION_SECRET`; `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`
already used by the lead-capture route).
Existing tables for reviews/quotes/cases/reminders/consent remain the
Phase 2 surfaces.
