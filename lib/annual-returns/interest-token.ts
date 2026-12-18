// Signed per-company "I'm interested" links for CAC annual-returns email.
//
// Token format: base64url(JSON payload) + "." + base64url(HMAC-SHA256)
// Payload: { companyName, rcNumber, registrationYear, email, exp }
// The secret (INTEREST_LINK_SECRET) must be identical in Vercel and in the
// offline link generator (scripts/generate-interest-links.mjs). It is never
// sent to the browser; verification happens server-side only.
import { createHmac, timingSafeEqual } from "crypto";

export interface InterestPayload {
  companyName: string;
  rcNumber: string;
  registrationYear: number;
  email: string;
  exp: number; // unix seconds
}

function secret(): string | null {
  const value = process.env.INTEREST_LINK_SECRET?.trim();
  return value && value.length >= 24 ? value : null;
}

export function interestLinksConfigured(): boolean {
  return secret() !== null;
}

function sign(data: string, key: string): string {
  return createHmac("sha256", key).update(data).digest("base64url");
}

export function verifyInterestToken(token: unknown): InterestPayload | null {
  const key = secret();
  if (!key || typeof token !== "string" || token.length > 2048) return null;
  const [data, signature, extra] = token.split(".");
  if (!data || !signature || extra) return null;
  const expected = sign(data, key);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (
      typeof payload?.companyName !== "string" || !payload.companyName.trim() ||
      typeof payload?.rcNumber !== "string" || !payload.rcNumber.trim() ||
      !Number.isInteger(payload?.registrationYear) ||
      typeof payload?.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
      typeof payload?.exp !== "number" || payload.exp < Math.floor(Date.now() / 1000)
    ) return null;
    return {
      companyName: payload.companyName.trim().slice(0, 160),
      rcNumber: payload.rcNumber.trim().slice(0, 40),
      registrationYear: payload.registrationYear,
      email: payload.email.trim().toLowerCase().slice(0, 160),
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}
