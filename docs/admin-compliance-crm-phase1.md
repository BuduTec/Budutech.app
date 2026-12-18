# Admin Compliance CRM Phase 1

Route: `/admin/compliance` (noindex). Auth: `ADMIN_PASSWORD` (12+ chars) +
optional `ADMIN_SESSION_SECRET`, httpOnly strict cookie, 8h.

Lifecycle: new → contacted → reviewing → quoted → approved → filing →
completed; lost/suppressed terminal. Assignment, next action, internal
notes; every update writes `compliance_audit_logs`.

Guardrails: filing status not verified until individually checked;
₦7,000/filing year service charge, official CAC charges separate;
not CAC. No outreach is sent by this admin.

Before use: apply migration `20261218000003_admin_compliance_crm.sql`
via Supabase dashboard (file only in this PR), set env vars in Vercel.
Existing tables for reviews/quotes/cases/reminders/consent remain the
Phase 2 surfaces.
