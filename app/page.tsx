import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import Container from "@/components/Container";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import { services } from "@/data/services";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  const popular = services.filter((s) => s.popular);
  return (
    <>
      <section className="overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-soft to-white">
        <Container className="grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="eyebrow">Business infrastructure for ambitious founders</span>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.02] tracking-[-.04em] md:text-7xl">
              Build a business that is ready for the real world.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              BuduTech helps entrepreneurs and organisations register, formalise, digitise and grow businesses in Nigeria, the UK and the USA.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/get-started" className="rounded-xl bg-brand-blue px-6 py-3.5 text-center font-black text-white">Get Started <ArrowRight className="ml-1 inline" size={18} /></Link>
              <WhatsAppButton message="Hello BuduTech, I want to know which service is right for me." />
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-slate-600">
              {["CAC Registered", "Nigeria • UK • USA", "Human support", "Technology-driven"].map((x) => <span key={x} className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-brand-blue" />{x}</span>)}
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[2rem] bg-brand-ink p-7 text-white shadow-soft">
              <span className="text-xs font-black uppercase tracking-[.2em] text-brand-yellow">One partner. Multiple stages.</span>
              <div className="mt-8 space-y-4">
                {[
                  ["01", "Register", "Nigeria, UK or USA"],
                  ["02", "Formalise", "Compliance and documentation"],
                  ["03", "Digitise", "Web and business presence"],
                  ["04", "Scale", "Technology and automation"]
                ].map(([n, t, d]) => (
                  <div key={n} className="flex gap-4 rounded-2xl border border-white/10 p-4">
                    <span className="font-black text-brand-yellow">{n}</span>
                    <div><div className="font-black">{t}</div><div className="mt-1 text-sm text-slate-300">{d}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="max-w-2xl">
            <span className="eyebrow">What we do</span>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Business services built around the journey, not just the transaction.</h2>
            <p className="mt-4 text-slate-600">From incorporation to digital infrastructure and AI automation, we help you solve the next business problem.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Business Registration", "Nigeria, UK and USA incorporation and setup.", "/services"],
              ["Compliance", "Annual returns, SCUML and business documentation.", "/services/annual-returns"],
              ["Digital Business", "Websites and online presence that convert.", "/services/web-development"],
              ["Technology & AI", "Automation and practical technology systems.", "/services/ai-automation"]
            ].map(([title, desc, href]) => (
              <Link href={href} key={title} className="rounded-2xl border border-slate-200 p-6 hover:border-brand-blue hover:shadow-soft">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-blue"><Sparkles size={20} /></div>
                <h3 className="font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="section bg-brand-soft">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><span className="eyebrow">Popular services</span><h2 className="mt-3 text-4xl font-black tracking-tight">Start with what you need today.</h2></div>
            <Link href="/services" className="font-black text-brand-blue">View all services <ArrowRight className="ml-1 inline" size={17} /></Link>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {popular.slice(0, 6).map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3">
            {[
              [ShieldCheck, "Built for trust", "Clear processes, structured documentation and a registered corporate identity."],
              [Globe2, "Built for expansion", "Start in Nigeria or establish a business presence in the UK or USA."],
              [Workflow, "Built for growth", "Move beyond registration into digital infrastructure, automation and technology."]
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof ShieldCheck;
              return <div key={title as string} className="rounded-2xl border border-slate-200 p-7"><I className="text-brand-blue" /><h3 className="mt-5 text-xl font-black">{title as string}</h3><p className="mt-2 leading-7 text-slate-600">{text as string}</p></div>;
            })}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
