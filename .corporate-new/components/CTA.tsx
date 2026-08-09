import Link from "next/link";
import Container from "./Container";
import WhatsAppButton from "./WhatsAppButton";

export default function CTA() {
  return (
    <section className="section">
      <Container>
        <div className="overflow-hidden rounded-3xl bg-brand-blue px-7 py-12 text-white md:px-14 md:py-16">
          <div className="max-w-3xl">
            <span className="eyebrow text-white/80">Start properly</span>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">Your business deserves more than a certificate.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-blue-50">
              Whether you are starting in Nigeria, expanding to the UK or USA, or building the technology behind your business, BuduTech can help you take the next step.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/get-started" className="rounded-xl bg-white px-6 py-3 text-center font-black text-brand-blue">Get Started</Link>
              <WhatsAppButton message="Hello BuduTech, I want help deciding the right service for my business." />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
