import Link from "next/link";
import { site } from "@/lib/site";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-ink text-white">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/budutech-logo-lockup-white-480.png" alt="BuduTech Services LTD, RC 9626592" width={480} height={85} className="mb-5 h-12 w-auto max-w-[240px] object-contain" />
            <p className="max-w-sm text-sm leading-7 text-slate-300">{site.description}</p>
            <p className="mt-5 text-sm font-semibold text-slate-300">RC {site.rcNumber} · {site.location}</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">BuduTech is an independent private company. We are not CAC or any government agency.</p>
          </div>
          <div>
            <h3 className="mb-4 font-bold">Services</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <Link className="block hover:text-white" href="/services">All Services</Link>
              <Link className="block hover:text-white" href="/services/business-name-registration">Nigeria Registration</Link>
              <Link className="block hover:text-white" href="/services/uk-company-registration">UK Company Registration</Link>
              <Link className="block hover:text-white" href="/services/us-llc-registration">US LLC Registration</Link>
              <Link className="block hover:text-white" href="/services/ai-automation">AI Automation</Link>
            </div>
          </div>
          <div>
            <h3 className="mb-4 font-bold">Company</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <Link className="block hover:text-white" href="/about">About BuduTech</Link>
              <Link className="block hover:text-white" href="/solutions">Solutions</Link>
              <Link className="block hover:text-white" href="/contact">Contact</Link>
              <Link className="block hover:text-white" href="/privacy">Privacy</Link>
              <Link className="block hover:text-white" href="/terms">Terms</Link>
            </div>
          </div>
          <div>
            <h3 className="mb-4 font-bold">Resources</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <a className="block hover:text-white" href={site.blogUrl}>Knowledge Hub</a>
              <a className="block hover:text-white" href={site.academyUrl}>Academy</a>
              <Link className="block hover:text-white" href="/resources">Business Resources</Link>
              <Link className="block hover:text-white" href="/annual-returns">CAC Annual Returns Guide</Link>
              <a className="block hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="block hover:text-white" href={`mailto:${site.complianceEmail}`}>{site.complianceEmail}</a>
              <a className="block hover:text-white" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Establish • Digitise • Develop • Scale</p>
        </div>
      </Container>
    </footer>
  );
}
