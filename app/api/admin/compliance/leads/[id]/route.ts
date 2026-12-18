import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { LEAD_STAGES, updateLead } from "@/lib/compliance/admin";
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const body = await req.json().catch(() => ({}));
  if (body.next_action_at != null && Number.isNaN(Date.parse(body.next_action_at)))
    return NextResponse.json({ error: "Invalid next_action_at" }, { status: 400 });
  const patch: Record<string, unknown> = {};
  if (body.lead_status !== undefined) {
    if (!LEAD_STAGES.includes(body.lead_status)) return NextResponse.json({ error: "Invalid stage" }, { status: 400 });
    patch.lead_status = body.lead_status;
    if (body.lead_status === "contacted") patch.last_contacted_at = new Date().toISOString();
    if (["completed","lost","suppressed"].includes(body.lead_status)) patch.closed_at = new Date().toISOString();
  }
  for (const k of ["assigned_to","internal_notes","next_action","next_action_at"])
    if (typeof body[k] === "string" || body[k] === null) patch[k] = body[k]?.slice?.(0,2000) ?? body[k];
  if (!Object.keys(patch).length) return NextResponse.json({ error: "No valid fields" }, { status: 400 });
  try { return NextResponse.json({ lead: await updateLead(id, patch, "admin") }); }
  catch { return NextResponse.json({ error: "Update failed; migration/env may be pending" }, { status: 502 }); }
}
