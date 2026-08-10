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
            <h2 className="mt-3 text-3xl font-black">Why this service matters for your business.</h2>
        <p className="mt-4 max-w-3xl leading-7 text-slate-600">
          Registering or formalising your business is not just about getting a certificate.
          It can make your business easier to trust, easier to present professionally and
          better positioned for opportunities such as grants, partnerships, contracts and
          other business opportunities.
        </p>
            <div className="mt-7 space-y-4">
              {service.includes.map((x) => (
                <div key={x} className="flex gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-brand-blue" size={19} />
                  <span className="text-slate-700">{x}</span>
                </div>
              ))}
            </div>

            <h2 className="mt-12 text-3xl font-black">Who is this for?</h2>
        <p className="mt-4 leading-7 text-slate-600">
          This service is for entrepreneurs, founders, business owners, startups,
          organisations and anyone who wants to build a more credible business presence
          and become better prepared for serious opportunities.
        </p>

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
