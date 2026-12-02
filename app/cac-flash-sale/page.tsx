"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";
import { track } from "@/lib/tracking";

// Offer window: 2–9 December 2026. Countdown runs to the end of 9 Dec 2026 (WAT).
const OFFER_END = new Date("2026-12-09T23:59:59+01:00");
const ACCOUNT_NUMBER = "3003985291";

type LeadForm = {
  fullName: string;
  email: string;
  whatsapp: string;
  companyName: string;
  activity: string;
};

function computeRemaining(target: Date) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
    expired: false,
  };
}

function useCountdown(target: Date) {
  const [remaining, setRemaining] = useState(() => computeRemaining(target));
  useEffect(() => {
    const id = setInterval(() => setRemaining(computeRemaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  return remaining;
}

function buildMessage(d: LeadForm) {
  return [
    "CAC FLASH SALE",
    "Hello BuduTech, I want to claim the CAC Flash Sale offer for a Private Limited Company registration.",
    "",
    `Full Name: ${d.fullName.trim()}`,
    `Email: ${d.email.trim()}`,
    `WhatsApp Number: ${d.whatsapp.trim()}`,
    `Proposed Company Name: ${d.companyName.trim()}`,
    `Business Activity: ${d.activity.trim() || "Not specified"}`,
    "",
    "Please confirm my slot and the next steps.",
  ].join("\n");
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-brand-ink outline-none transition placeholder:text-slate-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

const labelClass = "mb-1.5 block text-sm font-bold text-brand-ink";

const deliverables = [
  { icon: BadgeCheck, title: "Certificate of Incorporation", text: "Your official CAC certificate, proving your company is registered." },
  { icon: FileText, title: "Status Report", text: "Your company's official CAC status report." },
  { icon: Building2, title: "MEMART", text: "Memorandum and Articles of Association, prepared for your company." },
  { icon: ShieldCheck, title: "Stamp Duty", text: "Stamp duty handled as part of the registration." },
  { icon: CheckCircle2, title: "TIN", text: "Your Tax Identification Number, issued with the registration." },
];

const faqs = [
  {
    q: "What does the ₦42,500 cover?",
    a: "A Private Limited Company registration with ₦1,000,000 share capital, including your Certificate of Incorporation, Status Report, MEMART, Stamp Duty and TIN.",
  },
  {
    q: "Is ₦26,000 the total cost?",
    a: "No. ₦26,000 is the deposit that secures your slot. The balance of ₦16,500 is paid on completion. The total is ₦42,500.",
  },
  {
    q: "Does filling this form secure my slot?",
    a: "No. Filling the form only sends us your details. Your slot is secured only when your ₦26,000 deposit is confirmed. There are only 10 slots, so pay the deposit as soon as we confirm your details on WhatsApp.",
  },
  {
    q: "When does the offer end?",
    a: "9 December 2026, or when the 10 slots fill — whichever comes first.",
  },
  {
    q: "What do I need to provide?",
    a: "We will confirm the exact requirements with you on WhatsApp after you send your details.",
  },
  {
    q: "How do I pay?",
    a: "Pay the ₦26,000 deposit to Kuda Microfinance Bank, account 3003985291 (BuduTech Services Ltd), then share your payment confirmation with us on WhatsApp. The ₦16,500 balance is paid on completion.",
  },
];

export default function CACFlashSalePage() {
  const remaining = useCountdown(OFFER_END);
  const [form, setForm] = useState<LeadForm>({
    fullName: "",
    email: "",
    whatsapp: "",
    companyName: "",
    activity: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const set = (key: keyof LeadForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (remaining.expired) return;
    const msg = buildMessage(form);
    // Meta Pixel Lead event. The site-wide pixel (components/Analytics.tsx)
    // is already installed; track() guards window.fbq and fires
    // fbq("track", "Lead") only when it exists.
    track("Lead", {
      content_name: "CAC Flash Sale Lead",
      content_category: "Business Registration",
      value: 42500,
      currency: "NGN",
    });
    setMessage(msg);
    setSubmitted(true);
  };

  const openWhatsApp = () => {
    const url = whatsappUrl(message);
    // In-app browsers (Meta in-app browser, Muse app webview) silently block
    // new-window opens, so try a new window first and fall back to same-tab
    // navigation when it is blocked.
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) {
      window.location.href = url;
    }
  };

  const handleCopyMessage = async () => {
    const ok = await copyText(message);
    if (ok) {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    }
  };

  const handleCopyAccount = async () => {
    const ok = await copyText(ACCOUNT_NUMBER);
    if (ok) {
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2500);
    }
  };

  const handleFaqToggle = (e: React.SyntheticEvent<HTMLDetailsElement>, question: string) => {
    if (e.currentTarget.open) {
      track("FAQOpened", { question });
    }
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-brand-blue/20">
      {/* Topbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue font-black text-white shadow-sm">
              B
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-black text-brand-ink">BUDUTECH SERVICES LTD</div>
              <div className="text-xs font-semibold text-slate-500">RC 9626592</div>
            </div>
          </Link>
          <a
            href={whatsappUrl("Hello BuduTech, I have a question about the CAC Flash Sale offer.")}
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-90"
          >
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp Us
          </a>
        </div>
      </header>

      {/* Hero + form */}
      <main>
        <section className="relative overflow-hidden bg-white pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
              <div className="max-w-2xl">
                <span className="mb-4 inline-block rounded-full bg-brand-red/10 px-4 py-1.5 text-xs font-black tracking-widest text-brand-red">
                  CAC FLASH SALE • 10 SLOTS ONLY
                </span>
                <h1 className="text-4xl font-black leading-tight text-brand-ink sm:text-5xl lg:text-6xl">
                  Register your Limited Company at 50% off.
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-slate-600">
                  A Private Limited Company with ₦1,000,000 share capital — Certificate of
                  Incorporation, Status Report, MEMART, Stamp Duty and TIN included. Only 10
                  slots, and the offer ends 9 December 2026.
                </p>

                <div className="mt-8 rounded-3xl bg-brand-ink p-6 text-white shadow-soft sm:p-7">
                  <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                    <span className="text-lg font-bold text-slate-400 line-through">₦85,000</span>
                    <span className="text-5xl font-black tracking-tight">₦42,500</span>
                    <span className="rounded-full bg-brand-yellow px-3 py-1 text-xs font-black text-brand-ink">
                      YOU SAVE ₦42,500
                    </span>
                  </div>
                  <div className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm">
                    <p className="flex items-center gap-2">
                      <Check size={17} className="shrink-0 text-brand-yellow" />
                      <span>
                        <strong>₦26,000 deposit</strong> secures your slot
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Check size={17} className="shrink-0 text-brand-yellow" />
                      <span>
                        <strong>₦16,500 balance</strong> paid on completion
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Check size={17} className="shrink-0 text-brand-yellow" />
                      <span>Total ₦42,500 — the ₦26,000 deposit is not the total cost</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="flex items-center gap-2 text-sm font-black text-brand-ink">
                    <Clock size={17} className="text-brand-blue" />
                    {remaining.expired ? "This offer has ended" : "Offer ends in"}
                  </p>
                  {remaining.expired ? (
                    <p className="mt-2 text-sm text-slate-600">
                      The CAC Flash Sale ended on 9 December 2026. Chat with us on WhatsApp for
                      the current registration price.
                    </p>
                  ) : (
                    <div className="mt-3 grid grid-cols-4 gap-3 text-center">
                      {[
                        [remaining.days, "Days"],
                        [remaining.hours, "Hours"],
                        [remaining.minutes, "Mins"],
                        [remaining.seconds, "Secs"],
                      ].map(([value, label]) => (
                        <div key={label as string} className="rounded-xl bg-white px-2 py-3 ring-1 ring-slate-200">
                          <div className="text-2xl font-black tabular-nums text-brand-ink">
                            {pad(value as number)}
                          </div>
                          <div className="mt-0.5 text-xs font-bold text-slate-500">{label as string}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
                  <span className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" /> CAC Registered
                  </span>
                  <span className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" /> Human support
                  </span>
                  <span className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" /> Nationwide service
                  </span>
                </div>
              </div>

              {/* Lead form / success panel */}
              <div id="claim" className="relative mx-auto w-full max-w-md scroll-mt-28 lg:ml-auto lg:mr-0">
                <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200">
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="p-6 sm:p-8">
                      <h2 className="text-2xl font-black text-brand-ink">Claim your slot</h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Fill this in and send your details on WhatsApp. Filling the form does not
                        secure your slot — your slot is secured only when your ₦26,000 deposit is
                        confirmed.
                      </p>
                      <div className="mt-6 space-y-4">
                        <div>
                          <label htmlFor="fullName" className={labelClass}>
                            Full name
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Your full name"
                            value={form.fullName}
                            onChange={set("fullName")}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className={labelClass}>
                            Email
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={set("email")}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="whatsapp" className={labelClass}>
                            WhatsApp number
                          </label>
                          <input
                            id="whatsapp"
                            name="whatsapp"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="e.g. 0803 123 4567"
                            value={form.whatsapp}
                            onChange={set("whatsapp")}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="companyName" className={labelClass}>
                            Proposed company name
                          </label>
                          <input
                            id="companyName"
                            name="companyName"
                            type="text"
                            required
                            placeholder="e.g. Greenfield Agro Allied Ltd"
                            value={form.companyName}
                            onChange={set("companyName")}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="activity" className={labelClass}>
                            Business activity <span className="font-semibold text-slate-400">(optional)</span>
                          </label>
                          <input
                            id="activity"
                            name="activity"
                            type="text"
                            placeholder="e.g. Agro processing and sales"
                            value={form.activity}
                            onChange={set("activity")}
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={remaining.expired}
                        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-4 font-black text-white transition hover:bg-brand-blue/90 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Send My Details on WhatsApp <ArrowRight size={18} />
                      </button>
                      <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
                        Your details are only used to prepare your WhatsApp message. Nothing is
                        stored on this page.
                      </p>
                    </form>
                  ) : (
                    <div className="p-6 sm:p-8">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={28} className="shrink-0 text-green-500" />
                        <h2 className="text-2xl font-black text-brand-ink">Your message is ready</h2>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        Tap the button below to open WhatsApp and send your details to BuduTech.
                      </p>
                      <pre className="mt-5 max-h-64 overflow-auto whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200">
                        {message}
                      </pre>
                      <button
                        type="button"
                        onClick={openWhatsApp}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-black text-white transition hover:opacity-90"
                      >
                        <MessageCircle size={20} /> Open WhatsApp &amp; Send My Details
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-200 px-6 py-3 font-bold text-brand-ink transition hover:border-slate-300 hover:bg-slate-50"
                      >
                        {copiedMessage ? (
                          <>
                            <Check size={18} className="text-green-500" /> Message copied
                          </>
                        ) : (
                          <>
                            <Copy size={18} /> Copy message
                          </>
                        )}
                      </button>
                      <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                        If WhatsApp doesn&apos;t open, copy the message above and send it to{" "}
                        <strong className="text-brand-ink">{site.phone}</strong> on WhatsApp.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-4 w-full text-center text-sm font-bold text-brand-blue hover:underline"
                      >
                        Edit my details
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="mb-3 inline-block font-bold tracking-widest text-slate-500">
                WHAT YOU GET
              </span>
              <h2 className="text-3xl font-black text-brand-ink sm:text-4xl">
                Everything included for ₦42,500.
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                A Private Limited Company with ₦1,000,000 share capital — no hidden extras.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {deliverables.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md"
                >
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-brand-blue">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-black text-brand-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              ))}
              <div className="flex flex-col justify-center rounded-3xl bg-brand-ink p-7 text-white shadow-xl">
                <span className="text-xs font-black uppercase tracking-[.2em] text-brand-yellow">
                  Share capital
                </span>
                <div className="mt-3 text-3xl font-black">₦1,000,000</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Your company is registered with one million naira share capital.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Payment */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <span className="eyebrow">Payment</span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-ink sm:text-4xl">
                Secure your slot with ₦26,000.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Pay the deposit to the account below, then share your payment confirmation with us
                on WhatsApp. Your slot is secured only when your ₦26,000 deposit is confirmed.
                The ₦16,500 balance is paid on completion.
              </p>
              <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
                <div className="space-y-3 text-sm sm:text-base">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-slate-500">Bank</span>
                    <strong className="text-brand-ink">Kuda Microfinance Bank</strong>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
                    <span className="font-semibold text-slate-500">Account number</span>
                    <span className="flex items-center gap-3">
                      <strong className="text-xl font-black tracking-wide text-brand-ink">
                        {ACCOUNT_NUMBER}
                      </strong>
                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-brand-blue px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand-blue/90"
                      >
                        {copiedAccount ? (
                          <>
                            <Check size={14} /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={14} /> Copy
                          </>
                        )}
                      </button>
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 border-t border-slate-200 pt-3">
                    <span className="font-semibold text-slate-500">Account name</span>
                    <strong className="text-brand-ink">BuduTech Services Ltd</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="eyebrow">How it works</span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-ink sm:text-4xl">
                From form to registered company in four steps.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Fill the form", "Tell us your name, email, WhatsApp number and proposed company name."],
                ["02", "Send your details on WhatsApp", "Your message is prepared for you — one tap sends it to BuduTech."],
                ["03", "Pay ₦26,000 to secure your slot", "Pay to Kuda Microfinance Bank, 3003985291 (BuduTech Services Ltd). Your slot is confirmed only when payment is confirmed."],
                ["04", "We register your company", "You receive your Certificate of Incorporation, Status Report, MEMART, Stamp Duty and TIN. Pay the ₦16,500 balance on completion."],
              ].map(([n, t, d]) => (
                <div key={n} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
                  <span className="font-black text-brand-yellow">{n}</span>
                  <h3 className="mt-3 font-black text-brand-ink">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <span className="eyebrow">Questions</span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-ink sm:text-4xl">
                Before you ask.
              </h2>
              <div className="mt-8 space-y-3">
                {faqs.map(({ q, a }) => (
                  <details
                    key={q}
                    onToggle={(e) => handleFaqToggle(e, q)}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm"
                  >
                    <summary className="cursor-pointer list-none font-black text-brand-ink">
                      {q}
                    </summary>
                    <p className="mt-3 leading-7 text-slate-600">{a}</p>
                  </details>
                ))}
              </div>
              <div className="mt-10 text-center">
                <a
                  href="#claim"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-8 py-4 font-black text-white transition hover:bg-brand-blue/90"
                >
                  Claim Your Slot <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-black text-brand-ink">BuduTech Services LTD — RC 9626592</p>
          <p className="mt-2 text-sm text-slate-500">
            CAC Flash Sale: 2–9 December 2026, or until the 10 slots fill. WhatsApp{" "}
            {site.phone}.
          </p>
        </div>
      </footer>
    </div>
  );
}
