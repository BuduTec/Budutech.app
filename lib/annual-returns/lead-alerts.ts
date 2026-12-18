// Annual Returns lead alerts (server-only): internal alert to Compliance
// Desk + thank-you/confirmation email to the client (email contact only).
// Provider: Sender transactional API. Never throws; a saved lead is never
// lost because email failed. Env: SENDER_API_TOKEN, COMPLIANCE_ALERT_EMAIL,
// COMPLIANCE_FROM_EMAIL, COMPLIANCE_FROM_NAME.

export interface LeadAlertInput {
  reference: string;
  companyName: string;
  rcNumber: string;
  incorporationYear: number;
  registrationDate?: string | null;
  companyType: string;
  previousReturnsStatus: string;
  helpWith: string;
  contactMethod: "email" | "whatsapp";
  contactDetail: string;
  contactName: string | null;
  marketingConsent: boolean;
  phone?: string | null;
  callMe?: boolean;
  notes?: string | null;
  intent?: "interested" | "january_reminder";
  sourceLabel?: string;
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

function oneLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function utmSummary(utm: Record<string, unknown>): string {
  const parts = ["utm_source", "utm_medium", "utm_campaign"]
    .map((key) => (typeof utm[key] === "string" ? oneLine(utm[key] as string) : ""))
    .filter(Boolean);
  return parts.length ? parts.join(" / ") : "Direct / not captured";
}

async function sendEmail(args: {
  token: string; fromEmail: string; fromName: string; toEmail: string;
  toName?: string; subject: string; text: string; idempotencyKey: string;
}): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
  try {
    const toName = args.toName ? oneLine(args.toName) : "";
    const res = await fetch(SENDER_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${args.token}`,
        "Idempotency-Key": args.idempotencyKey,
      },
      body: JSON.stringify({
        from: { email: args.fromEmail, name: oneLine(args.fromName) },
        to: toName ? { email: args.toEmail, name: toName } : { email: args.toEmail },
        subject: args.subject,
        text: args.text,
        html: `<pre style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;white-space:pre-wrap">${escapeHtml(args.text)}</pre>`,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error(`[lead-alerts] Sender responded ${res.status}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[lead-alerts] send failed:", err instanceof Error ? err.name : "unknown error");
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function internalText(lead: LeadAlertInput): string {
  const reminder = lead.intent === "january_reminder";
  return [
    reminder
      ? "A 2025 company asked for a January annual-returns reminder on budutech.app."
      : "A new annual-returns request was submitted on budutech.app.",
    ...(lead.sourceLabel ? [`Source detail: ${oneLine(lead.sourceLabel)}`] : []),
    "",
    `Reference: ${oneLine(lead.reference)}`,
    `Company: ${oneLine(lead.companyName)}`,
    `RC number: ${oneLine(lead.rcNumber)}`,
    `Registered: ${lead.registrationDate ? oneLine(lead.registrationDate) : lead.incorporationYear}`,
    `Company type: ${oneLine(lead.companyType)}`,
    `Filed before: ${oneLine(lead.previousReturnsStatus)}`,
    `Help with: ${oneLine(lead.helpWith)}`,
    `Preferred contact: ${lead.contactMethod} — ${oneLine(lead.contactDetail)}`,
    `WhatsApp: ${lead.phone ? oneLine(lead.phone) : "Not given"}${lead.callMe ? " — PLEASE CALL" : ""}`,
    `Notes: ${lead.notes ? oneLine(lead.notes).slice(0, 1000) : "None"}`,
    `Contact name: ${lead.contactName ? oneLine(lead.contactName) : "Not given"}`,
    `Marketing consent: ${lead.marketingConsent ? "yes" : "no"}`,
    `Source: ${utmSummary(lead.utm)}`,
    "",
    reminder
      ? "Next step: January reminder is recorded as pending. Move this company"
      : "Next step: move this company to Interested in the CAC Hub, then review",
    "it individually before any status claim, quotation, or filing.",
    "BuduTech service fee is ₦7,000 per filing year;",
    "official CAC charges are separate and must be verified per company.",
  ].join("\n");
}

function clientText(lead: LeadAlertInput): string {
  const reminder = lead.intent === "january_reminder";
  return [
    "Hello,",
    "",
    `Thank you for contacting BuduTech Services Limited about ${oneLine(lead.companyName)}.`,
    "",
    reminder
      ? "We have recorded your request for a January reminder about your annual returns."
      : "We have received your interest in annual-returns help.",
    `Your reference is ${oneLine(lead.reference)}.`,
    "",
    reminder
      ? "We will remind you by email only on 4 January 2027 at 9:00am. We will not send the January reminder on WhatsApp. If you need help sooner, reply to this email or WhatsApp +234 902 759 1229."
      : "Our Compliance Desk will review your company individually and contact you on WhatsApp. If you need us sooner, reply to this email or WhatsApp +234 902 759 1229.",
    "",
    "BuduTech service fee is ₦7,000 per filing year. Official CAC charges",
    "are separate and confirmed with you before any filing. This message",
    "does not confirm your company's CAC filing status or any deadline.",
    "",
    "BuduTech Services Limited is an independent private provider. We are",
    "not the Corporate Affairs Commission (CAC) and we do not represent CAC.",
    "",
    "BuduTech Services Limited",
    "Port Harcourt, Rivers State, Nigeria",
    "compliance@budutech.app",
  ].join("\n");
}

export async function sendLeadAlerts(lead: LeadAlertInput): Promise<LeadAlertResult> {
  const clientApplicable = lead.contactMethod === "email";
  const token = process.env.SENDER_API_TOKEN?.trim();
  if (!token) {
    console.error(`[lead-alerts] SENDER_API_TOKEN not configured; lead ${lead.reference} saved without email alerts`);
    return { internal: "not_configured", client: clientApplicable ? "not_configured" : "not_applicable" };
  }
  const fromEmail = env("COMPLIANCE_FROM_EMAIL", "compliance@budutech.app");
  const fromName = env("COMPLIANCE_FROM_NAME", "BuduTech Services Limited");
  const alertEmail = env("COMPLIANCE_ALERT_EMAIL", "compliance@budutech.app");
  const reminder = lead.intent === "january_reminder";

  const jobs: Array<Promise<boolean>> = [
    sendEmail({
      token, fromEmail, fromName, toEmail: alertEmail,
      subject: reminder
        ? `January reminder request — ${oneLine(lead.reference)}`
        : `New Annual Returns lead — ${oneLine(lead.reference)}`,
      text: internalText(lead),
      idempotencyKey: `annual-returns-internal-${lead.reference}`,
    }),
  ];
  if (clientApplicable) {
    jobs.push(sendEmail({
      token, fromEmail, fromName, toEmail: lead.contactDetail,
      toName: lead.contactName || undefined,
      subject: reminder
        ? `Thank you — your January reminder is set — ${oneLine(lead.reference)}`
        : `Thank you — we received your interest — ${oneLine(lead.reference)}`,
      text: clientText(lead),
      idempotencyKey: `annual-returns-client-${lead.reference}`,
    }));
  }
  const settled = await Promise.allSettled(jobs);
  const outcome = (i: number): "sent" | "failed" =>
    settled[i]?.status === "fulfilled" && settled[i].value ? "sent" : "failed";
  const result: LeadAlertResult = {
    internal: outcome(0),
    client: clientApplicable ? outcome(1) : "not_applicable",
  };
  console.info(`[lead-alerts] lead ${lead.reference}: internal=${result.internal} client=${result.client}`);
  return result;
}
