import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { planJanuaryQueue, type ReminderRow } from "@/lib/compliance/january-reminders";
import { complianceRest } from "@/lib/compliance/suppression";

// Phase 4: dry-run queue only. There is deliberately no POST/send handler.
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const q = new URLSearchParams({
      select: "id,lead_id,reminder_status,scheduled_for,sent_at,cancelled_at",
      reminder_type: "eq.january_2027", order: "scheduled_for.asc", limit: "1000",
    });
    const rows = await complianceRest(`compliance_reminders?${q}`) as ReminderRow[];
    return NextResponse.json(planJanuaryQueue(Array.isArray(rows) ? rows : []));
  } catch { return NextResponse.json({ error: "Reminder queue unavailable; migration/env may be pending" }, { status: 502 }); }
}
