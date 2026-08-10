import Link from "next/link";

export default function FounderSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-10 overflow-hidden rounded-[2rem] border border-black/10 bg-black/[0.03] p-7 sm:p-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-blue">Meet the Founder</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Elu Buduka Emmanuel</h2>
          <p className="mt-2 font-bold text-black/60">Founder, BuduTech Services LTD</p>
        </div>
        <div>
          <p className="text-lg leading-8 text-black/75">BuduTech was built to make business registration and digital business services easier for entrepreneurs and organisations. I help business owners understand what they need, get the right documents and take the next step with confidence.</p>
          <Link href="/about" className="mt-7 inline-flex rounded-xl bg-brand-blue px-6 py-3 font-black text-white">Meet Emmanuel</Link>
        </div>
      </div>
    </section>
  );
}
