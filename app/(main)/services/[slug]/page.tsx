import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import { services } from "@/data/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const url = `${site.url}/services/${service.slug}`;
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title: service.title, description: service.description, url, siteName: site.shortName, type: "website" },
    twitter: { card: "summary_large_image", title: service.title, description: service.description }
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const url = `${site.url}/services/${service.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      url,
      serviceType: service.category,
      provider: { "@type": "Organization", name: "BuduTech Services Limited", url: site.url, identifier: `RC ${site.rcNumber}`, email: site.email },
      areaServed: service.region,
      audience: { "@type": "Audience", audienceType: service.audience }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: service.shortTitle, item: url }
      ]
    },
    ...(service.faqs.length > 0 ? [{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } }))
    }] : [])
  ];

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
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message={`Hello BuduTech, I am interested in ${service.title}. Please tell me what I need to get started.`} />
              <Link href="/contact" className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-black text-center">Request a consultation</Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container className="grid gap-12 lg:grid-cols-[1fr_.7fr]">
          <div>
            <span className="eyebrow">What is included</span>
            <h2 className="mt-3 text-3xl font-black">A structured process from start to finish.</h2>
            <div className="mt-7 space-y-4">{service.includes.map((x) => <div key={x} className="flex gap-3"><CheckCircle2 className="mt-1 shrink-0 text-brand-blue" size={19} /><span className="text-slate-700">{x}</span></div>)}</div>
            <h2 className="mt-12 text-3xl font-black">How it works</h2>
            <div className="mt-7 space-y-5">{service.process.map((x, i) => <div key={x} className="flex gap-4"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-blue text-sm font-black text-white">{i + 1}</div><div className="pt-1 font-semibold">{x}</div></div>)}</div>
          </div>
          <aside className="space-y-6">
            <div className="h-fit rounded-2xl border border-slate-200 p-7 shadow-soft">
              <span className="text-xs font-black uppercase tracking-[.15em] text-slate-500">Starting point</span>
              <div className="mt-3 text-3xl font-black">{service.price}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">Final pricing may depend on the exact requirements and jurisdiction. Request a current quote before payment.</p>
              <Link href="/get-started" className="mt-6 block rounded-xl bg-brand-blue px-5 py-3 text-center font-black text-white">Get a quote</Link>
            </div>
            {slug === "ngo-church-association-registration" && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-soft">
                <Image 
                  src="/IMG-20260813-WA0006.jpg" 
                  alt="NGO Registration Packages" 
                  width={600} 
                  height={800} 
                  className="w-full h-auto object-cover block"
                  referrerPolicy="no-referrer"
                  unoptimized
                />
              </div>
            )}
          </aside>
        </Container>
      </section>

      {service.faqs.length > 0 && (
        <section className="section bg-brand-soft">
          <Container>
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-3 text-3xl font-black">Common questions</h2>
            <div className="mt-7 grid gap-4">{service.faqs.map((faq) => <details key={faq.q} className="rounded-2xl bg-white p-5"><summary className="cursor-pointer font-black">{faq.q}</summary><p className="mt-3 leading-7 text-slate-600">{faq.a}</p></details>)}</div>
          </Container>
        </section>
      )}
      <CTA />
    </>
  );
}
