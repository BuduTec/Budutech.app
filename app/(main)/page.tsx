import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import Container from "@/components/Container";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import { services } from "@/data/services";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const popular = services.filter((s) => s.popular);
  return (
    <>
      <section className="overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-soft to-white">
        <Container className="grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="eyebrow">Establish · Digitise · Develop · Scale</span>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.02] tracking-[-.04em] md:text-7xl">
              A good business deserves a proper foundation.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              BuduTech helps Nigerian founders register their businesses, stay compliant, get online, and build the skills and systems to grow. One team, from your first certificate to your next stage.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/get-started" className="rounded-xl bg-brand-blue px-6 py-3.5 text-center font-black text-white">Get Started <ArrowRight className="ml-1 inline" size={18} /></Link>
              <WhatsAppButton message="Hello BuduTech, I want to know which service is right for me." />
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-slate-600">
              {["RC 9626592", "Port Harcourt, Nigeria", "You talk to a person", "Clear prices"].map((x) => <span key={x} className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-brand-blue" />{x}</span>)}
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[2rem] bg-brand-ink p-7 text-white shadow-soft">
              <span className="text-xs font-black uppercase tracking-[.2em] text-brand-yellow">Four stages. Start where you are.</span>
              <div className="mt-8 space-y-4">
                {[
                  ["01", "Establish", "Register properly, and know what you own"],
                  ["02", "Digitise", "Get found and get organised online"],
                  ["03", "Develop", "Practical skills for you and your team"],
                  ["04", "Scale", "Automation that handles the repeat work"]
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
            <h2 className="mt-3 text-4xl font-black tracking-tight">Most businesses do not fail for lack of effort.</h2>
            <p className="mt-4 text-slate-600">They stall on paperwork. A name that was never registered. Returns nobody filed. Records living in a notebook. We fix that side of the business, so the work you are good at can move.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Corporate Services", "Registration and compliance, done carefully. Business Name from ₦34,999, Limited Company from ₦65,000.", "/services"],
              ["Digital Solutions", "Websites and systems your customers can trust.", "/services/web-development"],
              ["Academy", "Training that respects your time. Practical AI and digital skills, in plain language.", site.academyUrl],
              ["Digital Products", "Tools and automation built for growing businesses.", "/services/ai-automation"]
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
            <div><span className="eyebrow">Popular services</span><h2 className="mt-3 text-4xl font-black tracking-tight">Start with the thing that is blocking you.</h2></div>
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
              [ShieldCheck, "Advice before invoices", "We explain your options before we sell you anything. When a cheaper route is right, we will say so."],
              [Globe2, "Clear prices, no surprises", "Our service price is shown up front. Official fees are shown separately before you pay."],
              [Workflow, "Useful after registration", "Compliance, websites, training and automation, from the same team that registered you."]
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof ShieldCheck;
              return <div key={title as string} className="rounded-2xl border border-slate-200 p-7"><I className="text-brand-blue" /><h3 className="mt-5 text-xl font-black">{title as string}</h3><p className="mt-2 leading-7 text-slate-600">{text as string}</p></div>;
            })}
          </div>
        </Container>
      </section>


      <section className="section bg-brand-ink text-white">
        <Container>
          <span className="eyebrow">Who we work with</span>
          <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-tight">Built around the realities of growing businesses.</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-300">You may be starting out, formalising a business you have run for years, or trying to grow without losing control of the paperwork.</p>
          <p className="mt-3 max-w-3xl leading-8 text-slate-300">Wherever you are, the next step should be clear. Not confusing. Not expensive for no reason.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Aspiring founders", "You have the idea. Now you need the right structure, a name you can own, and honest advice before you spend."],
              ["New businesses", "You are registered. Next comes compliance, a bank-ready document set, and a presence customers can find."],
              ["Growing SMEs", "Work is coming in. Your records, website and follow-up need to keep up with it."],
              ["Organisations", "NGOs, churches and associations that need proper registration, annual returns and orderly records."]
            ].map(([t,d]) => <div key={t} className="rounded-2xl border border-white/10 p-6"><h3 className="font-black">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{d}</p></div>)}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <span className="eyebrow">How it works</span>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Simple process. No runaround.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["1", "Tell us where you are", "A short message is enough. What you do, what you have, and what is blocking you."],
              ["2", "We explain your options", "The right structure, the real cost, and what official fees apply. Before you commit."],
              ["3", "You approve everything", "Names, documents and details are checked with you first. Nothing goes in blind."],
              ["4", "We file, build or train", "Then we stay useful. Compliance reminders, systems, skills and support after delivery."]
            ].map(([n,t,d]) => <div key={n} className="rounded-2xl border border-slate-200 p-6"><div className="text-sm font-black text-brand-blue">Step {n}</div><h3 className="mt-4 font-black">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{d}</p></div>)}
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <a href={site.blogUrl} className="rounded-3xl bg-brand-soft p-8 hover:shadow-soft">
              <span className="eyebrow">Knowledge Hub</span>
              <h3 className="mt-3 text-2xl font-black">Straight answers, before you pay anyone.</h3>
              <p className="mt-3 leading-7 text-slate-600">Practical articles on registration, annual returns, compliance and growing a business in Nigeria.</p>
              <span className="mt-5 inline-block font-black text-brand-blue">Read the blog →</span>
            </a>
            <a href={site.academyUrl} className="rounded-3xl bg-brand-soft p-8 hover:shadow-soft">
              <span className="eyebrow">BuduTech Academy</span>
              <h3 className="mt-3 text-2xl font-black">Skills you will actually use.</h3>
              <p className="mt-3 leading-7 text-slate-600">Practical AI and digital skills training for founders and teams, taught in plain language.</p>
              <span className="mt-5 inline-block font-black text-brand-blue">Visit the Academy →</span>
            </a>
          </div>
        </Container>
      </section>

      <section className="section bg-brand-soft">
        <Container>
          <span className="eyebrow">Questions founders ask</span>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Before you start.</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {[
              ["Business name or limited company?", "A business name suits many sole traders starting out. A limited company gives separate legal identity, which matters for partners, contracts and investors. We will help you choose honestly."],
              ["What does registration cost?", "Business Name from ₦34,999. Limited Company from ₦65,000. Official fees are shown separately before you pay, so there are no surprises after."],
              ["I missed my annual returns. Now what?", "Many good companies show INACTIVE simply because returns were never filed. We check your status first, tell you what is outstanding, then file it."],
              ["Are you CAC?", "No. BuduTech Services LTD, RC 9626592, is an independent private company in Port Harcourt. CAC is the government commission that approves registrations."]
            ].map(([q,a]) => <div key={q} className="rounded-2xl border border-slate-200 bg-white p-7"><h3 className="font-black">{q}</h3><p className="mt-2 leading-7 text-slate-600">{a}</p></div>)}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
