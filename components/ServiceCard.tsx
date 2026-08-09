import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";
import type { Service } from "@/data/services";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{service.category}</span>
        <Globe2 size={18} className="text-brand-blue" />
      </div>
      <h3 className="text-xl font-black tracking-tight">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
      <div className="mt-6 flex items-center justify-between gap-4">
        <span className="text-sm font-bold text-brand-blue">{service.price || "Let's discuss"}</span>
        <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-1 text-sm font-black">
          Explore <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
