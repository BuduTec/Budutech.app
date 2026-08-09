from pathlib import Path
root = Path('.')

files = {}
files['data/packages.ts'] = r'''export type Package = {
  name: string;
  price: string;
  description: string;
  includes: string[];
};

export const packagePrices = {
  "Business Name": { Basic: "₦34,999", Premium: "₦45,000" },
  "Limited Company": { Basic: "₦65,000", Premium: "₦84,999" },
  "NGO / Incorporated Trustees": { Basic: "₦130,000", Premium: "₦180,000" },
} as const;

export const packageCatalog: Record<keyof typeof packagePrices, Package[]> = {
  "Business Name": [
    { name: "Basic", price: "₦34,999", description: "The essentials to get your business formally registered.", includes: ["CAC registration certificate", "Status Report", "JTB TIN", "Registration guidance", "VIP access to business grants alerts"] },
    { name: "Premium", price: "₦45,000", description: "Everything in Basic, with extra tools for a stronger business presence.", includes: ["Everything in Basic", "Professional business letterhead", "Google Business Profile setup"] },
  ],
  "Limited Company": [
    { name: "Basic", price: "₦65,000", description: "A solid corporate setup for founders ready to operate as a limited company.", includes: ["CAC incorporation certificate", "Status Report", "JTB TIN", "Registration guidance"] },
    { name: "Premium", price: "₦84,999", description: "A fuller company setup with practical tools for credibility and visibility.", includes: ["Everything in Basic", "Professional company letterhead", "Google Business Profile setup"] },
  ],
  "NGO / Incorporated Trustees": [
    { name: "Basic", price: "₦130,000", description: "Structured support for setting up your organisation through incorporated trustees.", includes: ["Registration guidance", "Trustees and documentation support", "Filing coordination", "Registration status follow-up"] },
    { name: "Premium", price: "₦180,000", description: "A more complete setup with added visibility support.", includes: ["Everything in Basic", "Professional organisation letterhead", "Google Business Profile setup"] },
  ],
};

export function numericPrice(price = "") {
  const value = Number(String(price).replace(/[^\d.]/g, ""));
  return Number.isFinite(value) ? value : undefined;
}

export function getPackagePrice(service: keyof typeof packagePrices, packageName: string) {
  const packages = packagePrices[service];
  return packages?.[packageName as keyof typeof packages] || "";
}
'''

files['lib/site.ts'] = r'''export const site = {
  name: "BuduTech Services LTD",
  shortName: "BuduTech",
  description: "BuduTech helps entrepreneurs and organisations register, formalise, digitise and grow businesses in Nigeria, the UK and the USA.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://budutech.app",
  blogUrl: process.env.NEXT_PUBLIC_BLOG_URL || "https://blog.budutech.app",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "2349027591229",
  phone: process.env.NEXT_PUBLIC_PHONE || "+2349027591229",
  email: process.env.NEXT_PUBLIC_EMAIL || "hello@budutech.app",
  rcNumber: "9626592",
  founder: "Elu Buduka Emmanuel",
  founderTitle: "Founder & CEO, BuduTech Services LTD",
  locations: ["Nigeria", "United Kingdom", "United States"],
  socials: {
    facebook: "https://facebook.com/budutech",
    instagram: "https://instagram.com/budutech",
    linkedin: "https://linkedin.com/company/budutech",
  },
  google: {
    profile: "https://g.page/r/CZvbDAseY6mOEBM",
    review: "https://g.page/r/CZvbDAseY6mOEBM/review",
  },
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
'''

files['lib/whatsapp.ts'] = r'''import { site, whatsappUrl } from "@/lib/site";
import { getPackagePrice } from "@/data/packages";

export type WhatsAppLeadOptions = {
  service?: string;
  packageName?: string;
  name?: string;
  email?: string;
};

export function createWhatsAppMessage({ service = "CAC Registration", packageName = "", name = "", email = "" }: WhatsAppLeadOptions = {}) {
  const packagePrice =
    service === "Business Name" || service === "Limited Company" || service === "NGO / Incorporated Trustees"
      ? getPackagePrice(service, packageName)
      : "";

  const packageLine = packageName ? `${packageName} Package${packagePrice ? ` (${packagePrice})` : ""}` : "Not yet selected";
  const identity = name ? `Hello BuduTech, my name is ${name}.` : "Hello BuduTech,";

  if (service === "Business Name") {
    return `${identity} I found BuduTech through your website and I'd like to register my business name in Nigeria.\n\nPackage: ${packageLine}${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements and next steps for me.`;
  }

  if (service === "Limited Company") {
    return `${identity} I found BuduTech through your website and I'd like to register a Limited Liability Company in Nigeria.\n\nPackage: ${packageLine}${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements and next steps for me.`;
  }

  if (service === "NGO / Incorporated Trustees") {
    return `${identity} I found BuduTech through your website and I'd like to register an NGO / Incorporated Trustees organisation in Nigeria.\n\nPackage: ${packageLine}${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements and next steps for me.`;
  }

  if (service === "UK Company Registration") {
    return `${identity} I found BuduTech through your website and I'm interested in UK company registration.${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements, process and next steps for me.`;
  }

  if (service === "US Company Registration") {
    return `${identity} I found BuduTech through your website and I'm interested in US company registration.${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements, process and next steps for me.`;
  }

  return `${identity} I found BuduTech through your website and I'd like to get started.\n\nService: ${service}\nPackage: ${packageLine}${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements and next steps for me.`;
}

export function getWhatsAppUrl(options: WhatsAppLeadOptions = {}) {
  return whatsappUrl(createWhatsAppMessage(options));
}
'''

files['components/PackageSelector.tsx'] = r'''"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { packageCatalog, numericPrice } from "@/data/packages";
import { createWhatsAppMessage } from "@/lib/whatsapp";
import { whatsappUrl } from "@/lib/site";

type RegistrationService = keyof typeof packageCatalog;

type Props = { service: RegistrationService };

function track(eventName: string, data: Record<string, unknown> = {}) {
  const w = window as typeof window & {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: eventName, ...data });
  try { w.fbq?.(eventName === "Lead" ? "track" : "trackCustom", eventName, data); } catch {}
  try { w.gtag?.("event", eventName, data); } catch {}
}

export default function PackageSelector({ service }: Props) {
  const [selected, setSelected] = useState<(typeof packageCatalog)[RegistrationService][number] | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function choosePackage(pkg: (typeof packageCatalog)[RegistrationService][number]) {
    setSelected(pkg);
    track("PackageSelected", { service, package: pkg.name, price: pkg.price });
  }

  function submit() {
    if (!name.trim() || !email.trim() || !selected) return;
    const message = createWhatsAppMessage({ service, packageName: selected.name, name: name.trim(), email: email.trim() });
    track("Lead", { content_name: "Registration Package Lead", service, package: selected.name, value: numericPrice(selected.price), currency: "NGN", email: email.trim() });
    track("WhatsAppLead", { service, package: selected.name, price: selected.price });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div>
      <div className="mb-7">
        <span className="eyebrow">Choose your package</span>
        <h2 className="mt-3 text-3xl font-black">Select the option that fits your needs.</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Choose a package first. We will ask for your name and email before taking you to WhatsApp so your enquiry arrives with the right context.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {packageCatalog[service].map((pkg, index) => (
          <article key={pkg.name} className={`relative rounded-2xl border p-7 ${index === 1 ? "border-brand-blue shadow-soft" : "border-slate-200"}`}>
            {index === 1 && <span className="absolute right-5 top-5 rounded-full bg-brand-soft px-3 py-1 text-xs font-black text-brand-blue">Most Popular</span>}
            <h3 className="text-xl font-black">{pkg.name}</h3>
            <div className="mt-3 text-3xl font-black">{pkg.price}</div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{pkg.description}</p>
            <div className="mt-6 space-y-3">
              {pkg.includes.map((item) => <div key={item} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-blue" />{item}</div>)}
            </div>
            <button type="button" onClick={() => choosePackage(pkg)} className="mt-7 w-full rounded-xl bg-brand-blue px-5 py-3 font-black text-white transition hover:opacity-90">
              Choose {pkg.name}
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-brand-ink/70 p-4" role="dialog" aria-modal="true" aria-labelledby="lead-title">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-7 shadow-soft">
            <button type="button" onClick={() => setSelected(null)} className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100" aria-label="Close"><X size={20} /></button>
            <span className="eyebrow">Almost there</span>
            <h2 id="lead-title" className="mt-3 text-3xl font-black">{selected.name} Package · {selected.price}</h2>
            <p className="mt-3 text-slate-600">Enter your details and we will open WhatsApp with your selected service and package already included.</p>
            <div className="mt-6 space-y-4">
              <label className="block text-sm font-bold">Full name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" /></label>
              <label className="block text-sm font-bold">Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-blue" /></label>
              <button type="button" disabled={!name.trim() || !email.trim()} onClick={submit} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 font-black text-white disabled:cursor-not-allowed disabled:opacity-50"><MessageCircle size={20} />Continue to WhatsApp</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
'''

files['app/services/[slug]/page.tsx'] = r'''import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import PackageSelector from "@/components/PackageSelector";
import { services } from "@/data/services";
import { site } from "@/lib/site";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: service.title, description: service.description, alternates: { canonical: `/services/${service.slug}` }, openGraph: { title: service.title, description: service.description, url: `${site.url}/services/${service.slug}`, type: "website" } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const packageService = slug === "business-name-registration" ? "Business Name" : slug === "limited-company-registration" ? "Limited Company" : slug === "ngo-incorporated-trustees" ? "NGO / Incorporated Trustees" : null;
  const schema = { "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.description, provider: { "@type": "Organization", name: site.name, url: site.url }, areaServed: service.region };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="section bg-brand-soft">
        <Container>
          <div className="max-w-4xl">
            <Link href="/services" className="text-sm font-bold text-brand-blue">← All services</Link>
            <div className="mt-7 flex flex-wrap gap-2"><span className="rounded-full bg-white px-3 py-1 text-xs font-black">{service.category}</span><span className="rounded-full bg-white px-3 py-1 text-xs font-black">{service.region}</span></div>
            <h1 className="mt-5 text-5xl font-black tracking-tight md:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{service.description}</p>
            <p className="mt-4 max-w-3xl text-sm font-semibold text-slate-500">Ideal for: {service.audience}</p>
            {!packageService && <div className="mt-8 flex flex-col gap-3 sm:flex-row"><WhatsAppButton message={`Hello BuduTech, I found you through your website and I'm interested in ${service.title}. Please confirm the requirements and next steps for me.`} /><Link href="/contact" className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-black text-center">Request a consultation</Link></div>}
          </div>
        </Container>
      </section>

      {packageService ? (
        <section className="section"><Container><PackageSelector service={packageService} /></Container></section>
      ) : (
        <section className="section"><Container className="grid gap-12 lg:grid-cols-[1fr_.7fr]">
          <div><span className="eyebrow">What is included</span><h2 className="mt-3 text-3xl font-black">A structured process from start to finish.</h2><div className="mt-7 space-y-4">{service.includes.map((x) => <div key={x} className="flex gap-3"><CheckCircle2 className="mt-1 shrink-0 text-brand-blue" size={19} /><span className="text-slate-700">{x}</span></div>)}</div><h2 className="mt-12 text-3xl font-black">How it works</h2><div className="mt-7 space-y-5">{service.process.map((x, i) => <div key={x} className="flex gap-4"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-blue text-sm font-black text-white">{i + 1}</div><div className="pt-1 font-semibold">{x}</div></div>)}</div></div>
          <aside className="h-fit rounded-2xl border border-slate-200 p-7 shadow-soft"><span className="text-xs font-black uppercase tracking-[.15em] text-slate-500">Starting point</span><div className="mt-3 text-3xl font-black">{service.price}</div><p className="mt-3 text-sm leading-6 text-slate-600">Final pricing may depend on the exact requirements and jurisdiction. Request a current quote before payment.</p><Link href="/get-started" className="mt-6 block rounded-xl bg-brand-blue px-5 py-3 text-center font-black text-white">Get a quote</Link></aside>
        </Container></section>
      )}

      {service.faqs.length > 0 && <section className="section bg-brand-soft"><Container><span className="eyebrow">FAQ</span><h2 className="mt-3 text-3xl font-black">Common questions</h2><div className="mt-7 grid gap-4">{service.faqs.map((faq) => <details key={faq.q} className="rounded-2xl bg-white p-5"><summary className="cursor-pointer font-black">{faq.q}</summary><p className="mt-3 leading-7 text-slate-600">{faq.a}</p></details>)}</div></Container></section>}
      <CTA />
    </>
  );
}
'''

files['app/page.tsx'] = r'''import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import Container from "@/components/Container";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import { services } from "@/data/services";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/lib/site";

export default function Home() {
  const popular = services.filter((s) => s.popular);
  return <>
    <section className="overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-soft to-white"><Container className="grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[1.1fr_.9fr]"><div><span className="eyebrow">Business infrastructure for ambitious founders</span><h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.02] tracking-[-.04em] md:text-7xl">Build a business that is ready for the real world.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">BuduTech helps entrepreneurs and organisations register, formalise, digitise and grow businesses in Nigeria, the UK and the USA.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/get-started" className="rounded-xl bg-brand-blue px-6 py-3.5 text-center font-black text-white">Get Started <ArrowRight className="ml-1 inline" size={18} /></Link><WhatsAppButton message="Hello BuduTech, I found you through your website and I'd like to know which service is right for me." /></div><div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-slate-600">{["CAC Registered", "Nigeria • UK • USA", "Human support", "Technology-driven"].map((x) => <span key={x} className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-brand-blue" />{x}</span>)}</div></div><div className="relative"><div className="rounded-[2rem] bg-brand-ink p-7 text-white shadow-soft"><span className="text-xs font-black uppercase tracking-[.2em] text-brand-yellow">One partner. Multiple stages.</span><div className="mt-8 space-y-4">{[["01", "Register", "Nigeria, UK or USA"], ["02", "Formalise", "Compliance and documentation"], ["03", "Digitise", "Web and business presence"], ["04", "Scale", "Technology and automation"]].map(([n, t, d]) => <div key={n} className="flex gap-4 rounded-2xl border border-white/10 p-4"><span className="font-black text-brand-yellow">{n}</span><div><div className="font-black">{t}</div><div className="mt-1 text-sm text-slate-300">{d}</div></div></div>)}</div></div></div></Container></section>

    <section className="section"><Container><div className="max-w-2xl"><span className="eyebrow">What we do</span><h2 className="mt-3 text-4xl font-black tracking-tight">Business services built around the journey, not just the transaction.</h2><p className="mt-4 text-slate-600">From incorporation to digital infrastructure and AI automation, we help you solve the next business problem.</p></div><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[["Business Registration", "Nigeria, UK and USA incorporation and setup.", "/services"], ["Compliance", "Annual returns, SCUML and business documentation.", "/services/annual-returns"], ["Digital Business", "Websites and online presence that convert.", "/services/web-development"], ["Technology & AI", "Automation and practical technology systems.", "/services/ai-automation"]].map(([title, desc, href]) => <Link href={href} key={title} className="rounded-2xl border border-slate-200 p-6 hover:border-brand-blue hover:shadow-soft"><div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-blue"><Sparkles size={20} /></div><h3 className="font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p></Link>)}</div></Container></section>

    <section className="section bg-brand-soft"><Container><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><span className="eyebrow">Popular services</span><h2 className="mt-3 text-4xl font-black tracking-tight">Start with what you need today.</h2></div><Link href="/services" className="font-black text-brand-blue">View all services <ArrowRight className="ml-1 inline" size={17} /></Link></div><div className="mt-10 grid gap-5 lg:grid-cols-3">{popular.slice(0, 6).map((service) => <ServiceCard key={service.slug} service={service} />)}</div></Container></section>

    <section className="section"><Container><div className="grid gap-10 lg:grid-cols-3">{[[ShieldCheck, "Built for trust", "Clear processes, structured documentation and a registered corporate identity."], [Globe2, "Built for expansion", "Start in Nigeria or establish a business presence in the UK or USA."], [Workflow, "Built for growth", "Move beyond registration into digital infrastructure, automation and technology."]].map(([Icon, title, text]) => { const I = Icon as typeof ShieldCheck; return <div key={title as string} className="rounded-2xl border border-slate-200 p-7"><I className="text-brand-blue" /><h3 className="mt-5 text-xl font-black">{title as string}</h3><p className="mt-2 leading-7 text-slate-600">{text as string}</p></div>; })}</div></Container></section>

    <section className="section bg-brand-ink text-white"><Container className="grid items-center gap-10 lg:grid-cols-[.75fr_1.25fr]"><div className="relative overflow-hidden rounded-3xl"><Image src="/founder.jpg" alt="Elu Buduka Emmanuel, Founder and CEO of BuduTech Services LTD" width={700} height={700} className="aspect-square w-full object-cover" /></div><div><span className="eyebrow text-brand-yellow">Meet the founder</span><h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Built by someone who understands the journey.</h2><p className="mt-5 max-w-2xl leading-8 text-slate-300">{site.founder} is the founder and CEO of BuduTech Services LTD, helping entrepreneurs and organisations formalise, establish and grow their businesses through registration, compliance, digital infrastructure and practical technology solutions.</p><p className="mt-4 max-w-2xl leading-8 text-slate-300">BuduTech was built on a simple conviction: entrepreneurs should have access to professional business infrastructure without having to navigate a complicated system alone.</p><Link href="/about" className="mt-7 inline-flex items-center rounded-xl bg-white px-5 py-3 font-black text-brand-ink">Meet the founder <ArrowRight className="ml-2" size={17} /></Link></div></Container></section>

    <CTA />
  </>;
}
'''

files['app/about/page.tsx'] = r'''import Image from "next/image";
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
'''

for path, content in files.items():
    p = root / path
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content)

print(f'Updated {len(files)} files.')
