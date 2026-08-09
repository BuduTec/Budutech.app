"use client";

import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { site, whatsappUrl } from "@/lib/site";

const links = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-ink/95 text-white shadow-lg backdrop-blur">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-blue text-lg font-black text-white">B</span>
          <span>
            <span className="block text-lg font-black tracking-tight text-white">BUDUTECH</span>
            <span className="block text-[10px] font-bold uppercase tracking-[.22em] text-slate-400">Services LTD</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold text-slate-200 transition hover:text-brand-yellow">{link.label}</Link>
          ))}
          <a href={site.blogUrl} className="text-sm font-semibold text-slate-200 transition hover:text-brand-yellow">Knowledge Hub</a>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-bold text-white transition hover:border-brand-yellow hover:text-brand-yellow">Contact</Link>
          <a href={whatsappUrl("Hello BuduTech, I would like to discuss a service.")} className="rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-bold text-white hover:opacity-90">Get Started</a>
        </div>

        <button aria-label={open ? "Close menu" : "Open menu"} className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-brand-ink lg:hidden">
          <div className="container flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold text-slate-200 hover:bg-white/10 hover:text-white">{link.label}</Link>
            ))}
            <a href={site.blogUrl} className="rounded-xl px-3 py-3 font-semibold text-slate-200 hover:bg-white/10 hover:text-white">Knowledge Hub</a>
            <Link href="/contact" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-brand-blue px-4 py-3 text-center font-bold text-white">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
