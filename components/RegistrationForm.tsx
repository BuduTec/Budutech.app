"use client";

import { useMemo, useState, useEffect } from "react";
import { whatsappUrl } from "@/lib/site";
import { createDetailedRegistrationMessage } from "@/lib/whatsapp";

type RegistrationFormProps = {
  initialType?: "Business Name" | "Limited Company";
  initialPackage?: "Basic" | "Premium";
};

export default function RegistrationForm({
  initialType = "Business Name",
  initialPackage = "Basic",
}: RegistrationFormProps) {
  const [type, setType] = useState<"Business Name" | "Limited Company">(initialType);
  const [packageTier, setPackageTier] = useState<"Basic" | "Premium">(initialPackage);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [altName, setAltName] = useState("");
  const [description, setDescription] = useState("");
  const [stateOrCity, setStateOrCity] = useState("");

  useEffect(() => {
    function handleHashChange() {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes("premium")) {
        setPackageTier("Premium");
      } else if (hash.includes("regular") || hash.includes("basic")) {
        setPackageTier("Basic");
      }
      if (hash.includes("ltd") || hash.includes("company") || hash.includes("limited")) {
        setType("Limited Company");
      } else if (hash.includes("bn") || hash.includes("business-name")) {
        setType("Business Name");
      }
    }
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const message = useMemo(() => {
    return createDetailedRegistrationMessage({
      fullName: name,
      phone: phone,
      email: email,
      serviceType: type,
      packageTier: packageTier,
      preferredName: businessName,
      alternateName: altName,
      businessDescription: description,
      stateOrCity: stateOrCity,
    });
  }, [name, phone, email, type, packageTier, businessName, altName, description, stateOrCity]);

  return (
    <div className="mx-auto max-w-3xl mt-10 space-y-6 rounded-3xl border border-slate-200 p-7 shadow-soft bg-white text-left">
      <label className="block">
        <span className="mb-2 block text-sm font-black">Registration Type</span>
        <select value={type} onChange={(e) => setType(e.target.value as any)} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-brand-blue">
          <option value="Business Name">Business Name</option>
          <option value="Limited Company">Limited Company</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black">Package</span>
        <select value={packageTier} onChange={(e) => setPackageTier(e.target.value as any)} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-brand-blue">
          <option value="Basic">Regular Package</option>
          <option value="Premium">Premium Package</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black">Your Name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" placeholder="Full name" />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black">WhatsApp Number</span>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" placeholder="080..." />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black">Email Address (Optional)</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" placeholder="name@example.com" />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black">State / Location (Optional)</span>
        <input value={stateOrCity} onChange={(e) => setStateOrCity(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" placeholder="e.g. Lagos, Abuja" />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black">Preferred Business Name (Choice 1)</span>
        <input value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" placeholder="e.g. Apex Global Ventures" />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black">Alternative Business Name (Choice 2)</span>
        <input value={altName} onChange={(e) => setAltName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" placeholder="e.g. Apex Heights Enterprises" />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-black">Nature of Business / Description (Optional)</span>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" placeholder="What does your business do?" />
      </label>

      <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="block rounded-xl bg-brand-blue px-5 py-3.5 text-center font-black text-white hover:opacity-90 transition">
        Send WhatsApp Message
      </a>
    </div>
  );
}
