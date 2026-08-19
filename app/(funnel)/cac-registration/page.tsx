import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck, FileText, Globe2, Briefcase } from "lucide-react";
import Container from "@/components/Container";
import WhatsAppButton from "@/components/WhatsAppButton";
import RegistrationForm from "@/components/RegistrationForm";
import { getPackagePrice } from "@/data/packages";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "CAC Business Registration in Nigeria | BuduTech",
  description: "Your business is already making money. Now make it official. Register your business with CAC.",
};

const benefits = [
  {
    icon: FileText,
    title: "Proper Business Documentation",
    description: "Have the applicable CAC registration documents for your business."
  },
  {
    icon: ShieldCheck,
    title: "Professional Credibility",
    description: "Present your business more professionally to customers, partners and organizations."
  },
  {
    icon: Briefcase,
    title: "Prepare for Opportunities",
    description: "Be better positioned when proper business documentation is required."
  },
  {
    icon: CheckCircle2,
    title: "Build With Structure",
    description: "Put formal structure behind the business you're already building."
  },
  {
    icon: Globe2,
    title: "Protect Your Business Identity",
    description: "Formalize your chosen business identity subject to CAC name availability and applicable rules."
  }
];

const faqs = [
  { q: "What is CAC registration?", a: "CAC (Corporate Affairs Commission) registration is the formal process of registering your business entity in Nigeria, making it legally recognized by the government." },
  { q: "What's the difference between a Business Name and Limited Company?", a: "A Business Name is a simpler structure commonly used by solo entrepreneurs. A Limited Company is a separate corporate structure that offers limited liability and is better suited for startups or growing businesses with multiple owners." },
  { q: "What documents do I need?", a: "Typically, you'll need a valid means of identification, a passport photograph, and your signature. Requirements may vary slightly depending on the registration type." },
  { q: "Can I register remotely?", a: "Yes. Our registration process is handled entirely online. You can provide your details and documents from anywhere." },
  { q: "Can you help me choose a business name?", a: "Yes, we can guide you on naming rules and help check the availability of your preferred names with the CAC." },
  { q: "Can I upgrade my Business Name later?", a: "Yes, a registered Business Name can be upgraded to a Limited Liability Company as your business grows." },
  { q: "Do you provide post-incorporation services?", a: "Yes. BuduTech offers ongoing compliance, annual returns, and digital business services to support you after registration." },
  { q: "How do I pay?", a: "Payment details will be provided securely via WhatsApp once we confirm your registration details and chosen package." },
  { q: "How do I contact BuduTech?", a: "You can click any of the WhatsApp buttons on this page to chat directly with our team." }
];

export default function CacFunnelPage() {
  const regularPrice = getPackagePrice("Business Name", "Basic") || "₦34,999";
  const premiumPrice = getPackagePrice("Business Name", "Premium") || "₦45,000";

  return (
    <>
      {/* Header - Simplified */}
      <header className="border-b border-slate-200/80 bg-white/95 py-4 backdrop-blur">
        <Container className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-blue text-lg font-black text-white">B</span>
            <span className="block text-lg font-black tracking-tight">BUDUTECH</span>
          </div>
          <WhatsAppButton label="WhatsApp" className="!py-2 !text-sm" />
        </Container>
      </header>

      {/* Hero */}
      <section className="bg-brand-ink py-20 text-white md:py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,99,206,0.3)_0,transparent_50%)]"></div>
        <Container className="relative z-10 max-w-4xl">
          <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-brand-yellow backdrop-blur-sm">CAC Registration in Nigeria</span>
          <h1 className="text-4xl font-black leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Your Business Is Already Making Money.<br className="hidden md:block" /> Now Make It Official.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            Register your business with CAC and get the documentation you need to operate with more confidence and credibility.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#register" className="w-full rounded-xl bg-brand-blue px-8 py-4 text-center font-black text-white transition hover:bg-blue-700 sm:w-auto">
              Register My Business
            </a>
            <WhatsAppButton label="Chat With BuduTech" className="w-full !bg-white !text-brand-ink hover:!bg-slate-100 sm:w-auto" message="Hello BuduTech, I want to register my business with CAC." />
          </div>
        </Container>
      </section>

      {/* Problem Awareness */}
      <section className="py-20 md:py-28 bg-white text-center">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-black tracking-tight md:text-5xl">
            Still telling yourself, &ldquo;I&apos;ll register it later&rdquo;?
          </h2>
          <div className="mt-10 space-y-6 text-lg leading-8 text-slate-600">
            <p>You may have started small.</p>
            <p>You may have started from your phone.</p>
            <p>You may have started by selling through WhatsApp, Instagram, Facebook or referrals.</p>
            <p className="font-bold text-brand-ink">But if the business is growing, the next step is to formalize it.</p>
            <p>Because one day you may need proper business documentation.</p>
            <p>You may need it for banking, partnerships, applications, contracts or other business opportunities.</p>
            <p>And sometimes, the business name you&apos;ve been using may no longer be available when you finally decide to register.</p>
            <p className="text-xl font-black text-brand-ink">Don&apos;t wait until registration becomes urgent.</p>
          </div>
          <a href="#register" className="mt-12 inline-block rounded-xl bg-brand-ink px-8 py-4 font-black text-white transition hover:opacity-90">
            Start My Registration
          </a>
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-brand-soft py-20 md:py-28">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-black md:text-4xl">Why Formalize Your Business?</h2>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
                  <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand-blue">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-black">{benefit.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Packages / Offers */}
      <section className="py-20 md:py-28 bg-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-black md:text-5xl">Choose the Registration Package That Fits You</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Whether you&apos;re just formalizing your business or you want additional digital business support, choose the option that fits your current needs.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            {/* Regular Package */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10 shadow-soft">
              <h3 className="text-sm font-black uppercase tracking-[.15em] text-slate-500">Regular Package</h3>
              <div className="mt-4 text-4xl font-black text-brand-ink">{regularPrice}</div>
              <ul className="mt-8 space-y-4">
                {["Incorporation / Registration Certificate", "Status Report", "JTB TIN", "VIP Access to Business Grants Alert"].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-brand-blue" size={20} />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#register-regular" className="mt-10 block w-full rounded-xl border-2 border-brand-blue py-3.5 text-center font-black text-brand-blue transition hover:bg-brand-blue hover:text-white">
                Choose Regular
              </a>
            </div>

            {/* Premium Package */}
            <div className="rounded-3xl border-2 border-brand-blue bg-brand-soft p-8 md:p-10 shadow-lg relative">
              <div className="absolute right-6 top-6 rounded-full bg-brand-blue px-3 py-1 text-xs font-black text-white">
                Recommended
              </div>
              <h3 className="text-sm font-black uppercase tracking-[.15em] text-brand-blue">Premium Package</h3>
              <div className="mt-4 text-4xl font-black text-brand-blue">{premiumPrice}</div>
              <p className="mt-4 text-sm font-bold text-slate-700">Includes everything in Regular, plus:</p>
              <ul className="mt-6 space-y-4">
                {["Letterhead", "Google Business Profile Setup"].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-brand-blue" size={20} />
                    <span className="font-bold text-slate-800">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#register-premium" className="mt-10 block w-full rounded-xl bg-brand-blue py-3.5 text-center font-black text-white transition hover:bg-blue-700">
                Choose Premium
              </a>
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-slate-500 max-w-2xl mx-auto">
            Note: The package prices above represent the authoritative current pricing for Business Name registration.
          </p>
        </Container>
      </section>

      {/* Trust */}
      <section className="bg-brand-ink py-20 md:py-28 text-white text-center">
        <Container className="max-w-4xl">
          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            You&apos;re Not Just Paying for a Certificate.<br />
            <span className="text-brand-yellow">You&apos;re Trusting Someone With an Important Part of Your Business.</span>
          </h2>
          <p className="mt-8 text-lg leading-8 text-slate-300">
            BuduTech provides professional assistance, clear communication, and support through the registration process. 
            We ensure your application is properly documented and submitted to the Corporate Affairs Commission.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
              <div className="text-3xl font-black text-brand-yellow">Clear</div>
              <p className="mt-2 text-sm text-slate-300">Transparent processes with no hidden surprises.</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
              <div className="text-3xl font-black text-brand-yellow">Guided</div>
              <p className="mt-2 text-sm text-slate-300">We tell you exactly what you need to provide.</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
              <div className="text-3xl font-black text-brand-yellow">Reliable</div>
              <p className="mt-2 text-sm text-slate-300">Dedicated support via WhatsApp when you need it.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Decision / Form */}
      <section id="register" className="py-20 md:py-28 bg-brand-soft scroll-mt-10">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="mb-3 inline-block rounded-full bg-brand-blue/10 px-4 py-1 text-xs font-black uppercase tracking-wider text-brand-blue">
              Official CAC Onboarding
            </span>
            <h2 className="text-3xl font-black md:text-5xl">Start Your Registration Process</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Enter your contact and business details below, then tap <strong className="text-slate-900">Send WhatsApp Message</strong> to submit your custom registration request directly to our official desk ({site.phone}).
            </p>
          </div>
          <RegistrationForm />
        </Container>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <Container className="max-w-4xl text-center">
          <h2 className="text-3xl font-black">A Simple Registration Process</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="flex flex-col items-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-blue text-2xl font-black text-white">1</div>
              <h3 className="mt-6 font-black">Choose Option</h3>
              <p className="mt-3 text-sm text-slate-600">Select Business Name or Limited Company above.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-blue text-2xl font-black text-white">2</div>
              <h3 className="mt-6 font-black">Send Details</h3>
              <p className="mt-3 text-sm text-slate-600">Provide your information via WhatsApp for review.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-blue text-2xl font-black text-white">3</div>
              <h3 className="mt-6 font-black">Get Registered</h3>
              <p className="mt-3 text-sm text-slate-600">We handle the CAC filing and deliver your documents.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-brand-soft">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-black text-center mb-12">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
                <summary className="flex cursor-pointer items-center justify-between font-black outline-none">
                  {faq.q}
                  <span className="transition group-open:rotate-180">
                    <ChevronDown size={20} />
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 bg-brand-ink text-white text-center">
        <Container className="max-w-3xl">
          <h2 className="text-4xl font-black md:text-5xl">Your Business Has Come This Far.</h2>
          <p className="mt-6 text-xl leading-8 text-slate-300">
            Don&apos;t leave formalization for &ldquo;someday.&rdquo; Take the next step and get your business properly registered.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#register" className="w-full rounded-xl bg-brand-blue px-8 py-4 text-center font-black text-white transition hover:bg-blue-700 sm:w-auto">
              Register My Business
            </a>
            <WhatsAppButton label="Chat With BuduTech" className="w-full !bg-white !text-brand-ink hover:!bg-slate-100 sm:w-auto" message="Hello BuduTech, I'd like to get my business properly registered." />
          </div>
        </Container>
      </section>

      {/* Minimal Footer */}
      <footer className="py-10 bg-slate-50 border-t border-slate-200 text-center">
        <Container>
          <p className="text-sm font-bold text-slate-600">BUDUTECH SERVICES LTD</p>
          <p className="mt-2 text-xs text-slate-500">RC {site.rcNumber}</p>
          <p className="mt-6 text-xs text-slate-400">© {new Date().getFullYear()} BuduTech. All rights reserved.</p>
        </Container>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-slate-200 bg-white p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] md:hidden">
        <a href="#register" className="flex-1 rounded-l-xl bg-brand-blue py-3.5 text-center font-black text-white">Register Now</a>
        <WhatsAppButton label="WhatsApp" className="flex-1 rounded-none rounded-r-xl !py-3.5" message="Hello BuduTech, I'd like to ask a question about CAC registration." />
      </div>
    </>
  );
}

function ChevronDown({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
}
