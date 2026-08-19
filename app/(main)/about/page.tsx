import Container from "@/components/Container";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";

export const metadata = { title: "About BuduTech", description: "Learn about BuduTech Services LTD and the business infrastructure we provide." };

export default function AboutPage() {
  return <><section className="section bg-brand-soft"><Container><span className="eyebrow">About BuduTech</span><h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight">We help businesses become official, visible and ready to grow.</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{site.description}</p></Container></section><section className="section"><Container className="grid gap-12 lg:grid-cols-2"><div><h2 className="text-3xl font-black">Beyond registration.</h2><p className="mt-5 leading-8 text-slate-600">BuduTech was built around a simple idea: business owners should not have to navigate registration, compliance and technology as disconnected problems. We bring practical services together so entrepreneurs can move from idea to formal business and from formal business to growth.</p></div><div><h2 className="text-3xl font-black">Our direction.</h2><p className="mt-5 leading-8 text-slate-600">We are building a technology-enabled business services company serving entrepreneurs across Nigeria and internationally, with a growing focus on digital infrastructure, AI and automation.</p></div></Container></section><CTA /></>;
}
