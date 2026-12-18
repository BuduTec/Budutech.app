// Phase 4: January 2027 reminder. Emmanuel's decision (18 Dec 2026):
// 4 Jan 2027 09:00 Africa/Lagos, EMAIL ONLY. This module only plans a
// dry-run queue; it contains no send path. Activation needs Emmanuel's
// plain-words approval plus Sender verification (Phase 6 gate).
export const JANUARY_REMINDER_AT_UTC = "2027-01-04T08:00:00.000Z"; // 09:00 WAT
export const JANUARY_CHANNEL = "email" as const;

export type ReminderRow = {
  id: string; lead_id: string; reminder_status: string;
  scheduled_for: string | null; sent_at: string | null;
  cancelled_at: string | null;
};
export function planJanuaryQueue(rows: ReminderRow[], now = new Date()) {
  const due = rows.filter((r) =>
    r.reminder_status === "pending" && !r.sent_at && !r.cancelled_at
    && !!r.scheduled_for && Date.parse(r.scheduled_for) <= now.getTime());
  return {
    channel: JANUARY_CHANNEL, scheduledForUtc: JANUARY_REMINDER_AT_UTC,
    total: rows.length, dueCount: due.length,
    dueLeadIds: due.map((r) => r.lead_id),
    sendEnabled: false,
    note: "Dry-run only. No email or WhatsApp is sent by this code.",
  };
}
