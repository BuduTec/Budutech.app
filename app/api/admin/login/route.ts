import { NextResponse } from "next/server";
import { ADMIN_COOKIE, checkAdminPassword, makeAdminToken } from "@/lib/admin/auth";
const attempts = new Map<string, { n: number; until: number }>();
const WINDOW_MS = 15 * 60 * 1000;
function prune(now: number) {
  for (const [ip, a] of attempts) if (a.until <= now) attempts.delete(ip);
  // Bound memory: evict oldest entries if the map still grows too large.
  while (attempts.size > 1000) attempts.delete(attempts.keys().next().value as string);
}
export async function POST(req: Request) {
  const ip = req.headers.get("x-real-ip")?.trim()
    || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now(); prune(now);
  const a = attempts.get(ip);
  if (a && a.n >= 5) return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
  if (!a) attempts.set(ip, { n: 0, until: now + WINDOW_MS });
  const body = await req.json().catch(() => null);
  const password = body && typeof body === "object" ? (body as { password?: unknown }).password : undefined;
  if (typeof password !== "string" || !checkAdminPassword(password)) {
    const cur = attempts.get(ip); if (cur) cur.n += 1;
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }
  attempts.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, makeAdminToken(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 8 * 60 * 60 });
  return res;
}
