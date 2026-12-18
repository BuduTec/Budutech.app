"use client";

import { useState } from "react";

interface Props {
  token: string;
  companyName: string;
  rcNumber: string;
  registrationYear: number;
}

export default function InterestedClient({ token, companyName, rcNumber, registrationYear }: Props) {
  const [phone, setPhone] = useState("");
  const [callMe, setCallMe] = useState(false);
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "already" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  async function submit() {
    if (!consent) {
      setState("error");
      setMessage("Please tick the consent box so we can contact you about this request.");
      return;
    }
    if (callMe && phone.replace(/\D/g, "").length < 10) {
      setState("error");
      setMessage("You asked us to call you — please enter a valid phone number.");
      return;
    }
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/annual-returns/interested", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, phone: phone.trim(), callMe, serviceConsent: consent }),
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
          {state === "already" ? "Already recorded — thank you." : "Interest confirmed — thank you."}
        </h2>
        <p className="mt-3">
          We have your request for {companyName} (RC {rcNumber}).
          {reference ? <> Your reference is <strong>{reference}</strong>.</> : null}
        </p>
        <p className="mt-3">
          Our Compliance Desk will review your company individually and contact you.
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
      <h2 className="text-2xl font-black">Confirm your interest</h2>
      <div className="mt-5 rounded-2xl bg-brand-soft p-5 leading-7 text-slate-700">
        <p><strong className="text-brand-ink">Company:</strong> {companyName}</p>
        <p><strong className="text-brand-ink">RC number:</strong> {rcNumber}</p>
        <p><strong className="text-brand-ink">Registered:</strong> {registrationYear}</p>
      </div>
      <p className="mt-5 leading-7 text-slate-600">
        One click and we take it from there. BuduTech service fee is ₦7,000 per
        filing year. Official CAC charges are separate and confirmed with you
        before any filing.
      </p>
      <label className="mt-6 block font-bold" htmlFor="interest-phone">
        Phone / WhatsApp number <span className="font-normal text-slate-500">(optional)</span>
      </label>
      <input
        id="interest-phone"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="e.g. 0803 000 0000"
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
        autoComplete="tel"
      />
      <label className="mt-4 flex items-start gap-3 leading-7 text-slate-700">
        <input type="checkbox" checked={callMe} onChange={(e) => setCallMe(e.target.checked)} className="mt-1.5" />
        <span>Please call me on this number.</span>
      </label>
      <label className="mt-4 flex items-start gap-3 leading-7 text-slate-700">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1.5" />
        <span>
          I agree that BuduTech Services Limited may contact me about annual
          returns help for this company. BuduTech is an independent private
          provider, not CAC.
        </span>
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
        {state === "sending" ? "Confirming…" : "I'm interested — confirm"}
      </button>
      <p className="mt-5 text-sm leading-6 text-slate-500">
        Prefer to talk first?{" "}
        <a href="https://wa.me/2349027591229" className="font-bold text-brand-blue underline">WhatsApp +234 902 759 1229</a>{" "}
        or <a href="tel:+2349027591229" className="font-bold text-brand-blue underline">call us</a>.
      </p>
    </div>
  );
}
