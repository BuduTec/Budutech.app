"use client";

import { useMemo, useState } from "react";
import Container from "@/components/Container";
import { services } from "@/data/services";
import { whatsappUrl } from "@/lib/site";

export default function GetStartedPage() {
  const [goal, setGoal] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const message = useMemo(() => `Hello BuduTech, my name is ${name || "[Name]"}. I need help with: ${goal || "[Business need]"}. My contact is ${contact || "[Contact]"}.`, [name, goal, contact]);

  return <section className="section"><Container><div className="mx-auto max-w-3xl"><span className="eyebrow">Start here</span><h1 className="mt-3 text-5xl font-black tracking-tight">What are you trying to achieve?</h1><p className="mt-5 text-lg leading-8 text-slate-600">Give us a little context and we will help you identify the right BuduTech service.</p><div className="mt-10 space-y-6 rounded-3xl border border-slate-200 p-7 shadow-soft"><label className="block"><span className="mb-2 block text-sm font-black">Your name</span><input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" placeholder="Your name" /></label><label className="block"><span className="mb-2 block text-sm font-black">What do you need?</span><select value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"><option value="">Select an option</option>{services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}<option value="I am not sure">I am not sure</option></select></label><label className="block"><span className="mb-2 block text-sm font-black">Phone or email</span><input value={contact} onChange={(e) => setContact(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="080... or email@example.com" /></label><a href={whatsappUrl(message)} className="block rounded-xl bg-brand-blue px-5 py-3.5 text-center font-black text-white">Continue on WhatsApp</a></div></div></Container></section>;
}
