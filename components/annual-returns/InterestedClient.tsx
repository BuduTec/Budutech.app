"use client";

import { useState } from "react";
import { normalizePhoneE164 } from "@/lib/annual-returns/phone";

interface Props {
  token: string;
  companyName: string;
  rcNumber: string;
  registrationYear: number;
  registrationDate: string | null;
  intent: "interested" | "january_reminder";
}

function prettyDate(iso: string | null, year: number): string {
  if (!iso) return String(year);
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return String(year);
  return d.toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

export default function InterestedClient({
  token, companyName, rcNumber, registrationYear, registrationDate, intent,
}: Props) {
  const reminder = intent === "january_reminder";
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [whatsappPermission, setWhatsappPermission] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "already" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  async function submit() {
    if (!normalizePhoneE164(phone)) {
      setState("error");
      setMessage("Please enter your WhatsApp number — it is required so we can reach you.");
      return;
    }
    if (!consent) {
      setState("error");
      setMessage("Please tick the consent box so we can contact you about this request.");
      return;
    }
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/annual-returns/interested", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token, phone: normalizePhoneE164(phone), notes: notes.trim(), serviceConsent: consent, whatsappPermission,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setReference(data.reference || "");
      setState(data.alreadyRecorded ? "already" : "done");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "done" || state === "already") {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 leading-8 text-emerald-900 md:p-8">
        <h2 className="text-2xl font-black">
          {state === "already"
            ? "Already recorded — thank you."
            : reminder
              ? "Reminder set — thank you."
              : "Interest confirmed — thank you."}
        </h2>
        <p className="mt-3">
          We have your request for {companyName} (RC {rcNumber}).
          {reference ? <> Your reference is <strong>{reference}</strong>.</> : null}
        </p>
        <p className="mt-3">
          {reminder
            ? "We will email you on 4 January 2027 at 9:00am about your annual returns. January reminder is by email only. A thank-you email is on its way."
            : "Our Compliance Desk will review your company individually and contact you on WhatsApp. A thank-you email is on its way to your company email."}{" "}
          This does not confirm your CAC filing status or any deadline.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href="https://wa.me/2349027591229?text=Hello%20BuduTech.%20I%20just%20confirmed%20interest%20in%20annual%20returns%20help." className="rounded-xl bg-emerald-600 px-6 py-4 font-black text-white hover:opacity-90">
            Chat on WhatsApp
          </a>
          <a href="tel:+2349027591229" className="rounded-xl border border-emerald-700 px-6 py-4 font-black text-emerald-900 hover:bg-emerald-100">
            Call +234 902 759 1229
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft md:p-8">
      <h2 className="text-2xl font-black">
        {reminder ? "Remind me in January" : "Confirm your interest"}
      </h2>
      <div className="mt-5 rounded-2xl bg-brand-soft p-5 leading-7 text-slate-700">
        <p><strong className="text-brand-ink">Company:</strong> {companyName}</p>
        <p><strong className="text-brand-ink">RC number:</strong> {rcNumber}</p>
        <p><strong className="text-brand-ink">Registered:</strong> {prettyDate(registrationDate, registrationYear)}</p>
      </div>
      <p className="mt-5 leading-7 text-slate-600">
        {reminder
          ? "You registered in 2025. We will remind you by email only on 4 January 2027 at 9:00am. Your WhatsApp number is collected for our records; we will not WhatsApp the January reminder."
          : "One click and we take it from there."}{" "}
        BuduTech service fee is ₦7,000 per filing year. Official CAC charges
        are separate and confirmed with you before any filing.
      </p>
      <label className="mt-6 block font-bold" htmlFor="interest-phone">
        WhatsApp number <span className="text-red-600">*</span>
      </label>
      <input
        id="interest-phone"
        type="tel"
        required
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="e.g. 0803 000 0000"
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
        autoComplete="tel"
      />
      <label className="mt-6 block font-bold" htmlFor="interest-notes">
        Anything we should know? <span className="font-normal text-slate-500">(optional)</span>
      </label>
      <textarea
        id="interest-notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value.slice(0, 1000))}
        rows={3}
        placeholder="Optional notes"
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
      />
      <label className="mt-4 flex items-start gap-3 leading-7 text-slate-700">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1.5" />
        <span>
          {reminder
            ? "I agree that BuduTech Services Limited may email me a January reminder on 4 January 2027 about annual returns help for this company. January contact is by email only."
            : "I agree that BuduTech Services Limited may contact me by email about annual returns help for this company."}{" "}
          BuduTech is an independent private provider, not CAC. See our{" "}
          <a href="/privacy" className="font-bold text-brand-blue underline">privacy policy</a>.
        </span>
      </label>
      <label className="mt-4 flex items-start gap-3 leading-7 text-slate-700">
        <input type="checkbox" checked={whatsappPermission} onChange={(e) => setWhatsappPermission(e.target.checked)} className="mt-1.5" />
        <span>Optional: BuduTech may also contact me on WhatsApp about this request.</span>
      </label>
      {state === "error" && message ? (
        <p className="mt-5 rounded-xl bg-red-50 p-4 font-semibold text-red-700">{message}</p>
      ) : null}
      <button
        type="button"
        onClick={submit}
        disabled={state === "sending"}
        className="mt-7 w-full rounded-xl bg-brand-blue px-6 py-4 font-black text-white hover:opacity-90 disabled:opacity-60 md:w-auto"
      >
        {state === "sending"
          ? "Confirming…"
          : reminder
            ? "Remind me in January"
            : "I'm interested — confirm"}
      </button>
      <p className="mt-5 text-sm leading-6 text-slate-500">
        Prefer to talk first?{" "}
        <a href="https://wa.me/2349027591229" className="font-bold text-brand-blue underline">WhatsApp +234 902 759 1229</a>{" "}
        or <a href="tel:+2349027591229" className="font-bold text-brand-blue underline">call us</a>.
      </p>
    </div>
  );
}
