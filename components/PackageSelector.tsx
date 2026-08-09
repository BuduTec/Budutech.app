"use client";

import { useState } from "react";
import { X, MessageCircle, ArrowRight } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

type Props = {
  service: string;
  packageName: string;
  price: string;
};

export default function PackageSelector({ service, packageName, price }: Props) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function submit() {
    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !cleanEmail) return;

    const message = `Hello BuduTech, I contacted you from your website and I want to register my ${service.toLowerCase()}.

My details:
Name: ${cleanName}
Email: ${cleanEmail}

Registration type: ${service}
Package: ${packageName} Package
Fee: ${price}

Please confirm the requirements and next steps for me.`;

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-5 py-3 font-black text-white transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        Choose {packageName} Package
        <ArrowRight size={18} />
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/70 p-4" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="pr-8">
              <p className="text-xs font-black uppercase tracking-[.14em] text-brand-blue">Almost there</p>
              <h3 className="mt-2 text-2xl font-black">Send your request to WhatsApp</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                You selected the <strong>{packageName} Package</strong> for <strong>{service}</strong> ({price}).
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <label className="block text-sm font-bold">
                Full name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  placeholder="Your full name"
                  autoComplete="name"
                />
              </label>

              <label className="block text-sm font-bold">
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>

              <button
                type="button"
                disabled={!name.trim() || !email.trim()}
                onClick={submit}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-black text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <MessageCircle size={20} />
                Continue to WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
