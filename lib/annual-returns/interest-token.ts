// Opaque encrypted per-company CAC annual-returns email links.
// Payload: { companyName, rcNumber, registrationYear, registrationDate,
//            email, intent, exp }
// intent: "interested" (2024 cohort first) or "january_reminder" (2025).
// Secrets: INTEREST_LINK_SECRET_V2 signs new links; the original
// INTEREST_LINK_SECRET is still accepted so earlier links keep working.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";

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

function secrets(): string[] {
  const values = [
    process.env.INTEREST_LINK_SECRET_V2?.trim(),
    process.env.INTEREST_LINK_SECRET?.trim(),
  ];
  return [...new Set(values.filter((v): v is string => Boolean(v && v.length >= 24)))];
}

function secret(): string | null {
  return secrets()[0] ?? null;
}

export function interestLinksConfigured(): boolean {
  return secret() !== null;
}

// Opaque token: AES-256-GCM encrypted payload. No company/RC/email is
// readable from the URL (Hydrogen Task 0 critical finding).
function aesKey(key: string): Buffer {
  return createHash("sha256").update(key).digest();
}
export function encryptInterestPayload(payload: InterestPayload, key: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", aesKey(key), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(payload), "utf8"), cipher.final()]);
  return [iv, body, cipher.getAuthTag()].map((b) => b.toString("base64url")).join(".");
}

export function verifyInterestToken(token: unknown): InterestPayload | null {
  if (typeof token !== "string" || token.length > 2048) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  for (const key of secrets()) {
    try {
      const decipher = createDecipheriv("aes-256-gcm", aesKey(key), Buffer.from(parts[0], "base64url"));
      decipher.setAuthTag(Buffer.from(parts[2], "base64url"));
      const payload = JSON.parse(Buffer.concat([
        decipher.update(Buffer.from(parts[1], "base64url")), decipher.final(),
      ]).toString("utf8"));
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
      continue;
    }
  }
  return null;
}
