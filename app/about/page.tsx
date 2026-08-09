import Image from "next/image";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";

export const metadata = { title: "About BuduTech", description: "Learn about BuduTech Services LTD and its founder." };

export default function AboutPage() {
  return <>
    <section className="section bg-brand-soft"><Container><span className="eyebrow">About BuduTech</span><h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight">We help businesses become official, visible and ready to grow.</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{site.description}</p></Container></section>

    <section className="section"><Container className="grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]"><div className="overflow-hidden rounded-3xl shadow-soft"><Image src="/founder.jpg" alt="Elu Buduka Emmanuel, Founder and CEO of BuduTech Services LTD" width={800} height={800} className="aspect-square w-full object-cover" /></div><div><span className="eyebrow">Founder & CEO</span><h2 className="mt-3 text-4xl font-black">Elu Buduka Emmanuel</h2><p className="mt-5 leading-8 text-slate-600">Elu Buduka Emmanuel is the founder and CEO of BuduTech Services LTD, a technology-enabled business services company helping entrepreneurs and organisations register, formalise, digitise and grow.</p><p className="mt-4 leading-8 text-slate-600">His work focuses on making business infrastructure more accessible to entrepreneurs, from CAC registration and international company formation to compliance, websites, digital business systems and AI-powered automation.</p><p className="mt-4 leading-8 text-slate-600">The goal is straightforward: give business owners practical support at each stage of the journey, not just a registration certificate at the beginning.</p></div></Container></section>

    <section className="section bg-brand-soft"><Container className="grid gap-8 md:grid-cols-3"><div className="rounded-2xl bg-white p-7"><h2 className="text-xl font-black">Beyond registration</h2><p className="mt-3 leading-7 text-slate-600">BuduTech brings registration, compliance and technology services together so entrepreneurs can solve connected business problems in one place.</p></div><div className="rounded-2xl bg-white p-7"><h2 className="text-xl font-black">Built for expansion</h2><p className="mt-3 leading-7 text-slate-600">We support founders operating in Nigeria and those building business presence in the UK and USA.</p></div><div className="rounded-2xl bg-white p-7"><h2 className="text-xl font-black">Built for the future</h2><p className="mt-3 leading-7 text-slate-600">Our direction combines trusted business services with digital infrastructure, AI and automation.</p></div></Container></section>
    <CTA />
  </>;
}
