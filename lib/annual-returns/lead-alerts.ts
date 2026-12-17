// Annual Returns lead alerts (server-only).
//
// Sends, after a lead is durably saved:
//   1. an internal alert to the Compliance Desk, and
//   2. a client confirmation, only when the lead chose email contact.
//
// Provider: Sender transactional API (https://api.sender.net/v2/message/send).
// budutech.app is already authenticated in Sender (SPF/DKIM/DMARC), so the
// From address must be on that domain. No key is stored in code: set
// SENDER_API_TOKEN in Vercel. Optional overrides:
//   COMPLIANCE_ALERT_EMAIL  (default compliance@budutech.app)
//   COMPLIANCE_FROM_EMAIL   (default compliance@budutech.app)
//   COMPLIANCE_FROM_NAME    (default "BuduTech Services Limited")
//
// Failure contract: this module never throws. A missing token or a failed
// send is logged server-side (reference + outcome only, no personal data)
// and reported in the return value. The caller must still return the lead
// reference: a saved lead is never lost because email failed.

export interface LeadAlertInput {
  reference: string;
  companyName: string;
  rcNumber: string;
  incorporationYear: number;
  companyType: string;
  previousReturnsStatus: string;
  helpWith: string;
  contactMethod: "email" | "whatsapp";
  contactDetail: string;
  contactName: string | null;
  marketingConsent: boolean;
  utm: Record<string, unknown>;
}

export interface LeadAlertResult {
  internal: "sent" | "failed" | "not_configured";
  client: "sent" | "failed" | "not_configured" | "not_applicable";
}

const SENDER_ENDPOINT = "https://api.sender.net/v2/message/send";
const SEND_TIMEOUT_MS = 8_000;

function env(name: string, fallback: string): string {
  const value = process.env[name]?.trim();
  return value ? value : fallback;
}

function utmSummary(utm: Record<string, unknown>): string {
  const parts = ["utm_source", "utm_medium", "utm_campaign"]
    .map((key) => (typeof utm[key] === "string" ? (utm[key] as string).trim() : ""))
    .filter(Boolean);
  return parts.length ? parts.join(" / ") : "Direct / not captured";
}

async function sendEmail(args: {
  token: string;
  fromEmail: string;
  fromName: string;
  toEmail: string;
  toName?: string;
  subject: string;
  text: string;
}): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
  try {
    const res = await fetch(SENDER_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${args.token}`,
      },
      body: JSON.stringify({
        from: { email: args.fromEmail, name: args.fromName },
        to: args.toName ? { email: args.toEmail, name: args.toName } : { email: args.toEmail },
        subject: args.subject,
        text: args.text,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error(`[lead-alerts] Sender responded ${res.status}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error(
      "[lead-alerts] send failed:",
      err instanceof Error ? err.name : "unknown error",
    );
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function internalText(lead: LeadAlertInput): string {
  return [
    "A new annual-returns check request was submitted on budutech.app.",
    "",
    `Reference: ${lead.reference}`,
    `Company: ${lead.companyName}`,
    `RC number: ${lead.rcNumber}`,
    `Year of incorporation: ${lead.incorporationYear}`,
    `Company type: ${lead.companyType}`,
    `Filed before: ${lead.previousReturnsStatus}`,
    `Help with: ${lead.helpWith}`,
    `Preferred contact: ${lead.contactMethod} — ${lead.contactDetail}`,
    `Contact name: ${lead.contactName || "Not given"}`,
    `Marketing consent: ${lead.marketingConsent ? "yes" : "no"}`,
    `Source: ${utmSummary(lead.utm)}`,
    "",
    "Next step: review the company individually before any status claim,",
    "quotation, or filing. BuduTech service fee is ₦7,000 per filing year;",
    "official CAC charges are separate and must be verified per company.",
  ].join("\n");
}

function clientText(lead: LeadAlertInput): string {
  return [
    "Hello,",
    "",
    "Thank you for contacting BuduTech Services Limited.",
    "",
    "We have received your request for a preliminary annual-returns check for",
    `${lead.companyName}. Your reference is ${lead.reference}.`,
    "",
    "We will review the details you provided and contact you on the channel",
    "you chose. This preliminary check does not confirm your company's CAC",
    "filing status or any deadline. That requires individual verification.",
    "",
    "BuduTech Services Limited is an independent private provider. We are",
    "not the Corporate Affairs Commission (CAC) and we do not represent CAC.",
    "",
    "If anything you submitted needs correction, reply to this email or",
    "contact our Compliance Desk at compliance@budutech.app.",
    "",
    "BuduTech Services Limited",
    "Port Harcourt, Rivers State, Nigeria",
  ].join("\n");
}

export async function sendLeadAlerts(lead: LeadAlertInput): Promise<LeadAlertResult> {
  const clientApplicable = lead.contactMethod === "email";
  const token = process.env.SENDER_API_TOKEN?.trim();

  if (!token) {
    console.error(
      `[lead-alerts] SENDER_API_TOKEN not configured; lead ${lead.reference} saved without email alerts`,
    );
    return {
      internal: "not_configured",
      client: clientApplicable ? "not_configured" : "not_applicable",
    };
  }

  const fromEmail = env("COMPLIANCE_FROM_EMAIL", "compliance@budutech.app");
  const fromName = env("COMPLIANCE_FROM_NAME", "BuduTech Services Limited");
  const alertEmail = env("COMPLIANCE_ALERT_EMAIL", "compliance@budutech.app");

  const jobs: Array<Promise<boolean>> = [
    sendEmail({
      token,
      fromEmail,
      fromName,
      toEmail: alertEmail,
      subject: `New Annual Returns lead — ${lead.reference}`,
      text: internalText(lead),
    }),
  ];
  if (clientApplicable) {
    jobs.push(
      sendEmail({
        token,
        fromEmail,
        fromName,
        toEmail: lead.contactDetail,
        toName: lead.contactName || undefined,
        subject: `We received your annual-returns check request — ${lead.reference}`,
        text: clientText(lead),
      }),
    );
  }

  const settled = await Promise.allSettled(jobs);
  const outcome = (index: number): "sent" | "failed" =>
    settled[index]?.status === "fulfilled" && settled[index].value ? "sent" : "failed";

  const result: LeadAlertResult = {
    internal: outcome(0),
    client: clientApplicable ? outcome(1) : "not_applicable",
  };
  console.info(
    `[lead-alerts] lead ${lead.reference}: internal=${result.internal} client=${result.client}`,
  );
  return result;
}
