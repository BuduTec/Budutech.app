import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { sendLeadAlerts } from "@/lib/annual-returns/lead-alerts";
import { verifyInterestToken } from "@/lib/annual-returns/interest-token";

export const runtime = "nodejs";
export const maxDuration = 30;

// Best-effort in-memory rate limit (per instance), same as request-check.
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

  const phone = clean(body.phone, 40);
  const callMe = body.callMe === true;
  if (phone && phone.replace(/\D/g, "").length < 10)
    return NextResponse.json({ error: "Please enter a valid phone number, or leave it blank." }, { status: 400 });
  if (callMe && !phone)
    return NextResponse.json({ error: "You asked us to call you — please enter a phone number." }, { status: 400 });

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey)
    return NextResponse.json(
      { error: "Online confirmation is not configured yet. Please contact compliance@budutech.app or WhatsApp +234 902 759 1229." },
      { status: 503 }
    );
  const base = supabaseUrl.replace(/\/$/, "");
  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    "Content-Type": "application/json",
  };

  // Dedupe: re-clicking the email button must not create a second lead or
  // re-send alerts for the same company from this campaign.
  try {
    const q = new URLSearchParams({
      select: "reference_code",
      rc_number: `eq.${payload.rcNumber}`,
      lead_source: "eq.cac_email_interested",
      limit: "1",
    });
    const existing = await fetch(`${base}/rest/v1/compliance_leads?${q}`, {
      headers,
      signal: AbortSignal.timeout(8_000),
    });
    if (existing.ok) {
      const rows = await existing.json().catch(() => []);
      if (Array.isArray(rows) && rows[0]?.reference_code)
        return NextResponse.json({ ok: true, alreadyRecorded: true, reference: rows[0].reference_code });
    }
  } catch {
    // Dedupe check is best-effort; insert below still protects the lead.
  }

  const reference = `AR-${randomUUID().slice(0, 8).toUpperCase()}`;
  const lead = {
    reference_code: reference,
    company_name: payload.companyName,
    rc_number: payload.rcNumber,
    incorporation_year: payload.registrationYear,
    company_type: "unsure",
    previous_returns_status: "unsure",
    help_with: "annual_returns",
    preferred_contact_channel: callMe && phone ? "whatsapp" : "email",
    contact_name: null,
    email: payload.email,
    phone: phone || null,
    lead_source: "cac_email_interested",
    campaign_name: "cac_annual_returns_email",
    lead_status: "new",
    service_consent: true,
    marketing_consent: false,
    consent_text_version: "annual-returns-interested-v1-2026-12-18",
    utm: { utm_source: "sender", utm_medium: "email", utm_campaign: "cac_annual_returns", call_me: callMe },
    created_at: new Date().toISOString(),
  };

  try {
    const res = await fetch(`${base}/rest/v1/compliance_leads`, {
      method: "POST",
      headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) throw new Error(`store ${res.status}`);
  } catch {
    return NextResponse.json(
      { error: "This could not be processed right now. Please contact compliance@budutech.app." },
      { status: 502 }
    );
  }

  // Internal alert to compliance@budutech.app + client confirmation email.
  // Never throws; a saved lead is not lost because email failed.
  await sendLeadAlerts({
    reference,
    companyName: payload.companyName,
    rcNumber: payload.rcNumber,
    incorporationYear: payload.registrationYear,
    companyType: lead.company_type,
    previousReturnsStatus: lead.previous_returns_status,
    helpWith: lead.help_with,
    contactMethod: "email",
    contactDetail: payload.email,
    contactName: null,
    marketingConsent: false,
    phone: phone || null,
    callMe,
    sourceLabel: "CAC email — I'm interested button",
    utm: lead.utm,
  });

  // Optional automation hook (e.g. Hub/CRM sync). Fire-and-forget with cap.
  const webhook = process.env.INTEREST_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "cac_interested", ...lead }),
        signal: AbortSignal.timeout(5_000),
      });
    } catch {
      console.error(`[interested] webhook failed for ${reference}`);
    }
  }

  return NextResponse.json({ ok: true, reference });
}
