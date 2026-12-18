import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "budutech_admin";
const TTL_MS = 8 * 60 * 60 * 1000;

function secret() { return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || ""; }
function sign(payload: string) { return createHmac("sha256", secret()).update(payload).digest("base64url"); }
function safeEq(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function checkAdminPassword(pw: string) {
  const expected = process.env.ADMIN_PASSWORD || "";
  return expected.length >= 12 && safeEq(pw, expected);
}
export function makeAdminToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + TTL_MS })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}
export async function isAdmin() {
  if (!secret()) return false;
  const token = (await cookies()).get(ADMIN_COOKIE)?.value || "";
  const [payload, sig] = token.split(".");
  if (!payload || !sig || !safeEq(sig, sign(payload))) return false;
  try { return JSON.parse(Buffer.from(payload, "base64url").toString()).exp > Date.now(); }
  catch { return false; }
}
