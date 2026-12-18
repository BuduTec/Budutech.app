import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { LEAD_STAGES, updateLead } from "@/lib/compliance/admin";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TERMINAL = ["completed","lost","suppressed"];
const TEXT_LIMITS: Record<string, number> = { assigned_to: 120, next_action: 500, internal_notes: 5000 };
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  if (!UUID_RE.test(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const body = raw as Record<string, unknown>;
  const patch: Record<string, unknown> = {};
  if (body.lead_status !== undefined) {
    if (typeof body.lead_status !== "string" || !LEAD_STAGES.includes(body.lead_status as typeof LEAD_STAGES[number]))
      return NextResponse.json({ error: "Invalid stage" }, { status: 400 });
    patch.lead_status = body.lead_status;
    if (body.lead_status === "contacted") patch.last_contacted_at = new Date().toISOString();
    patch.closed_at = TERMINAL.includes(body.lead_status) ? new Date().toISOString() : null;
  }
  for (const [k, max] of Object.entries(TEXT_LIMITS)) {
    if (body[k] === undefined) continue;
    if (body[k] !== null && typeof body[k] !== "string")
      return NextResponse.json({ error: `Invalid ${k}` }, { status: 400 });
    const value = typeof body[k] === "string" ? (body[k] as string).trim().slice(0, max) : "";
    patch[k] = value || null;
  }
  if (body.next_action_at !== undefined) {
    if (body.next_action_at === null || body.next_action_at === "") patch.next_action_at = null;
    else if (typeof body.next_action_at === "string" && !Number.isNaN(Date.parse(body.next_action_at)))
      patch.next_action_at = new Date(body.next_action_at).toISOString();
    else return NextResponse.json({ error: "Invalid next_action_at" }, { status: 400 });
  }
  if (!Object.keys(patch).length) return NextResponse.json({ error: "No valid fields" }, { status: 400 });
  try {
    const { lead, auditOk } = await updateLead(id, patch, "admin");
    if (!lead) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    return NextResponse.json({ lead, auditOk });
  } catch { return NextResponse.json({ error: "Update failed; migration/env may be pending" }, { status: 502 }); }
}
