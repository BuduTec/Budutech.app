import Link from "next/link";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";

export const metadata = { title: "Solutions", description: "Corporate services, digital solutions, practical training and business tools. Establish, digitise, develop and scale with BuduTech." };

const pillars = [
  ["Corporate Services", "Establish", "The formal side, handled. Business Name from ₦34,999, Limited Company from ₦65,000, NGO registration, annual returns and the documents banks and clients ask for. We check first, explain the cost, and file carefully.", "/services", "See corporate services"],
  ["Digital Solutions", "Digitise", "Look as serious as you are. A clean website, professional business email, and simple systems for enquiries, bookings and records. Built so customers can find you, trust you and reach you.", "/services/web-development", "See digital services"],
  ["Academy", "Develop", "Skills you will actually use. Practical AI, digital and business training for founders and teams, taught in plain language and built around real work, not theory.", site.academyUrl, "Visit the Academy"],
  ["Digital Products", "Scale", "Tools built from problems we see every week. Enquiry replies, follow-ups, reminders and records handled by simple automation your team can maintain.", "/services/ai-automation", "See automation"]
];

export default function SolutionsPage() {
  return (
    <><section className="section"><Container>
      <span className="eyebrow">Solutions</span>
      <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight">One business. Four kinds of help.</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Registration is where most clients meet us.</p>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-600">It is rarely where the need ends. A registered business still needs to stay compliant, get online, build skills and put systems in place.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {pillars.map(([title, stage, desc, href, cta], i) => (
          <Link href={href} key={title} className="group rounded-3xl border border-slate-200 p-7 hover:border-brand-blue hover:shadow-soft">
            <div className="text-sm font-black text-brand-blue">0{i + 1} · {stage}</div>
            <h2 className="mt-5 text-2xl font-black">{title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{desc}</p>
            <span className="mt-6 inline-block font-black group-hover:text-brand-blue">{cta} →</span>
          </Link>
        ))}
      </div>
      <p className="mt-10 max-w-3xl text-lg leading-8 text-slate-600">You do not need all four. Start with the one that unblocks you.</p>
    </Container></section><CTA /></>
  );
}
