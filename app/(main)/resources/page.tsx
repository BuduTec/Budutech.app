import Container from "@/components/Container";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata = { title: "Resources", description: "BuduTech business guides, tools, FAQs and knowledge resources." };

export default function ResourcesPage() {
  return <section className="section"><Container><span className="eyebrow">Resources</span><h1 className="mt-3 text-5xl font-black tracking-tight">Learn before you buy. Build while you learn.</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Our resources are designed to help founders make better business decisions.</p><div className="mt-12 grid gap-5 md:grid-cols-3"><a href={site.blogUrl} className="rounded-2xl border border-slate-200 p-7 hover:border-brand-blue"><h2 className="text-xl font-black">Knowledge Hub</h2><p className="mt-3 leading-7 text-slate-600">Read practical articles on registration, compliance, business and technology.</p><span className="mt-6 inline-block font-black text-brand-blue">Visit blog →</span></a><Link href="/get-started" className="rounded-2xl border border-slate-200 p-7 hover:border-brand-blue"><h2 className="text-xl font-black">Start Here</h2><p className="mt-3 leading-7 text-slate-600">Not sure which service you need? Tell us what you are trying to achieve.</p><span className="mt-6 inline-block font-black text-brand-blue">Get guidance →</span></Link><Link href="/contact" className="rounded-2xl border border-slate-200 p-7 hover:border-brand-blue"><h2 className="text-xl font-black">Consultation</h2><p className="mt-3 leading-7 text-slate-600">Discuss a more complex business registration, digital or technology need.</p><span className="mt-6 inline-block font-black text-brand-blue">Contact us →</span></Link></div></Container></section>;
}
