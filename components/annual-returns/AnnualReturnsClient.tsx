"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const inputCls =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";
const labelCls = "block text-sm font-bold text-slate-800";

export function ObligationExplainer() {
  const [year, setYear] = useState("");
  const [members, setMembers] = useState("unsure");
  const [agm, setAgm] = useState("unsure");
  const [filed, setFiled] = useState("unsure");

  const result = useMemo(() => {
    const y = Number(year);
    if (!year || Number.isNaN(y)) return null;
    const now = new Date().getFullYear();
    if (y > now) return "That incorporation year is in the future. Please check it.";
    if (filed === "no" && y <= now - 2)
      return "Your company may have previous filing obligations. We recommend checking its CAC filing history before assuming any deadline or penalty.";
    if (y >= now - 1)
      return "Your company may be approaching its first annual-return cycle, subject to the statutory exemption and applicable rules. A review of its incorporation date and AGM position is needed.";
    if (agm === "unsure" || members === "unsure")
      return "We need more information before estimating the filing position. Membership and AGM arrangements can affect the applicable timetable.";
    return "Your company may have entered an annual-return filing cycle. Review its AGM history and CAC filing record to establish what is due.";
  }, [year, members, agm, filed]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft md:p-8">
      <h3 className="text-2xl font-black">Educational filing-obligation explainer</h3>
      <p className="mt-2 leading-7 text-slate-600">
        Answer a few questions for general guidance. This tool does not access CAC
        records and does not determine your official filing status or legal deadline.
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="ex-year">Year of incorporation</label>
          <input id="ex-year" className={inputCls} inputMode="numeric" placeholder="e.g. 2025" value={year} onChange={(e) => setYear(e.target.value.replace(/\D/g, "").slice(0, 4))} />
        </div>
        <div>
          <label className={labelCls} htmlFor="ex-members">Number of members</label>
          <select id="ex-members" className={inputCls} value={members} onChange={(e) => setMembers(e.target.value)}>
            <option value="unsure">Unsure</option><option value="one">One</option><option value="more">More than one</option>
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="ex-agm">Has the company held an AGM since incorporation?</label>
          <select id="ex-agm" className={inputCls} value={agm} onChange={(e) => setAgm(e.target.value)}>
            <option value="unsure">Unsure</option><option value="yes">Yes</option><option value="no">No</option>
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="ex-filed">Has the company filed annual returns before?</label>
          <select id="ex-filed" className={inputCls} value={filed} onChange={(e) => setFiled(e.target.value)}>
            <option value="unsure">Unsure</option><option value="yes">Yes</option><option value="no">No</option>
          </select>
        </div>
      </div>
      {result && (
        <div className="mt-6 rounded-2xl bg-brand-soft p-5 leading-7 text-slate-700" role="status">
          <strong className="text-brand-ink">Educational indication only:</strong> {result}
        </div>
      )}
    </div>
  );
}

type FormState = {
  companyName: string; rcNumber: string; incorporationYear: string;
  contactMethod: "whatsapp" | "email"; contactDetail: string; contactName: string;
  companyType: string; filedBefore: string; helpWith: string;
  serviceConsent: boolean; marketingConsent: boolean; website: string;
};

export function RequestCheckForm() {
  const [form, setForm] = useState<FormState>({
    companyName: "", rcNumber: "", incorporationYear: "", contactMethod: "whatsapp",
    contactDetail: "", contactName: "", companyType: "unsure", filedBefore: "unsure",
    helpWith: "unsure", serviceConsent: false, marketingConsent: false, website: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const set = (k: keyof FormState, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending"); setMessage("");
    try {
      const utm = typeof window !== "undefined" ? Object.fromEntries(new URLSearchParams(window.location.search)) : {};
      const res = await fetch("/api/annual-returns/request-check", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, utm }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We couldn't submit your request. Please try again or contact our Compliance Desk.");
      setStatus("done");
      setMessage(`Thank you. Your request has been received${data.reference ? ` (reference ${data.reference})` : ""}. BuduTech's Compliance Desk will review it and contact you through your preferred channel. This is a preliminary review request, not an official CAC status report or confirmation that a filing is due.`);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "We couldn't submit your request. Please check your connection and try again.");
    }
  }

  if (status === "done")
    return <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 leading-8 text-emerald-900" role="status">{message}</div>;

  return (
    <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft md:p-8" noValidate={false}>
      <h3 className="text-2xl font-black">Check My Company&apos;s Annual Returns Obligation</h3>
      <p className="mt-2 leading-7 text-slate-600">
        Share a few basic details. BuduTech&apos;s Compliance Desk will review your request
        and contact you about next steps. There is no obligation to purchase a service.
        Do not send CAC portal or bank passwords.
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div><label className={labelCls} htmlFor="companyName">Company name *</label>
          <input id="companyName" required className={inputCls} value={form.companyName} onChange={(e) => set("companyName", e.target.value)} /></div>
        <div><label className={labelCls} htmlFor="rcNumber">CAC RC number *</label>
          <input id="rcNumber" required className={inputCls} value={form.rcNumber} onChange={(e) => set("rcNumber", e.target.value)} /></div>
        <div><label className={labelCls} htmlFor="incorporationYear">Year of incorporation *</label>
          <input id="incorporationYear" required inputMode="numeric" className={inputCls} value={form.incorporationYear} onChange={(e) => set("incorporationYear", e.target.value.replace(/\D/g, "").slice(0, 4))} /></div>
        <div><label className={labelCls} htmlFor="contactName">Your name (optional)</label>
          <input id="contactName" className={inputCls} value={form.contactName} onChange={(e) => set("contactName", e.target.value)} /></div>
        <div><label className={labelCls} htmlFor="contactMethod">Preferred contact method *</label>
          <select id="contactMethod" className={inputCls} value={form.contactMethod} onChange={(e) => set("contactMethod", e.target.value)}>
            <option value="whatsapp">WhatsApp</option><option value="email">Email</option>
          </select></div>
        <div><label className={labelCls} htmlFor="contactDetail">{form.contactMethod === "email" ? "Email address *" : "WhatsApp number *"}</label>
          <input id="contactDetail" required type={form.contactMethod === "email" ? "email" : "tel"} className={inputCls} value={form.contactDetail} onChange={(e) => set("contactDetail", e.target.value)} /></div>
        <div><label className={labelCls} htmlFor="companyType">Company type</label>
          <select id="companyType" className={inputCls} value={form.companyType} onChange={(e) => set("companyType", e.target.value)}>
            <option value="unsure">Unsure</option><option value="private-limited">Private company limited by shares</option>
            <option value="public">Public company</option><option value="guarantee">Company limited by guarantee</option><option value="other">Other</option>
          </select></div>
        <div><label className={labelCls} htmlFor="helpWith">What would you like help with?</label>
          <select id="helpWith" className={inputCls} value={form.helpWith} onChange={(e) => set("helpWith", e.target.value)}>
            <option value="unsure">Unsure</option><option value="first-filing">First filing</option>
            <option value="check-history">Check filing history</option><option value="multiple-years">Multiple outstanding years</option>
            <option value="general">General question</option>
          </select></div>
      </div>
      {/* Honeypot: hidden from people, catches simple bots */}
      <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} /></label></div>

      <label className="mt-6 flex items-start gap-3 leading-7 text-slate-700">
        <input type="checkbox" required className="mt-1.5" checked={form.serviceConsent} onChange={(e) => set("serviceConsent", e.target.checked)} />
        <span>I agree that BuduTech Services Limited may use the information I provide to review this request and contact me about the service I have requested. I have read the <Link className="font-bold text-brand-blue underline" href="/privacy">Privacy Notice</Link>. *</span>
      </label>
      <label className="mt-4 flex items-start gap-3 leading-7 text-slate-700">
        <input type="checkbox" className="mt-1.5" checked={form.marketingConsent} onChange={(e) => set("marketingConsent", e.target.checked)} />
        <span>I would also like to receive occasional educational updates and service information from BuduTech. I understand I can withdraw this permission at any time. (Optional)</span>
      </label>

      {status === "error" && <p className="mt-5 rounded-xl bg-red-50 p-4 font-semibold text-red-700" role="alert">{message}</p>}
      <button disabled={status === "sending"} className="mt-7 w-full rounded-xl bg-brand-blue px-6 py-4 font-black text-white hover:opacity-90 disabled:opacity-60 md:w-auto">
        {status === "sending" ? "Submitting…" : "Request a Free Preliminary Check"}
      </button>
      <p className="mt-4 text-sm leading-6 text-slate-500">
        BuduTech Services Limited is an independent private corporate services provider.
        We are not CAC or a government agency.
      </p>
    </form>
  );
}
