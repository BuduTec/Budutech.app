import Container from "@/components/Container";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/lib/site";

export const metadata = { title: "Contact", description: "Contact BuduTech Services LTD for business registration, compliance, digital and technology services." };

export default function ContactPage() {
  return <section className="section"><Container><div className="grid gap-12 lg:grid-cols-2"><div><span className="eyebrow">Contact</span><h1 className="mt-3 text-5xl font-black tracking-tight">Talk to a person.</h1><p className="mt-5 text-lg leading-8 text-slate-600">Message us and someone who knows the work will reply. WhatsApp is fastest. Email is best for documents and detailed questions.</p><div className="mt-8"><WhatsAppButton message="Hello BuduTech, I would like to make an enquiry." /></div></div><div className="rounded-3xl bg-brand-ink p-8 text-white"><h2 className="text-2xl font-black">BuduTech Services LTD</h2><div className="mt-7 space-y-5 text-slate-300"><p><strong className="text-white">Email:</strong> {site.email}</p><p><strong className="text-white">Phone:</strong> {site.phone}</p><p><strong className="text-white">Registration:</strong> RC {site.rcNumber}</p><p><strong className="text-white">Compliance:</strong> {site.complianceEmail}</p><p><strong className="text-white">Based in:</strong> {site.location}</p><p>We work with clients across Nigeria and beyond.</p></div></div></div></Container></section>;
}
