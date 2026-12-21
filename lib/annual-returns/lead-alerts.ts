// Annual Returns lead alerts (server-only): internal alert to Compliance
// Desk + thank-you/confirmation email to the client (email contact only).
// Provider: Sender transactional API. Never throws; a saved lead is never
// lost because email failed. Env: SENDER_API_TOKEN,
// COMPLIANCE_ALERT_DIRECT_EMAIL, COMPLIANCE_ALERT_COPY_EMAIL,
// COMPLIANCE_FROM_EMAIL, COMPLIANCE_ALERT_FROM_EMAIL, COMPLIANCE_FROM_NAME.
//
// Internal alert routing (18 Dec 2026 decision, Emmanuel approved):
// primary alert goes DIRECT to budutech1@gmail.com, with a separate copy
// to compliance@budutech.app. Sender transactional API documents no CC
// field, so the copy is a second send with its own idempotency key.
// Reason: compliance@budutech.app forwards through Cloudflare to
// budutech1@gmail.com, and that forwarding did not deliver the
// 18 Dec 2026 TEST 5 alert (Sender accepted it, Cloudflare activity had
// no forwarding row, Gmail was rate-limiting forwarded mail). Direct
// delivery removes the forwarding hop for the primary alert. The copy
// keeps the compliance address on record. Internal result and log
// "internal=" reflect the direct send; "copy=" reflects the copy send.
// Legacy COMPLIANCE_ALERT_EMAIL, if still set in Vercel, is used as the
// copy address only, so an old env value cannot reroute the primary
// alert back through forwarding. Alert From defaults to
// info@budutech.app and is never the same address as the recipient.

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
const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

function env(name: string, fallback: string): string {
  const value = process.env[name]?.trim();
  return value ? value : fallback;
}

// Env values are sometimes pasted as "Name <email@example.com>" or with
// surrounding quotes. Sender rejects those forms with a 400, so extract
// the bare address and fall back when the value is not a valid email.
function normalizeEmail(value: string, fallback: string): string {
  const angled = value.match(/<([^<>]+)>/);
  const candidate = (angled ? angled[1] : value).trim().replace(/^["']|["']$/g, "").trim();
  const local = candidate.split("@")[0] || "";
  const valid = EMAIL_RE.test(candidate)
    && !local.startsWith(".") && !local.endsWith(".") && !candidate.includes("..");
  return valid ? candidate : fallback;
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

// Log Sender's own error message so a 400 is diagnosable from runtime
// logs. Emails, phone-like numbers, quoted strings, HTML tags and long
// tokens are stripped before logging. A free-text name echoed by Sender
// could still appear, so the log line is kept short and is not treated
// as personal-data free.
async function senderErrorDetail(res: Response): Promise<string> {
  try {
    const body = await res.text();
    let message = body;
    try {
      const parsed = JSON.parse(body) as Record<string, unknown>;
      const parts: string[] = [];
      if (typeof parsed.message === "string") parts.push(parsed.message);
      if (parsed.errors && typeof parsed.errors === "object") {
        const flatten = (value: unknown): string => {
          if (Array.isArray(value)) return value.map(flatten).join(", ");
          if (value && typeof value === "object")
            return Object.entries(value as Record<string, unknown>)
              .map(([k, v]) => `${k}: ${flatten(v)}`).join(", ");
          return String(value);
        };
        for (const [field, value] of Object.entries(parsed.errors as Record<string, unknown>)) {
          parts.push(`${field}: ${flatten(value)}`);
        }
      }
      if (parts.length) message = parts.join(" | ");
    } catch {
      // Non-JSON body: use it as-is, sanitised below.
    }
    return oneLine(message)
      .replace(/<[^>]*>/g, " ")
      .replace(/"[^"]*"|'[^']*'/g, "[quoted]")
      .replace(/[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+/g, "[email]")
      .replace(/[A-Za-z0-9_-]{32,}/g, "[token]")
      .replace(/\+?\d[\d\s()/-]{6,}\d/g, "[number]")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 300);
  } catch {
    return "no response body";
  }
}

async function sendEmail(args: {
  token: string; fromEmail: string; fromName: string; toEmail: string;
  toName?: string; subject: string; text: string; html: string;
  idempotencyKey: string;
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
        html: args.html,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error(
        `[lead-alerts] Sender responded ${res.status}: ${await senderErrorDetail(res)}`,
      );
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

function internalRows(lead: LeadAlertInput): Array<[string, string]> {
  return [
    ["Reference", oneLine(lead.reference)],
    ["Company", oneLine(lead.companyName)],
    ["RC number", oneLine(lead.rcNumber)],
    ["Registered", lead.registrationDate ? oneLine(lead.registrationDate) : String(lead.incorporationYear)],
    ["Company type", oneLine(lead.companyType)],
    ["Filed before", oneLine(lead.previousReturnsStatus)],
    ["Help with", oneLine(lead.helpWith)],
    ["Preferred contact", `${lead.contactMethod}, ${oneLine(lead.contactDetail)}`],
    ["WhatsApp", `${lead.phone ? oneLine(lead.phone) : "Not given"}${lead.callMe ? ". PLEASE CALL" : ""}`],
    ["Notes", lead.notes ? oneLine(lead.notes).slice(0, 1000) : "None"],
    ["Contact name", lead.contactName ? oneLine(lead.contactName) : "Not given"],
    ["Marketing consent", lead.marketingConsent ? "yes" : "no"],
    ["Source", utmSummary(lead.utm)],
  ];
}

function internalText(lead: LeadAlertInput): string {
  const reminder = lead.intent === "january_reminder";
  return [
    reminder
      ? "A 2025 company asked for a January annual-returns reminder on budutech.app."
      : "A new annual-returns request was submitted on budutech.app.",
    ...(lead.sourceLabel ? [`Source detail: ${oneLine(lead.sourceLabel)}`] : []),
    "",
    ...internalRows(lead).map(([label, value]) => `${label}: ${value}`),
    "",
    reminder
      ? "Next step: January reminder is recorded as pending. Move this company to the January list, then review it individually before any status claim, quotation, or filing."
      : "Next step: move this company to Interested in the CAC Hub, then review it individually before any status claim, quotation, or filing.",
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

// Branded HTML shell shared by both emails. Table layout with inline
// styles only, so it renders in Gmail and other mail clients. All
// lead-supplied values are escaped before they reach the markup.
function emailShell(args: { heading: string; bodyHtml: string }): string {
  return [
    `<div style="margin:0;padding:24px 12px;background-color:#eef2f7;font-family:Arial,Helvetica,sans-serif;">`,
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #dbe3ee;">`,
    `<tr><td style="background-color:#0b1f3a;padding:22px 28px;">`,
    `<img src="https://www.budutech.app/brand/budutech-logo-lockup-white-480.png" width="240" alt="BuduTech Services LTD, RC 9626592" style="display:block;width:240px;max-width:100%;height:auto;border:0;">`,
    `</td></tr>`,
    `<tr><td style="height:4px;background-color:#16a34a;font-size:0;line-height:0;">&nbsp;</td></tr>`,
    `<tr><td style="padding:28px;">`,
    `<h1 style="margin:0 0 16px 0;color:#0b1f3a;font-size:22px;line-height:1.3;">${escapeHtml(args.heading)}</h1>`,
    args.bodyHtml,
    `</td></tr>`,
    `<tr><td style="background-color:#0b1f3a;padding:18px 28px;color:#c7d5e8;font-size:12px;line-height:1.6;">`,
    `BuduTech Services Limited, RC 9626592<br>Port Harcourt, Rivers State, Nigeria<br>`,
    `<a href="mailto:compliance@budutech.app" style="color:#7dd3a8;text-decoration:none;">compliance@budutech.app</a>`,
    `</td></tr>`,
    `</table>`,
    `</div>`,
  ].join("");
}

function paragraph(text: string): string {
  return `<p style="margin:0 0 14px 0;color:#334155;font-size:15px;line-height:1.65;overflow-wrap:anywhere;">${escapeHtml(text)}</p>`;
}

function clientHtml(lead: LeadAlertInput): string {
  const reminder = lead.intent === "january_reminder";
  const company = oneLine(lead.companyName);
  const reference = oneLine(lead.reference);
  const body = [
    paragraph("Hello,"),
    paragraph(`Thank you for contacting BuduTech Services Limited about ${company}.`),
    paragraph(
      reminder
        ? "We have recorded your request for a January reminder about your annual returns."
        : "We have received your interest in annual-returns help.",
    ),
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 18px 0;background-color:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;">`,
    `<tr><td style="padding:14px 18px;color:#14532d;font-size:14px;line-height:1.6;">`,
    `Your reference<br><span style="font-size:19px;font-weight:bold;letter-spacing:0.5px;">${escapeHtml(reference)}</span>`,
    `</td></tr></table>`,
    paragraph(
      reminder
        ? "We will remind you by email only on 4 January 2027 at 9:00am. We will not send the January reminder on WhatsApp."
        : "Our Compliance Desk will review your company individually and contact you on WhatsApp.",
    ),
    paragraph("If you need us sooner, reply to this email or WhatsApp +234 902 759 1229."),
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 18px 0;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">`,
    `<tr><td style="padding:14px 18px;color:#334155;font-size:14px;line-height:1.65;">`,
    `<strong style="color:#0b1f3a;">BuduTech service fee: ₦7,000 per filing year.</strong><br>`,
    `Official CAC charges are separate and confirmed with you before any filing.`,
    `</td></tr></table>`,
    `<p style="margin:0;color:#64748b;font-size:12.5px;line-height:1.65;">This message does not confirm your company's CAC filing status or any deadline. BuduTech Services Limited is an independent private provider. We are not the Corporate Affairs Commission (CAC) and we do not represent CAC.</p>`,
  ].join("");
  return emailShell({
    heading: reminder ? "Your January reminder is set" : "We received your interest",
    bodyHtml: body,
  });
}

function internalHtml(lead: LeadAlertInput): string {
  const reminder = lead.intent === "january_reminder";
  const rows = internalRows(lead)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>` +
        `<td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;line-height:1.5;overflow-wrap:anywhere;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const body = [
    paragraph(
      reminder
        ? "A 2025 company asked for a January annual-returns reminder on budutech.app."
        : "A new annual-returns request was submitted on budutech.app.",
    ),
    ...(lead.sourceLabel ? [paragraph(`Source detail: ${oneLine(lead.sourceLabel)}`)] : []),
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 18px 0;border:1px solid #e2e8f0;border-radius:10px;">${rows}</table>`,
    paragraph(
      reminder
        ? "Next step: January reminder is recorded as pending. Move this company to the January list, then review it individually before any status claim, quotation, or filing."
        : "Next step: move this company to Interested in the CAC Hub, then review it individually before any status claim, quotation, or filing.",
    ),
    paragraph(
      "BuduTech service fee is ₦7,000 per filing year. Official CAC charges are separate and must be verified per company.",
    ),
  ].join("");
  return emailShell({
    heading: reminder ? "January reminder request" : "New Annual Returns lead",
    bodyHtml: body,
  });
}

// Pick a From address that is not the To address. Sender returned 400
// for the internal self-send on 18 Dec 2026 (leading explanation, not
// proven), so no send here is ever From and To the same address, even
// when env values point at info@budutech.app or the client address is
// the compliance address itself.
function distinctFrom(preferred: string, toEmail: string): string {
  const candidates = [preferred, "info@budutech.app", "compliance@budutech.app"];
  return candidates.find((c) => c.toLowerCase() !== toEmail.trim().toLowerCase())
    || "info@budutech.app";
}

export async function sendLeadAlerts(lead: LeadAlertInput): Promise<LeadAlertResult> {
  const clientApplicable = lead.contactMethod === "email";
  const token = process.env.SENDER_API_TOKEN?.trim();
  if (!token) {
    console.error(`[lead-alerts] SENDER_API_TOKEN not configured; lead ${lead.reference} saved without email alerts`);
    return { internal: "not_configured", client: clientApplicable ? "not_configured" : "not_applicable" };
  }
  const fromEmail = normalizeEmail(
    env("COMPLIANCE_FROM_EMAIL", "compliance@budutech.app"),
    "compliance@budutech.app",
  );
  const fromName = env("COMPLIANCE_FROM_NAME", "BuduTech Services Limited");
  const alertDirectEmail = normalizeEmail(
    env("COMPLIANCE_ALERT_DIRECT_EMAIL", "budutech1@gmail.com"),
    "budutech1@gmail.com",
  );
  const alertCopyEmail = normalizeEmail(
    env(
      "COMPLIANCE_ALERT_COPY_EMAIL",
      env("COMPLIANCE_ALERT_EMAIL", "compliance@budutech.app"),
    ),
    "compliance@budutech.app",
  );
  const alertFromPreferred = normalizeEmail(
    env("COMPLIANCE_ALERT_FROM_EMAIL", "info@budutech.app"),
    "info@budutech.app",
  );
  const reminder = lead.intent === "january_reminder";

  const internalSubject = reminder
    ? `January reminder request: ${oneLine(lead.reference)}`
    : `New Annual Returns lead: ${oneLine(lead.reference)}`;
  const internalBodyText = internalText(lead);
  const internalBodyHtml = internalHtml(lead);
  const jobs: Array<Promise<boolean>> = [
    sendEmail({
      token,
      fromEmail: distinctFrom(alertFromPreferred, alertDirectEmail),
      fromName, toEmail: alertDirectEmail,
      subject: internalSubject,
      text: internalBodyText,
      html: internalBodyHtml,
      idempotencyKey: `annual-returns-internal-direct-${lead.reference}`,
    }),
    sendEmail({
      token,
      fromEmail: distinctFrom(alertFromPreferred, alertCopyEmail),
      fromName, toEmail: alertCopyEmail,
      subject: internalSubject,
      text: internalBodyText,
      html: internalBodyHtml,
      idempotencyKey: `annual-returns-internal-copy-${lead.reference}`,
    }),
  ];
  if (clientApplicable) {
    jobs.push(sendEmail({
      token, fromEmail: distinctFrom(fromEmail, lead.contactDetail), fromName,
      toEmail: lead.contactDetail,
      toName: lead.contactName || undefined,
      subject: reminder
        ? `Thank you. Your January reminder is set. Reference ${oneLine(lead.reference)}`
        : `Thank you. We received your interest. Reference ${oneLine(lead.reference)}`,
      text: clientText(lead),
      html: clientHtml(lead),
      idempotencyKey: `annual-returns-client-${lead.reference}`,
    }));
  }
  const settled = await Promise.allSettled(jobs);
  const outcome = (i: number): "sent" | "failed" =>
    settled[i]?.status === "fulfilled" && settled[i].value ? "sent" : "failed";
  const result: LeadAlertResult = {
    internal: outcome(0),
    client: clientApplicable ? outcome(2) : "not_applicable",
  };
  console.info(
    `[lead-alerts] lead ${lead.reference}: internal=${result.internal} copy=${outcome(1)} client=${result.client}`,
  );
  return result;
}
