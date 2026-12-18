// Signed per-company CAC annual-returns email links.
// Payload: { companyName, rcNumber, registrationYear, registrationDate,
//            email, intent, exp }
// intent: "interested" (2024 cohort first) or "january_reminder" (2025).
// Secret INTEREST_LINK_SECRET identical in Vercel + link generator.
import { createHmac, timingSafeEqual } from "crypto";

export type InterestIntent = "interested" | "january_reminder";

export interface InterestPayload {
  companyName: string;
  rcNumber: string;
  registrationYear: number;
  registrationDate: string | null;
  email: string;
  intent: InterestIntent;
  exp: number;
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
    const intent: InterestIntent =
      payload?.intent === "january_reminder" ? "january_reminder" : "interested";
    const registrationDate =
      typeof payload?.registrationDate === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(payload.registrationDate)
        ? payload.registrationDate
        : null;
    if (
      typeof payload?.companyName !== "string" || !payload.companyName.trim() ||
      typeof payload?.rcNumber !== "string" || !payload.rcNumber.trim() ||
      !Number.isInteger(payload?.registrationYear) ||
      typeof payload?.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
      typeof payload?.exp !== "number" || payload.exp < Math.floor(Date.now() / 1000)
    ) return null;
    // Cohort guard: January reminder is for 2025 only; anything else is
    // treated as interested so a mislabelled link cannot create a reminder
    // for the wrong cohort.
    return {
      companyName: payload.companyName.trim().slice(0, 160),
      rcNumber: payload.rcNumber.trim().slice(0, 40),
      registrationYear: payload.registrationYear,
      registrationDate,
      email: payload.email.trim().toLowerCase().slice(0, 160),
      intent: payload.registrationYear === 2025 ? intent : "interested",
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}
