// Phase 4: January 2027 reminder. Emmanuel's decision (18 Dec 2026):
// 4 Jan 2027 09:00 Africa/Lagos, EMAIL ONLY. This module only plans a
// dry-run queue; it contains no send path. Activation needs Emmanuel's
// plain-words approval plus Sender verification (Phase 6 gate).
export const JANUARY_REMINDER_AT_UTC = "2027-01-04T08:00:00.000Z"; // 09:00 WAT
export const JANUARY_CHANNEL = "email" as const;
// Must match the reminder_type written by the interested-flow route
// (app/api/annual-returns/interested). A different string here made the
// queue silently empty and the email-only DB constraint inert.
export const JANUARY_REMINDER_TYPE = "january_annual_returns" as const;

export type ReminderRow = {
  id: string; lead_id: string; reminder_status: string;
  scheduled_for: string | null; sent_at: string | null;
  cancelled_at: string | null;
};

export function planJanuaryQueue(
  rows: ReminderRow[], now = new Date(), opts: { truncated?: boolean } = {},
) {
  const canonicalMs = Date.parse(JANUARY_REMINDER_AT_UTC);
  const dueLeadIds: string[] = [];
  const seenLead = new Set<string>();
  let pendingCount = 0, notYetDueCount = 0, duplicateLeadRows = 0,
    invalidScheduledCount = 0, earlyScheduledCount = 0;

  for (const r of rows) {
    if (!r || typeof r !== "object") { invalidScheduledCount++; continue; }
    if (r.reminder_status !== "pending" || r.sent_at || r.cancelled_at) continue;
    pendingCount++;
    const scheduledMs = r.scheduled_for ? Date.parse(r.scheduled_for) : NaN;
    if (Number.isNaN(scheduledMs)) { invalidScheduledCount++; continue; }
    if (scheduledMs < canonicalMs) earlyScheduledCount++;
    // Never due before the canonical moment, even if a row was scheduled
    // early by mistake; after it, overdue rows stay due for catch-up.
    if (now.getTime() < canonicalMs || scheduledMs > now.getTime()) {
      notYetDueCount++; continue;
    }
    if (seenLead.has(r.lead_id)) { duplicateLeadRows++; continue; }
    seenLead.add(r.lead_id);
    dueLeadIds.push(r.lead_id);
  }
  return {
    channel: JANUARY_CHANNEL, reminderType: JANUARY_REMINDER_TYPE,
    scheduledForUtc: JANUARY_REMINDER_AT_UTC,
    total: rows.length, truncated: !!opts.truncated,
    pendingCount, notYetDueCount, duplicateLeadRows,
    invalidScheduledCount, earlyScheduledCount,
    dueCount: dueLeadIds.length, dueLeadIds,
    sendEnabled: false, suppressionChecked: false,
    note: "Dry-run only. No email or WhatsApp is sent by this code. "
      + "Suppression and email presence must be checked per recipient before any send.",
  };
}
