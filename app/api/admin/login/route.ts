import { NextResponse } from "next/server";
import { ADMIN_COOKIE, checkAdminPassword, makeAdminToken } from "@/lib/admin/auth";
const attempts = new Map<string, { n: number; until: number }>();
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now(); const a = attempts.get(ip);
  if (a && a.until > now && a.n >= 5) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  if (!a || a.until <= now) attempts.set(ip, { n: 0, until: now + 15 * 60 * 1000 });
  const { password } = await req.json().catch(() => ({}));
  if (typeof password !== "string" || !checkAdminPassword(password)) {
    const cur = attempts.get(ip)!; cur.n += 1;
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }
  attempts.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, makeAdminToken(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 8 * 60 * 60 });
  return res;
}
