"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { site, whatsappUrl } from "@/lib/site";

const links = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Annual Returns", href: "/annual-returns" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-blue text-lg font-black text-white">B</span>
          <span>
            <span className="block text-lg font-black tracking-tight">BUDUTECH</span>
            <span className="block text-[10px] font-bold uppercase tracking-[.22em] text-slate-500">Services LTD</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold text-slate-700 hover:text-brand-blue">{link.label}</Link>
          ))}
          <a href={site.blogUrl} className="text-sm font-semibold text-slate-700 hover:text-brand-blue">Knowledge Hub</a>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold">Contact</Link>
          <a href={whatsappUrl("Hello BuduTech, I would like to discuss a service.")} className="rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-bold text-white hover:opacity-90">Get Started</a>
        </div>

        <button aria-label={open ? "Close menu" : "Open menu"} className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold hover:bg-slate-50">{link.label}</Link>
            ))}
            <a href={site.blogUrl} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold hover:bg-slate-50">Knowledge Hub</a>
            <Link href="/get-started" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-brand-blue px-4 py-3 text-center font-bold text-white">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
