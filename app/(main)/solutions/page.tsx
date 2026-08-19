import Link from "next/link";
import Container from "@/components/Container";
import CTA from "@/components/CTA";

const solutions = [
  ["Start a Business", "You have an idea and need to turn it into a properly structured business.", "/services"],
  ["Formalise My Business", "You already operate and want better registration, documentation and compliance.", "/services/annual-returns"],
  ["Build My Online Presence", "You need a website, Google presence and a digital foundation customers can trust.", "/services/web-development"],
  ["Expand Internationally", "You want to explore a UK or US company as your business expands.", "/services/uk-company-registration"],
  ["Automate My Business", "You want to remove repetitive work and build smarter workflows with AI and technology.", "/services/ai-automation"]
];

export default function SolutionsPage() {
  return <section className="section"><Container><span className="eyebrow">Solutions</span><h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight">Tell us the business problem. We will help you find the right next step.</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Services tell you what we offer. Solutions help you decide what you actually need.</p><div className="mt-12 grid gap-5 md:grid-cols-2">{solutions.map(([title, desc, href], i) => <Link href={href} key={title} className="group rounded-3xl border border-slate-200 p-7 hover:border-brand-blue hover:shadow-soft"><div className="text-sm font-black text-brand-blue">0{i + 1}</div><h2 className="mt-5 text-2xl font-black">{title}</h2><p className="mt-3 leading-7 text-slate-600">{desc}</p><span className="mt-6 inline-block font-black group-hover:text-brand-blue">Explore →</span></Link>)}</div></Container><CTA /></section>;
}
