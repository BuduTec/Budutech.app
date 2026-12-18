import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { addSuppression, isSuppressed, normalizeEmail } from "@/lib/compliance/suppression";

// Phase 3: check/add suppression. No delete route by design.
export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const email = normalizeEmail(new URL(req.url).searchParams.get("email"));
  if (!email) return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  try { return NextResponse.json({ suppressed: await isSuppressed(email) }); }
  catch { return NextResponse.json({ error: "Suppression check unavailable; do not send" }, { status: 502 }); }
}
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const b = raw as Record<string, unknown>;
  const email = normalizeEmail(b.email);
  const reason = typeof b.reason === "string" ? b.reason.trim() : "";
  if (!email || !reason) return NextResponse.json({ error: "email and reason required" }, { status: 400 });
  try { return NextResponse.json({ added: await addSuppression(email, reason) }); }
  catch { return NextResponse.json({ error: "Suppression save failed; migration/env may be pending" }, { status: 502 }); }
}
