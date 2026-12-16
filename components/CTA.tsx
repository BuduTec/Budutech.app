import Link from "next/link";
import Container from "./Container";
import WhatsAppButton from "./WhatsAppButton";

export default function CTA() {
  return (
    <section className="section">
      <Container>
        <div className="overflow-hidden rounded-3xl bg-brand-blue px-7 py-12 text-white md:px-14 md:py-16">
          <div className="max-w-3xl">
            <span className="eyebrow text-white/80">Next step</span>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">Tell us where your business is. We will tell you the next step.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-blue-50">
              Starting out, fixing compliance, getting online, or building better systems. Start with one honest conversation.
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
