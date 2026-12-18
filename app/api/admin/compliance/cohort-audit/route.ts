import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { auditCohort, type CohortRow } from "@/lib/compliance/cohort-audit";

// Phase 5: audit supplied cohort rows (max 500). Nothing is stored or sent.
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const rows = (raw as Record<string, unknown>).rows;
  if (!Array.isArray(rows) || rows.length > 500)
    return NextResponse.json({ error: "rows must be an array of at most 500" }, { status: 400 });
  const suppressedRaw = (raw as Record<string, unknown>).suppressed_emails;
  const suppressed = new Set<string>(
    Array.isArray(suppressedRaw)
      ? suppressedRaw.filter((x): x is string => typeof x === "string")
          .map((x) => x.trim().toLowerCase()).slice(0, 5000)
      : []);
  return NextResponse.json(auditCohort(rows as CohortRow[], suppressed));
}
