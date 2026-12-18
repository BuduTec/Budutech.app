import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import {
  JANUARY_REMINDER_TYPE, planJanuaryQueue, type ReminderRow,
} from "@/lib/compliance/january-reminders";
import { complianceRest } from "@/lib/compliance/suppression";

const NO_STORE = { "Cache-Control": "private, no-store" };
const MAX_ROWS = 10_000;

// Phase 4: dry-run queue only. There is deliberately no POST/send handler.
// Paginates instead of silently truncating at 1,000 rows; if the queue is
// larger than MAX_ROWS the response says truncated=true.
export async function GET() {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });
  try {
    const rows: ReminderRow[] = [];
    const page = 1000;
    let truncated = false;
    for (let offset = 0; offset <= MAX_ROWS; offset += page) {
      const q = new URLSearchParams({
        select: "id,lead_id,reminder_status,scheduled_for,sent_at,cancelled_at",
        reminder_type: `eq.${JANUARY_REMINDER_TYPE}`,
        order: "scheduled_for.asc,id.asc",
        limit: String(page), offset: String(offset),
      });
      const batch = await complianceRest(`compliance_reminders?${q}`);
      if (!Array.isArray(batch)) throw new Error("Reminder queue malformed");
      rows.push(...(batch as ReminderRow[]));
      if (batch.length < page) break;
      if (rows.length > MAX_ROWS) { truncated = true; break; }
    }
    return NextResponse.json(planJanuaryQueue(rows, new Date(), { truncated }),
      { headers: NO_STORE });
  } catch {
    return NextResponse.json(
      { error: "Reminder queue unavailable; migration/env may be pending" },
      { status: 502, headers: NO_STORE });
  }
}
