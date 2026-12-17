import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { sendLeadAlerts } from "@/lib/annual-returns/lead-alerts";

export const runtime = "nodejs";
// Store insert + awaited email alerts (8s cap each, parallel) must finish
// inside the function budget, or Vercel can kill it after save / before reply.
export const maxDuration = 30;

// Best-effort in-memory rate limit (per instance). Durable limiting should be
// added at the edge/WAF before high-volume campaigns.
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
  if (clean(body.website)) return NextResponse.json({ ok: true }); // honeypot

  const companyName = clean(body.companyName, 160);
  const rcNumber = clean(body.rcNumber, 40);
  const yearRaw = clean(body.incorporationYear, 4);
  const incorporationYear = Number(yearRaw);
  const contactMethod = body.contactMethod === "email" ? "email" : "whatsapp";
  const contactDetail = clean(body.contactDetail, 160);
  const nowYear = new Date().getFullYear();

  if (!companyName) return NextResponse.json({ error: "Please enter your company name." }, { status: 400 });
  if (!rcNumber) return NextResponse.json({ error: "Please enter your company's RC number." }, { status: 400 });
  if (!/^\d{4}$/.test(yearRaw) || incorporationYear < 1900 || incorporationYear > nowYear)
    return NextResponse.json({ error: "Please enter a valid year of incorporation." }, { status: 400 });
  if (!contactDetail) return NextResponse.json({ error: "Please choose how you would like us to contact you and enter the detail." }, { status: 400 });
  if (contactMethod === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactDetail))
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (contactMethod === "whatsapp" && contactDetail.replace(/\D/g, "").length < 10)
    return NextResponse.json({ error: "Please enter a valid WhatsApp number." }, { status: 400 });
  if (body.serviceConsent !== true)
    return NextResponse.json({ error: "Please review the required consent before submitting." }, { status: 400 });

  const reference = `AR-${randomUUID().slice(0, 8).toUpperCase()}`;
  const lead = {
    reference_code: reference,
    company_name: companyName,
    rc_number: rcNumber,
    incorporation_year: incorporationYear,
    company_type: clean(body.companyType, 40) || "unsure",
    previous_returns_status: clean(body.filedBefore, 20) || "unsure",
    help_with: clean(body.helpWith, 40) || "unsure",
    preferred_contact_channel: contactMethod,
    contact_name: clean(body.contactName, 120) || null,
    email: contactMethod === "email" ? contactDetail : null,
    phone: contactMethod === "whatsapp" ? contactDetail : null,
    lead_source: "annual_returns_website",
    campaign_name: "after_registration",
    lead_status: "new",
    service_consent: true,
    marketing_consent: body.marketingConsent === true,
    consent_text_version: "annual-returns-v1-2026-12-17",
    utm: typeof body.utm === "object" && body.utm ? body.utm : {},
    created_at: new Date().toISOString(),
  };

  // Preferred durable store: Supabase (server-side only, service role never
  // exposed to the browser). Falls back to a webhook (CRM/Sender automation).
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const webhook = process.env.COMPLIANCE_LEAD_WEBHOOK_URL;

  try {
    if (supabaseUrl && serviceKey) {
      const res = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/compliance_leads`, {
        method: "POST",
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8_000),
      });
      if (!res.ok) throw new Error(`store ${res.status}`);
    } else if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8_000),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    } else {
      // Honest failure: never pretend a lead was saved when no store is configured.
      return NextResponse.json(
        { error: "Online submission is not configured yet. Please contact our Compliance Desk at compliance@budutech.app or on WhatsApp." },
        { status: 503 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "This request could not be processed right now. You can contact our Compliance Desk at compliance@budutech.app." },
      { status: 502 }
    );
  }

  // Lead is durably saved. Notify the Compliance Desk, and confirm to the
  // client only if they chose email contact. sendLeadAlerts never throws:
  // an email failure is logged server-side and must not fail the form or
  // lose the saved lead.
  await sendLeadAlerts({
    reference,
    companyName,
    rcNumber,
    incorporationYear,
    companyType: lead.company_type,
    previousReturnsStatus: lead.previous_returns_status,
    helpWith: lead.help_with,
    contactMethod,
    contactDetail,
    contactName: lead.contact_name,
    marketingConsent: lead.marketing_consent,
    utm: lead.utm as Record<string, unknown>,
  });

  return NextResponse.json({ ok: true, reference });
}
