import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "budutech_admin";
const TTL_MS = 8 * 60 * 60 * 1000;

function secret() {
  const session = process.env.ADMIN_SESSION_SECRET || "";
  if (session.length >= 16) return session;
  const password = process.env.ADMIN_PASSWORD || "";
  return password.length >= 12 ? password : "";
}
function sign(payload: string) { return createHmac("sha256", secret()).update(payload).digest("base64url"); }
function safeEq(a: string, b: string) {
  // Compare fixed-length digests so length/content do not leak via timing.
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}
export function checkAdminPassword(pw: string) {
  const expected = process.env.ADMIN_PASSWORD || "";
  return expected.length >= 12 && pw.length <= 256 && safeEq(pw, expected);
}
export function makeAdminToken() {
  const now = Date.now();
  const payload = Buffer.from(JSON.stringify({ iat: now, exp: now + TTL_MS })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}
export async function isAdmin() {
  if (!secret()) return false;
  const token = (await cookies()).get(ADMIN_COOKIE)?.value || "";
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig || !safeEq(sig, sign(payload))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    const now = Date.now();
    return typeof data.iat === "number" && typeof data.exp === "number"
      && data.iat <= now + 60_000 && data.exp > now && data.exp - data.iat <= TTL_MS;
  } catch { return false; }
}
