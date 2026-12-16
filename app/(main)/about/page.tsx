import Container from "@/components/Container";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";

export const metadata = { title: "About BuduTech", description: "BuduTech Services LTD helps Nigerian businesses establish, digitise, develop and scale. Based in Port Harcourt, Rivers State." };

const stages = [
  ["Establish", "Register properly. Business name, limited company or NGO, and know exactly what you own."],
  ["Digitise", "Get found and get organised. A website, business email and tools that replace the notebook."],
  ["Develop", "Build the skills. Practical training for you and your team, taught in plain language."],
  ["Scale", "Grow without the chaos. Automation and products that handle the repeat work."]
];

export default function AboutPage() {
  return (
    <>
      <section className="section bg-brand-soft"><Container>
        <span className="eyebrow">About BuduTech</span>
        <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight">We started BuduTech because good businesses were getting stuck on paper.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">Founders were doing the hard part. Finding customers. Delivering the work.</p>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">Then a missing certificate or an unfiled return would stop everything. A bank asks for documents. A client asks for proof. The opportunity moves on.</p>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">We built BuduTech to handle that side properly, and to stay useful long after registration.</p>
      </Container></section>

      <section className="section"><Container>
        <h2 className="text-3xl font-black">What we believe</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {["Formal is not the same as complicated.", "Advice should come before invoices.", "A small business deserves the same care as a big one."].map((line) => (
            <div key={line} className="rounded-2xl border border-slate-200 p-7"><p className="text-lg font-black leading-7">{line}</p></div>
          ))}
        </div>

        <h2 className="mt-16 text-3xl font-black">How we work</h2>
        <p className="mt-4 max-w-3xl leading-8 text-slate-600">Four stages. Start where you are. You do not need all four at once.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {stages.map(([title, text], i) => (
            <div key={title} className="rounded-2xl border border-slate-200 p-7">
              <div className="text-sm font-black text-brand-blue">0{i + 1}</div>
              <h3 className="mt-4 text-xl font-black">{title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black">Who we are</h2>
            <p className="mt-5 leading-8 text-slate-600">BuduTech Services LTD is registered in Nigeria, RC {site.rcNumber}.</p>
            <p className="mt-3 leading-8 text-slate-600">We are based in {site.location}, and work with clients wherever they are.</p>
            <p className="mt-3 leading-8 text-slate-600">BuduTech was founded by {site.founder}, a business registration consultant, AI and digital skills educator, and technology entrepreneur.</p>
          </div>
          <div>
            <h2 className="text-3xl font-black">Our mission</h2>
            <p className="mt-5 leading-8 text-slate-600">To help entrepreneurs and organisations build stronger businesses through accessible corporate services, practical technology and relevant knowledge.</p>
            <p className="mt-3 leading-8 text-slate-600">Registration is where most clients meet us. It is rarely where the need ends.</p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-black">Why this matters</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">A formal business can open doors an informal one cannot.</p>
          <p className="mt-3 max-w-3xl leading-8 text-slate-600">A corporate bank account. A contract with a serious client. A tender. A grant application. Each one asks for documents first.</p>
          <p className="mt-3 max-w-3xl leading-8 text-slate-600">Our work is to make sure those documents exist, are correct, and stay up to date. Then to help you get online, build skills and put systems in place, so growth does not depend on memory and notebooks.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[["Establish", "Proper registration and compliance from day one."], ["Digitise and develop", "Websites, email, tools and practical training."], ["Scale", "Automation and products for the repeat work."]].map(([t,d]) => (
              <div key={t} className="rounded-2xl border border-slate-200 p-7"><h3 className="font-black">{t}</h3><p className="mt-2 leading-7 text-slate-600">{d}</p></div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl leading-8 text-slate-600">Questions about registration or compliance? Email {site.email}. For annual returns and status checks, {site.complianceEmail}.</p>
        </div>
      </Container></section>
      <CTA />
    </>
  );
}
