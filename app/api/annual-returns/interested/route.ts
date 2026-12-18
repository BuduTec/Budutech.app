import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { sendLeadAlerts } from "@/lib/annual-returns/lead-alerts";
import { verifyInterestToken } from "@/lib/annual-returns/interest-token";
import { normalizePhoneE164 } from "@/lib/annual-returns/phone";

export const runtime = "nodejs";
export const maxDuration = 30;

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

const clean = (v: unknown, max = 200) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// January reminder for the 2025 cohort: first Monday of January 2027,
// 09:00 Africa/Lagos (UTC+1). Recorded pending; ops sends it, no auto-send
// is claimed here.
const JANUARY_REMINDER_AT = "2027-01-04T08:00:00.000Z";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip))
    return NextResponse.json({ error: "Too many requests. Please wait a minute and try again." }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const payload = verifyInterestToken(body.token);
  if (!payload)
    return NextResponse.json({ error: "This link is not valid or has expired. Please contact compliance@budutech.app." }, { status: 400 });
  if (body.serviceConsent !== true)
    return NextResponse.json({ error: "Please tick the consent box so we can contact you." }, { status: 400 });

  // WhatsApp number is compulsory (ChatGPT original idea, Emmanuel 18 Dec).
  const phone = normalizePhoneE164(clean(body.phone, 40));
  if (!phone)
    return NextResponse.json(
      { error: "Please enter a valid WhatsApp number — it is required so we can reach you." },
      { status: 400 },
    );
  const notes = clean(body.notes, 1000);
  const reminder = payload.intent === "january_reminder";
  const leadSource = reminder ? "cac_email_january_reminder" : "cac_email_interested";

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey)
    return NextResponse.json(
      { error: "Online confirmation is not configured yet. Please contact compliance@budutech.app or WhatsApp +234 902 759 1229." },
      { status: 503 },
    );
  const base = supabaseUrl.replace(/\/$/, "");
  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    "Content-Type": "application/json",
  };

  try {
    const q = new URLSearchParams({
      select: "reference_code",
      rc_number: `eq.${payload.rcNumber}`,
      lead_source: `eq.${leadSource}`,
      limit: "1",
    });
    const existing = await fetch(`${base}/rest/v1/compliance_leads?${q}`, {
      headers, signal: AbortSignal.timeout(8_000),
    });
    if (existing.ok) {
      const rows = await existing.json().catch(() => []);
      if (Array.isArray(rows) && rows[0]?.reference_code)
        return NextResponse.json({ ok: true, alreadyRecorded: true, reference: rows[0].reference_code });
    }
  } catch { /* best-effort dedupe */ }

  const reference = `AR-${randomUUID().slice(0, 8).toUpperCase()}`;
  const lead = {
    reference_code: reference,
    company_name: payload.companyName,
    rc_number: payload.rcNumber,
    incorporation_year: payload.registrationYear,
    incorporation_date: payload.registrationDate,
    company_type: "unsure",
    previous_returns_status: "unsure",
    help_with: "annual_returns",
    preferred_contact_channel: reminder ? "email" : "whatsapp",
    contact_name: null,
    email: payload.email,
    phone,
    lead_source: leadSource,
    campaign_name: "cac_annual_returns_email",
    campaign_segment: reminder ? "2025_january_reminder" : `${payload.registrationYear}_interested`,
    lead_status: "new",
    service_consent: true,
    marketing_consent: false,
    consent_text_version: "annual-returns-interested-v3-2026-12-18",
    utm: {
      utm_source: "sender", utm_medium: "email", utm_campaign: "cac_annual_returns",
      intent: payload.intent, notes: notes || null, whatsapp_permission: body.whatsappPermission === true, reminder_channel: reminder ? "email_only" : null,
      ...(reminder ? { reminder_scheduled_for: JANUARY_REMINDER_AT } : {}),
    },
    created_at: new Date().toISOString(),
  };

  let leadId: string | null = null;
  try {
    const res = await fetch(`${base}/rest/v1/compliance_leads`, {
      method: "POST",
      headers: { ...headers, Prefer: "return=representation" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) throw new Error(`store ${res.status}`);
    const rows = await res.json().catch(() => []);
    if (Array.isArray(rows) && typeof rows[0]?.id === "string") leadId = rows[0].id;
  } catch {
    return NextResponse.json(
      { error: "This could not be processed right now. Please contact compliance@budutech.app." },
      { status: 502 },
    );
  }

  // Consent + January reminder records (best-effort; lead already saved).
  // consent_type values here must stay in sync with the consent_records
  // check constraint (migration 20261218000005 widens it for
  // 'whatsapp_contact' and 'reminder_email_only'). A rejected batch insert
  // would otherwise silently lose even the service_request record, so
  // non-2xx responses are logged, not swallowed.
  if (leadId) {
    try {
      const consentRes = await fetch(`${base}/rest/v1/consent_records`, {
        method: "POST",
        headers: { ...headers, Prefer: "return=minimal" },
        body: JSON.stringify([
          {
            lead_id: leadId, consent_type: "service_request", is_granted: true,
            consent_text_version: lead.consent_text_version,
            source_page: "/annual-returns/interested",
          },
          ...(body.whatsappPermission === true
            ? [{
                lead_id: leadId, consent_type: "whatsapp_contact", is_granted: true,
                consent_text_version: lead.consent_text_version,
                source_page: "/annual-returns/interested",
              }]
            : []),
          ...(reminder
            ? [{
                lead_id: leadId, consent_type: "reminder_email_only", is_granted: true,
                consent_text_version: lead.consent_text_version,
                source_page: "/annual-returns/interested",
              }]
            : []),
        ]),
        signal: AbortSignal.timeout(8_000),
      });
      if (!consentRes.ok)
        console.error(
          `[interested] consent_records insert failed (${consentRes.status}) for ${reference}`,
        );
      if (reminder) {
        const reminderRes = await fetch(`${base}/rest/v1/compliance_reminders`, {
          method: "POST",
          headers: { ...headers, Prefer: "return=minimal" },
          body: JSON.stringify({
            lead_id: leadId,
            reminder_type: "january_annual_returns",
            scheduled_for: JANUARY_REMINDER_AT,
            reminder_status: "pending",
          }),
          signal: AbortSignal.timeout(8_000),
        });
        if (!reminderRes.ok)
          console.error(
            `[interested] compliance_reminders insert failed (${reminderRes.status}) for ${reference}`,
          );
      }
    } catch {
      console.error(`[interested] consent/reminder record failed for ${reference}`);
    }
  }

  await sendLeadAlerts({
    reference,
    companyName: payload.companyName,
    rcNumber: payload.rcNumber,
    incorporationYear: payload.registrationYear,
    registrationDate: payload.registrationDate,
    companyType: lead.company_type,
    previousReturnsStatus: lead.previous_returns_status,
    helpWith: lead.help_with,
    contactMethod: "email",
    contactDetail: payload.email,
    contactName: null,
    marketingConsent: false,
    phone,
    callMe: !reminder,
    notes: notes || null,
    intent: payload.intent,
    sourceLabel: reminder
      ? "CAC email — Remind me in January button (2025 cohort)"
      : "CAC email — I'm interested button",
    utm: lead.utm,
  });

  const webhook = process.env.INTEREST_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: reminder ? "cac_january_reminder" : "cac_interested", ...lead }),
        signal: AbortSignal.timeout(5_000),
      });
    } catch {
      console.error(`[interested] webhook failed for ${reference}`);
    }
  }

  return NextResponse.json({ ok: true, reference });
}
