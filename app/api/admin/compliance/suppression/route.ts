import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { addSuppression, isSuppressed, normalizeEmail } from "@/lib/compliance/suppression";

const NO_STORE = { "Cache-Control": "private, no-store" };
const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: NO_STORE });

// Phase 3: check/add suppression. No delete route by design.
export async function GET(req: Request) {
  if (!(await isAdmin())) return json({ error: "Unauthorized" }, 401);
  const email = normalizeEmail(new URL(req.url).searchParams.get("email"));
  if (!email) return json({ error: "Invalid email" }, 400);
  try { return json({ suppressed: await isSuppressed(email) }); }
  catch { return json({ error: "Suppression check unavailable; do not send" }, 502); }
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return json({ error: "Unauthorized" }, 401);
  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return json({ error: "Invalid body" }, 400);
  const b = raw as Record<string, unknown>;
  const email = normalizeEmail(b.email);
  const reason = typeof b.reason === "string" ? b.reason.trim() : "";
  if (!email || !reason || reason.length > 200)
    return json({ error: "valid email and reason (max 200 chars) required" }, 400);
  try {
    const added = await addSuppression(email, reason);
    // added=false means it was already suppressed; either way it is now
    // suppressed, and the response says so plainly.
    return json({ added, suppressed: true }, added ? 201 : 200);
  } catch { return json({ error: "Suppression save failed; migration/env may be pending" }, 502); }
}
