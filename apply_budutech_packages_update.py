from pathlib import Path

ROOT = Path(__file__).resolve().parent

services_path = ROOT / "data" / "services.ts"
page_path = ROOT / "app" / "services" / "[slug]" / "page.tsx"
component_path = ROOT / "components" / "PackageSelector.tsx"

services = r"""
export type ServicePackage = {
  name: "Basic" | "Premium";
  price: string;
  description: string;
  includes: string[];
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  region: "Nigeria" | "United Kingdom" | "United States" | "Global";
  category: string;
  description: string;
  audience: string;
  price?: string;
  popular?: boolean;
  includes: string[];
  process: string[];
  faqs: { q: string; a: string }[];
  packages?: ServicePackage[];
};

export const services: Service[] = [
  {
    slug: "business-name-registration",
    title: "Business Name Registration in Nigeria",
    shortTitle: "Business Name Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "Formalise your business with a CAC-registered business name and the core documentation you need to operate with greater confidence.",
    audience: "Entrepreneurs, freelancers, small businesses and founders starting in Nigeria.",
    price: "From ₦34,999",
    popular: true,
    packages: [
      {
        name: "Basic",
        price: "₦34,999",
        description: "Get your business name officially registered with the core documents you need to start operating professionally.",
        includes: [
          "Business Name Registration",
          "CAC Certificate of Registration",
          "Certified Status Report",
          "Tax Identification Number (TIN)",
          "Business Grants Alert Access"
        ]
      },
      {
        name: "Premium",
        price: "₦45,000",
        description: "Everything in Basic, plus the digital presence and professional branding support to help your business look established.",
        includes: [
          "Everything in Basic",
          "Google Business Profile Setup & Optimization",
          "Professional Business Letterhead Design"
        ]
      }
    ],
    includes: ["CAC incorporation documentation", "JTB TIN", "Status documentation", "Registration guidance"],
    process: ["Choose your package", "Submit your details and documents", "We process the registration", "Receive your registration documents"],
    faqs: [
      { q: "How long does registration take?", a: "Processing time depends on CAC workflow, name availability and document completeness. We keep you updated through the process." },
      { q: "Can I upgrade later?", a: "Yes. A business name can be considered for conversion or restructuring when your business grows and your circumstances require it." }
    ]
  },
  {
    slug: "limited-company-registration",
    title: "Limited Company Registration in Nigeria",
    shortTitle: "Limited Company Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "Register a Nigerian limited liability company and establish a stronger corporate structure for growth, contracts and credibility.",
    audience: "Founders, startups, SMEs and organisations that need a corporate structure.",
    price: "From ₦65,000",
    popular: true,
    packages: [
      {
        name: "Basic",
        price: "₦65,000",
        description: "A solid corporate foundation with the essential incorporation and tax documents.",
        includes: [
          "Certificate of Incorporation",
          "Certified Status Report",
          "Memorandum & Articles of Association (MEMART)",
          "Tax Identification Number (TIN)",
          "Business Grants Alert Access"
        ]
      },
      {
        name: "Premium",
        price: "₦84,999",
        description: "Everything in Basic, plus professional business presence and branding support.",
        includes: [
          "Everything in Basic",
          "Google Business Profile Setup & Optimization",
          "Professional Business Letterhead Design"
        ]
      }
    ],
    includes: ["CAC incorporation", "Corporate documentation", "JTB TIN", "Registration guidance"],
    process: ["Choose your package", "Provide shareholder/director information", "Prepare and file documents", "Receive company documents"],
    faqs: [
      { q: "Who should register a limited company?", a: "It is commonly suitable for businesses that want a corporate structure, clearer separation between the company and its owners, or room to scale." }
    ]
  },
  {
    slug: "ngo-incorporated-trustees",
    title: "NGO / Incorporated Trustees Registration",
    shortTitle: "NGO Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "Set up an organisation through the appropriate incorporated trustees process with structured guidance from start to finish.",
    audience: "Founders of NGOs, associations, faith-based organisations and community organisations.",
    price: "From ₦130,000",
    packages: [
      {
        name: "Basic",
        price: "₦130,000",
        description: "Core registration processing and documentation for your NGO, church, association or organisation.",
        includes: [
          "Name Availability Search",
          "CAC Registration Processing",
          "Certificate of Incorporation",
          "Certified Constitution",
          "Certified Trustees Documentation",
          "Registration Guidance",
          "Tax Identification Number",
          "Newspaper Publication"
        ]
      },
      {
        name: "Premium",
        price: "₦180,000",
        description: "Everything in Basic, plus professional presentation, digital presence and SCUML support where applicable.",
        includes: [
          "Everything in Basic",
          "Professional NGO Letterhead Design",
          "Google Business Profile Setup (where applicable)",
          "Basic Digital Presence Consultation",
          "SCUML Certificate"
        ]
      }
    ],
    includes: ["Registration guidance", "Documentation support", "Filing coordination", "Post-registration guidance"],
    process: ["Choose your package", "Discuss your organisation and prepare documents", "Submit and monitor the process", "Receive your registration documents"],
    faqs: []
  },
  {
    slug: "uk-company-registration",
    title: "UK Company Registration",
    shortTitle: "UK Company Registration",
    region: "United Kingdom",
    category: "International Incorporation",
    description: "Launch a UK company with a structured incorporation service designed for founders in Nigeria, Africa and the diaspora.",
    audience: "African founders, international entrepreneurs, freelancers and businesses entering the UK market.",
    price: "Custom quote",
    popular: true,
    includes: ["UK incorporation guidance", "Company formation documentation", "Business structure guidance", "Post-incorporation guidance"],
    process: ["Choose the appropriate structure", "Provide founder/director details", "Prepare formation information", "Submit and deliver company documents"],
    faqs: [
      { q: "Do I need to live in the UK?", a: "Not necessarily. Requirements depend on the company structure and the services you need. We assess your situation before recommending the setup." }
    ]
  },
  {
    slug: "us-company-registration",
    title: "US Company Registration",
    shortTitle: "US Company Registration",
    region: "United States",
    category: "International Incorporation",
    description: "Explore US company formation options for international founders who want to establish a US business presence.",
    audience: "African founders, international entrepreneurs, digital businesses and startups.",
    price: "Custom quote",
    popular: true,
    includes: ["US formation guidance", "Entity selection guidance", "Formation coordination", "Post-formation guidance"],
    process: ["Assess your business needs", "Choose an appropriate state/entity", "Prepare formation information", "Coordinate filing and documentation"],
    faqs: [
      { q: "Which US state should I use?", a: "The right state depends on your business model, where you operate, compliance obligations and what you are trying to achieve. We help you evaluate the options." }
    ]
  },
  {
    slug: "annual-returns",
    title: "CAC Annual Returns & Compliance",
    shortTitle: "Annual Returns",
    region: "Nigeria",
    category: "Compliance",
    description: "Keep your Nigerian company or business up to date with required annual return filings and compliance support.",
    audience: "Existing Nigerian companies and registered businesses.",
    price: "Custom quote",
    includes: ["Status review", "Annual return filing", "Compliance guidance", "Filing confirmation"],
    process: ["Review your current status", "Identify outstanding filings", "Prepare information", "File and confirm"],
    faqs: []
  },
  {
    slug: "scuml-registration",
    title: "SCUML Registration",
    shortTitle: "SCUML Registration",
    region: "Nigeria",
    category: "Compliance",
    description: "Get structured support for SCUML registration and related documentation where your business activity requires it.",
    audience: "Businesses that fall within applicable DNFBP categories.",
    price: "Custom quote",
    includes: ["Eligibility review", "Documentation guidance", "Application support", "Status follow-up"],
    process: ["Assess eligibility", "Prepare documentation", "Submit application", "Monitor and provide updates"],
    faqs: []
  },
  {
    slug: "web-development",
    title: "Business Website Development",
    shortTitle: "Website Development",
    region: "Global",
    category: "Digital Business",
    description: "Build a professional web presence that supports trust, search visibility, lead generation and business growth.",
    audience: "SMEs, startups, professionals and organisations.",
    price: "Custom quote",
    includes: ["Responsive website", "SEO foundation", "Lead capture", "Deployment support"],
    process: ["Discovery", "Content and structure", "Design and development", "Testing and launch"],
    faqs: []
  },
  {
    slug: "ai-automation",
    title: "AI & Business Automation",
    shortTitle: "AI Automation",
    region: "Global",
    category: "Technology",
    description: "Identify repetitive processes and design practical AI-powered systems that save time and improve business operations.",
    audience: "Growing businesses, teams and founders looking to automate workflows.",
    price: "Custom quote",
    includes: ["Process discovery", "Automation design", "AI workflow implementation", "Training/documentation"],
    process: ["Audit your workflow", "Identify automation opportunities", "Design the system", "Implement and train"],
    faqs: []
  }
];
"""

page = r"""
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import PackageSelector from "@/components/PackageSelector";
import { services } from "@/data/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.title, description: service.description, url: `${site.url}/services/${service.slug}`, type: "website" }
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: service.region
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="section bg-brand-soft">
        <Container>
          <div className="max-w-4xl">
            <Link href="/services" className="text-sm font-bold text-brand-blue">← All services</Link>
            <div className="mt-7 flex flex-wrap gap-2">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-black">{service.category}</span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-black">{service.region}</span>
            </div>
            <h1 className="mt-5 text-5xl font-black tracking-tight md:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{service.description}</p>
          </div>
        </Container>
      </section>

      {service.packages && (
        <section className="section">
          <Container>
            <div className="mx-auto max-w-5xl text-center">
              <span className="eyebrow">Choose your package</span>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">Choose what works best for your business.</h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Compare the packages below, choose the one you want, then enter your details. We’ll open WhatsApp with a personalised message ready for you.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {service.packages.map((pkg, index) => (
                <article
                  key={pkg.name}
                  className={`group relative overflow-hidden rounded-3xl border p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    index === 1 ? "border-brand-blue bg-brand-soft" : "border-slate-200 bg-white"
                  }`}
                >
                  {index === 1 && (
                    <div className="absolute right-5 top-5 rounded-full bg-brand-blue px-3 py-1 text-xs font-black text-white">
                      Recommended
                    </div>
                  )}
                  <p className="text-sm font-black uppercase tracking-[.14em] text-slate-500">{pkg.name} Package</p>
                  <div className="mt-3 text-4xl font-black text-brand-blue">{pkg.price}</div>
                  <p className="mt-4 leading-7 text-slate-600">{pkg.description}</p>

                  <div className="mt-7 space-y-3">
                    {pkg.includes.map((item) => (
                      <div key={item} className="flex gap-3">
                        <CheckCircle2 className="mt-1 shrink-0 text-brand-blue" size={18} />
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>

                  <PackageSelector service={service.shortTitle} packageName={pkg.name} price={pkg.price} />
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="section">
        <Container className="grid gap-12 lg:grid-cols-[1fr_.7fr]">
          <div>
            <span className="eyebrow">Why BuduTech</span>
            <h2 className="mt-3 text-3xl font-black">A structured process from start to finish.</h2>
            <div className="mt-7 space-y-4">
              {service.includes.map((x) => (
                <div key={x} className="flex gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-brand-blue" size={19} />
                  <span className="text-slate-700">{x}</span>
                </div>
              ))}
            </div>

            <h2 className="mt-12 text-3xl font-black">How it works</h2>
            <div className="mt-7 space-y-5">
              {service.process.map((x, i) => (
                <div key={x} className="flex gap-4">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-blue text-sm font-black text-white">{i + 1}</div>
                  <div className="pt-1 font-semibold">{x}</div>
                </div>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 p-7 shadow-soft">
            <span className="text-xs font-black uppercase tracking-[.15em] text-slate-500">Starting point</span>
            <div className="mt-3 text-3xl font-black">{service.price}</div>
            <p className="mt-3 text-sm leading-6 text-slate-600">Select a package above to see the exact package price and start your enquiry.</p>
          </aside>
        </Container>
      </section>

      {service.faqs.length > 0 && (
        <section className="section bg-brand-soft">
          <Container>
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-3 text-3xl font-black">Common questions</h2>
            <div className="mt-7 grid gap-4">
              {service.faqs.map((faq) => (
                <details key={faq.q} className="rounded-2xl bg-white p-5">
                  <summary className="cursor-pointer font-black">{faq.q}</summary>
                  <p className="mt-3 leading-7 text-slate-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTA />
    </>
  );
}
"""

component = r"""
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
"""

services_path.write_text(services.strip() + "\n", encoding="utf-8")
page_path.parent.mkdir(parents=True, exist_ok=True)
page_path.write_text(page.strip() + "\n", encoding="utf-8")
component_path.write_text(component.strip() + "\n", encoding="utf-8")

print("BuduTech package update applied.")
print("Added exact Basic/Premium packages and prices for Business Name, Limited Company and NGO.")
print("Added package selection -> name/email form -> personalised WhatsApp flow.")
print("Next: npm run build")
