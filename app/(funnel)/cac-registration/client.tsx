"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Star, ArrowRight, Shield, Clock, Users, Building, FileCheck, ChevronDown, X } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";
import { useEffect, useState } from "react";
import { track } from "@/lib/tracking";

const topReviews = [
  { id: 1, name: "Jesse Ekwe", avatar: "J", text: "Thank you so much for helping me with the CAC registration. I truly appreciate the time, effort and guidance you put into making the process smooth and successful." },
  { id: 2, name: "Richard Banigo", avatar: "R", text: "Very excellent service. Fast and reliable." },
  { id: 3, name: "Kingdom Chiamaka", avatar: "K", text: "Won a free CAC registration and got my business registered stress free. Documents were delivered officially via email. Super professional even without payment." },
  { id: 4, name: "Mercy Aaron", avatar: "M", text: "BuduTech Digital Services provided me with quick and reliable services for CAC registration, SMEDAN and other online services. More grease to their elbows." },
  { id: 5, name: "Adeleke Samson Oluwaseun", avatar: "A", text: "Great service, fast CAC registration and good customer relationship." },
  { id: 6, name: "Omolola Elizabeth", avatar: "O", text: "His service is the best ever I have seen and he's very good at what he does." },
];

export default function CACRegistrationClient() {
  const [modalContext, setModalContext] = useState<{ type: "package" | "inquiry"; service?: string; pkg?: string; priceText?: string; } | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    track("ViewContent", {
      content_name: "CAC Registration Landing Page",
      content_category: "Business Registration"
    });

    let scrolled = false;
    const handleScroll = () => {
      if (!scrolled && window.scrollY > window.innerHeight) {
        scrolled = true;
        track("Scroll50Percent");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const timer = setTimeout(() => track("Stayed30Seconds"), 30000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handlePackageClick = (e: React.MouseEvent, service: string, pkg: string, priceText: string) => {
    e.preventDefault();
    setModalContext({ type: "package", service, pkg, priceText });
  };

  const handleInquiryClick = (e: React.MouseEvent, service: string, pkg: string) => {
    e.preventDefault();
    setModalContext({ type: "inquiry", service, pkg });
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalContext) return;

    const emailPart = formData.email ? ` (${formData.email})` : "";
    let message = "";

    if (modalContext.type === "package") {
      const price = Number((modalContext.priceText || "").replace(/[^\d.]/g, ""));
      
      track("PackageSelected", { service: modalContext.service, package: modalContext.pkg, price: modalContext.priceText });
      track("Lead", {
        content_name: "WhatsApp Registration Lead",
        service: modalContext.service,
        package: modalContext.pkg,
        value: Number.isFinite(price) ? price : undefined,
        currency: "NGN",
        lead_name: formData.name,
        lead_email: formData.email
      });
      track("WhatsAppLead", { service: modalContext.service, package: modalContext.pkg, price: modalContext.priceText });

      message = `Hello BuduTech, my name is ${formData.name}${emailPart}. I came from your CAC registration page and I'd like to proceed with my registration.\n\nRegistration type: ${modalContext.service}\nPackage: ${modalContext.pkg} Package (${modalContext.priceText})\n\nPlease confirm the requirements and next steps for me.`;
    } else {
      track("WhatsAppLead", { service: modalContext.service, package: modalContext.pkg, lead_name: formData.name });
      message = `Hello BuduTech, my name is ${formData.name}${emailPart}. I want to make an inquiry about ${modalContext.service || "CAC Registration"}.`;
    }

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    setModalContext(null);
    setFormData({ name: "", email: "" });
  };

  const handleFaqToggle = (e: React.SyntheticEvent<HTMLDetailsElement>, question: string) => {
    if (e.currentTarget.open) {
      track("FAQOpened", { question });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-brand-blue/20">
      {/* Topbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue font-black text-white shadow-sm">
              B
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-black text-brand-ink">BUDUTECH SERVICES LTD</div>
              <div className="text-xs font-semibold text-slate-500">RC 9626592</div>
            </div>
          </Link>
          <a
            href="#"
            onClick={(e) => handleInquiryClick(e, "CAC Registration", "General Inquiry")}
            className="rounded-full bg-brand-blue px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-blue/90 hover:shadow-md"
          >
            WhatsApp Us
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main id="top">
        <section className="relative overflow-hidden bg-white pb-20 pt-16 sm:pb-24 sm:pt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
              <div className="max-w-2xl">
                <span className="mb-4 inline-block rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold tracking-widest text-slate-600">
                  CAC REGISTRATION • NATIONWIDE SERVICE
                </span>
                <h1 className="mb-6 text-4xl font-black leading-tight text-brand-ink sm:text-5xl lg:text-6xl">
                  Make Your Business Official. Build Something People Can Trust.
                </h1>
                <p className="mb-8 text-lg leading-relaxed text-slate-600">
                  Register your Business Name, Limited Liability Company, NGO, Church or Association with professional guidance from start to finish.
                </p>
                <div className="mb-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#packages"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-8 py-4 text-center font-bold text-white transition-colors hover:bg-brand-blue/90"
                  >
                    Choose My Registration <ArrowRight className="h-5 w-5" />
                  </a>
                  <a
                    href="#how"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 px-8 py-4 text-center font-bold text-brand-ink transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    How it works
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
                  <span className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" /> Transparent Process
                  </span>
                  <span className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" /> Professional Support
                  </span>
                  <span className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" /> Nationwide Service
                  </span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
                <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-2xl ring-1 ring-slate-200">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src="/founder.jpg"
                      alt="Emmanuel Buduka, founder of BuduTech Services LTD"
                      fill
                      className="object-cover"
                      priority
                      unoptimized
                    />
                  </div>
                  <div className="bg-white p-6">
                    <strong className="block text-lg font-black text-brand-ink">BuduTech Services LTD</strong>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Helping entrepreneurs and organisations formalise their operations with clarity and confidence.
                    </p>
                    <a href="#reviews" className="mt-4 inline-block text-sm font-bold text-brand-blue hover:underline">
                      See Google reviews ↓
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What are you registering? */}
        <section className="bg-slate-50 py-20 sm:py-32" id="packages">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="mb-3 inline-block font-bold tracking-widest text-slate-500">START HERE</span>
              <h2 className="text-3xl font-black text-brand-ink sm:text-4xl">What are you registering?</h2>
              <p className="mt-4 text-lg text-slate-600">
                Choose the option that matches what you&apos;re trying to formalise. If you&apos;re not sure, talk to us first.
              </p>
            </div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Card 1 */}
              <div className="flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-brand-blue">
                  <Building className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-brand-ink">Business Name</h3>
                <p className="mt-3 flex-grow text-sm leading-relaxed text-slate-600">
                  For entrepreneurs who want to formalise a business and build a professional identity.
                </p>
                <div className="mt-6 border-t border-slate-100 pt-6">
                  <div className="mb-4 text-sm text-slate-500">
                    From <strong className="text-lg text-brand-ink">₦34,999</strong>
                  </div>
                  <a
                    href="#basic-business"
                    className="block w-full rounded-xl bg-slate-100 py-3 text-center font-bold text-brand-ink transition-colors hover:bg-slate-200"
                  >
                    View Packages →
                  </a>
                </div>
              </div>

              {/* Card 2 */}
              <div className="relative flex flex-col rounded-3xl bg-brand-ink p-8 shadow-xl ring-1 ring-brand-ink transition-shadow hover:shadow-2xl">
                <div className="absolute -top-4 right-8 rounded-full bg-brand-blue px-4 py-1 text-xs font-black tracking-wider text-white">
                  POPULAR
                </div>
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Shield className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-white">Limited Liability Company</h3>
                <p className="mt-3 flex-grow text-sm leading-relaxed text-slate-300">
                  For businesses ready to operate with a more formal corporate structure.
                </p>
                <div className="mt-6 border-t border-white/10 pt-6">
                  <div className="mb-4 text-sm text-slate-300">
                    From <strong className="text-lg text-white">₦65,000</strong>
                  </div>
                  <a
                    href="#basic-company"
                    className="block w-full rounded-xl bg-white py-3 text-center font-bold text-brand-ink transition-colors hover:bg-slate-100"
                  >
                    View Packages →
                  </a>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-brand-blue">
                  <Users className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-brand-ink">NGO / Church / Association</h3>
                <p className="mt-3 flex-grow text-sm leading-relaxed text-slate-600">
                  Registration support for organisations seeking an Incorporated Trustees structure.
                </p>
                <div className="mt-6 border-t border-slate-100 pt-6">
                  <div className="mb-4 text-sm text-slate-500">
                    From <strong className="text-lg text-brand-ink">₦130,000</strong>
                  </div>
                  <a
                    href="#basic-ngo"
                    className="block w-full rounded-xl bg-slate-100 py-3 text-center font-bold text-brand-ink transition-colors hover:bg-slate-200"
                  >
                    View Packages →
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-3xl bg-brand-blue/5 p-8 text-center ring-1 ring-brand-blue/10">
              <strong className="block text-lg font-bold text-brand-ink">Not sure which one you need?</strong>
              <span className="mt-2 block text-slate-600">Tell us what you&apos;re trying to do and we&apos;ll guide you.</span>
              <a
                href="#"
                onClick={(e) => handleInquiryClick(e, "CAC Registration", "Consultation")}
                className="mt-6 inline-block font-bold text-brand-blue hover:underline"
              >
                Talk to BuduTech →
              </a>
            </div>
          </div>
        </section>

        {/* Pricing Blocks */}
        <section className="bg-white py-20 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="mb-3 inline-block font-bold tracking-widest text-slate-500">PACKAGES & PRICING</span>
              <h2 className="text-3xl font-black text-brand-ink sm:text-4xl">Choose the level of support you need.</h2>
              <p className="mt-4 text-lg text-slate-600">Current package details and timelines are shown below.</p>
            </div>

            <div className="mx-auto mt-20 max-w-5xl space-y-24">
              {/* Business Name Packages */}
              <div id="basic-business">
                <div className="mb-10 text-center sm:text-left">
                  <h3 className="text-2xl font-black text-brand-ink">Business Name Registration</h3>
                  <p className="mt-2 text-slate-600">Delivery: within 24 hours after Name Reservation Approval</p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-8 ring-1 ring-slate-200">
                    <h4 className="text-lg font-bold text-brand-ink">Basic Package</h4>
                    <div className="mt-4 text-4xl font-black text-brand-ink">₦34,999</div>
                    <ul className="mt-8 space-y-4 text-sm text-slate-600">
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Business Name Registration</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> CAC Certificate of Registration</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Certified Status Report</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Tax Identification Number (TIN)</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Business Grants Alert Access</li>
                    </ul>
                    <a
                      href="#"
                      onClick={(e) => handlePackageClick(e, "Business Name", "Basic", "₦34,999")}
                      className="mt-10 block w-full rounded-xl border-2 border-slate-200 py-4 text-center font-bold text-brand-ink transition-colors hover:bg-slate-50"
                    >
                      Choose Basic →
                    </a>
                  </div>
                  <div className="relative rounded-3xl bg-slate-900 p-8 text-white shadow-2xl ring-1 ring-slate-900">
                    <div className="absolute -top-4 right-8 rounded-full bg-brand-blue px-4 py-1 text-xs font-black tracking-wider">
                      RECOMMENDED
                    </div>
                    <h4 className="text-lg font-bold">Premium Package</h4>
                    <div className="mt-4 text-4xl font-black">₦45,000</div>
                    <p className="mt-8 text-sm font-semibold text-brand-blue">Everything in Basic, plus:</p>
                    <ul className="mt-4 space-y-4 text-sm text-slate-300">
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Google Business Profile Setup & Optimization</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Professional Business Letterhead Design</li>
                    </ul>
                    <a
                      href="#"
                      onClick={(e) => handlePackageClick(e, "Business Name", "Premium", "₦45,000")}
                      className="mt-10 block w-full rounded-xl bg-brand-blue py-4 text-center font-bold text-white transition-colors hover:bg-brand-blue/90"
                    >
                      Choose Premium →
                    </a>
                  </div>
                </div>
              </div>

              {/* LLC Packages */}
              <div id="basic-company">
                <div className="mb-10 text-center sm:text-left">
                  <h3 className="text-2xl font-black text-brand-ink">Limited Liability Company</h3>
                  <p className="mt-2 text-slate-600">Delivery: within 48 hours</p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-8 ring-1 ring-slate-200">
                    <h4 className="text-lg font-bold text-brand-ink">Basic Package</h4>
                    <div className="mt-4 text-4xl font-black text-brand-ink">₦65,000</div>
                    <ul className="mt-8 space-y-4 text-sm text-slate-600">
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Certificate of Incorporation</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Certified Status Report</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Memorandum & Articles of Association</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Tax Identification Number (TIN)</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Business Grants Alert Access</li>
                    </ul>
                    <a
                      href="#"
                      onClick={(e) => handlePackageClick(e, "Limited Liability Company", "Basic", "₦65,000")}
                      className="mt-10 block w-full rounded-xl border-2 border-slate-200 py-4 text-center font-bold text-brand-ink transition-colors hover:bg-slate-50"
                    >
                      Choose Basic →
                    </a>
                  </div>
                  <div className="relative rounded-3xl bg-slate-900 p-8 text-white shadow-2xl ring-1 ring-slate-900">
                    <div className="absolute -top-4 right-8 rounded-full bg-brand-blue px-4 py-1 text-xs font-black tracking-wider">
                      RECOMMENDED
                    </div>
                    <h4 className="text-lg font-bold">Premium Package</h4>
                    <div className="mt-4 text-4xl font-black">₦84,999</div>
                    <p className="mt-8 text-sm font-semibold text-brand-blue">Everything in Basic, plus:</p>
                    <ul className="mt-4 space-y-4 text-sm text-slate-300">
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Google Business Profile Setup & Optimization</li>
                      <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Professional Business Letterhead Design</li>
                    </ul>
                    <a
                      href="#"
                      onClick={(e) => handlePackageClick(e, "Limited Liability Company", "Premium", "₦84,999")}
                      className="mt-10 block w-full rounded-xl bg-brand-blue py-4 text-center font-bold text-white transition-colors hover:bg-brand-blue/90"
                    >
                      Choose Premium →
                    </a>
                  </div>
                </div>
              </div>

              {/* NGO Packages */}
              <div id="basic-ngo">
                <div className="mb-10 text-center sm:text-left">
                  <h3 className="text-2xl font-black text-brand-ink">NGO / Church / Association</h3>
                  <p className="mt-2 text-slate-600">Delivery: 30–90 working days</p>
                </div>
                
                <div className="grid gap-12 lg:grid-cols-12 items-start">
                  <div className="lg:col-span-7">
                    <div className="grid gap-8 sm:grid-cols-2">
                      <div className="rounded-3xl bg-white p-8 ring-1 ring-slate-200">
                        <h4 className="text-lg font-bold text-brand-ink">Basic Package</h4>
                        <div className="mt-4 text-4xl font-black text-brand-ink">₦130,000</div>
                        <ul className="mt-8 space-y-4 text-sm text-slate-600">
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Name Availability Search</li>
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> CAC Registration Processing</li>
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Certificate of Incorporation</li>
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Certified Constitution & Trustees</li>
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> TIN & Newspaper Publication</li>
                        </ul>
                        <a
                          href="#"
                          onClick={(e) => handlePackageClick(e, "NGO / Incorporated Trustees", "Basic", "₦130,000")}
                          className="mt-10 block w-full rounded-xl border-2 border-slate-200 py-4 text-center font-bold text-brand-ink transition-colors hover:bg-slate-50"
                        >
                          Choose Basic →
                        </a>
                      </div>
                      <div className="relative rounded-3xl bg-slate-900 p-8 text-white shadow-2xl ring-1 ring-slate-900">
                        <div className="absolute -top-4 right-8 rounded-full bg-brand-blue px-4 py-1 text-xs font-black tracking-wider">
                          RECOMMENDED
                        </div>
                        <h4 className="text-lg font-bold">Premium Package</h4>
                        <div className="mt-4 text-4xl font-black">₦180,000</div>
                        <p className="mt-8 text-sm font-semibold text-brand-blue">Everything in Basic, plus:</p>
                        <ul className="mt-4 space-y-4 text-sm text-slate-300">
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Professional NGO Letterhead Design</li>
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Google Business Profile Setup</li>
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> Basic Digital Presence Consultation</li>
                          <li className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-brand-blue" /> SCUML Certificate</li>
                        </ul>
                        <a
                          href="#"
                          onClick={(e) => handlePackageClick(e, "NGO / Incorporated Trustees", "Premium", "₦180,000")}
                          className="mt-10 block w-full rounded-xl bg-brand-blue py-4 text-center font-bold text-white transition-colors hover:bg-brand-blue/90"
                        >
                          Choose Premium →
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-5 relative order-first lg:order-last">
                    <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">
                      <Image 
                        src="/IMG-20260813-WA0006.jpg" 
                        alt="BuduTech NGO Registration Pricing Flier" 
                        width={600} 
                        height={800} 
                        className="w-full h-auto object-cover"
                        referrerPolicy="no-referrer"
                        unoptimized
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="bg-slate-50 py-20 sm:py-32" id="how">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <span className="mb-3 inline-block font-bold tracking-widest text-slate-500">SIMPLE PROCESS</span>
              <h2 className="text-3xl font-black text-brand-ink sm:text-4xl">From &quot;I want to register&quot; to &quot;It&apos;s official.&quot;</h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { num: "01", title: "Choose", desc: "Select your registration type and package." },
                { num: "02", title: "Chat", desc: "Continue to WhatsApp with a pre-filled message." },
                { num: "03", title: "Submit", desc: "Receive guidance on the information and documents required." },
                { num: "04", title: "Process", desc: "We guide your registration and keep you updated." },
              ].map((step, i) => (
                <div key={i} className="relative rounded-3xl bg-white p-8 ring-1 ring-slate-200">
                  <div className="mb-6 text-5xl font-black text-slate-100">{step.num}</div>
                  <h3 className="text-xl font-bold text-brand-ink">{step.title}</h3>
                  <p className="mt-3 text-slate-600">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof Section */}
        <section className="bg-brand-ink py-20 text-white sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="mb-3 inline-block font-bold tracking-widest text-brand-blue">WHY BUDUTECH</span>
                <h2 className="text-3xl font-black sm:text-4xl">Real business registration support, backed by real proof.</h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-300">
                  BuduTech Services LTD helps entrepreneurs and organisations formalise their businesses with professional guidance from registration through documentation.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-slate-300">
                  We are a CAC-registered company and have served 50+ clients over 3+ years. When you work with us, you know exactly who is handling your registration.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <div className="text-2xl font-black text-white">RC 9626592</div>
                  <div className="mt-2 text-sm text-slate-400">Official CAC company registration</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <div className="text-2xl font-black text-white">50+</div>
                  <div className="mt-2 text-sm text-slate-400">Clients served</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <div className="text-2xl font-black text-white">3+ Years</div>
                  <div className="mt-2 text-sm text-slate-400">Experience serving entrepreneurs</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <div className="text-2xl font-black text-white">4.7 ★</div>
                  <div className="mt-2 text-sm text-slate-400">20 reviews on Google Business</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="bg-slate-50 py-20 sm:py-32" id="reviews">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <span className="mb-3 inline-block font-bold tracking-widest text-slate-500">GOOGLE REVIEWS</span>
              <h2 className="text-3xl font-black text-brand-ink sm:text-4xl">What clients say about BUDUTECH</h2>
              <p className="mt-4 text-lg text-slate-600">Our Google Business Profile currently has 20 reviews with a 4.7 average rating.</p>
            </div>

            <div className="mb-12 flex flex-col justify-between gap-6 rounded-3xl bg-white p-8 ring-1 ring-slate-200 md:flex-row md:items-center">
              <div className="flex gap-8">
                <div>
                  <div className="text-4xl font-black text-brand-ink">4.7</div>
                  <div className="mt-1 text-sm text-slate-500">Average rating</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-brand-ink">20</div>
                  <div className="mt-1 text-sm text-slate-500">Google reviews</div>
                </div>
              </div>
              <div className="flex gap-4">
                <a
                  href="https://g.page/r/CZvbDAseY6mOEBM"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("ViewGoogleReviews")}
                  className="rounded-xl border-2 border-slate-200 px-6 py-3 font-bold text-brand-ink transition-colors hover:bg-slate-50"
                >
                  View all Reviews
                </a>
                <a
                  href="https://g.page/r/CZvbDAseY6mOEBM/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("LeaveGoogleReview")}
                  className="hidden rounded-xl bg-brand-blue px-6 py-3 font-bold text-white transition-colors hover:bg-brand-blue/90 sm:block"
                >
                  Leave a Review
                </a>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {topReviews.map((review) => (
                <div key={review.id} className="flex flex-col rounded-3xl bg-white p-8 ring-1 ring-slate-200">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 font-bold text-brand-ink">
                      {review.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-brand-ink">{review.name}</div>
                      <div className="mt-1 flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">&quot;{review.text}&quot;</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white py-20 sm:py-32" id="faq">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <span className="mb-3 inline-block font-bold tracking-widest text-slate-500">QUESTIONS</span>
              <h2 className="text-3xl font-black text-brand-ink sm:text-4xl">Frequently asked questions</h2>
              <p className="mt-4 text-lg text-slate-600">Answering the questions that usually slow people down on WhatsApp.</p>
            </div>

            <div className="space-y-4">
              {[
                { q: "Can I register my business from anywhere in Nigeria?", a: "Yes. BuduTech provides nationwide registration support, so you can begin the process remotely." },
                { q: "Do I need to visit your office?", a: "No. You can contact us on WhatsApp and we'll guide you through the process and requirements." },
                { q: "How do I know which type of registration is right for me?", a: "If you're unsure whether you need a Business Name, Limited Liability Company or another structure, tell us what you're trying to achieve and we'll guide you." },
                { q: "What happens if my preferred business name isn't available?", a: "We'll guide you through selecting another suitable name and proceeding with the registration." },
                { q: "What is included in the ₦34,999 Business Name Basic Package?", a: "Business Name Registration, CAC Certificate of Registration, Certified Status Report, TIN and Business Grants Alert Access." },
                { q: "What additional benefits come with the ₦45,000 Business Name Premium Package?", a: "Everything in Basic, plus Google Business Profile Setup & Optimization and Professional Business Letterhead Design." },
                { q: "How quickly can my Business Name registration be completed?", a: "The package states delivery within 24 hours after Name Reservation Approval." },
                { q: "What is included in the ₦65,000 Limited Company Basic Package?", a: "Certificate of Incorporation, Certified Status Report, MEMART, TIN and Business Grants Alert Access." },
                { q: "What additional benefits come with the ₦84,999 Limited Company Premium Package?", a: "Everything in Basic, plus Google Business Profile Setup & Optimization and Professional Business Letterhead Design." },
                { q: "How quickly can my Limited Liability Company registration be delivered?", a: "The package states delivery within 48 hours." },
                { q: "Can BuduTech help register an NGO, Church or Association?", a: "Yes. BuduTech offers registration support for NGOs, churches and associations under the Incorporated Trustees category." },
                { q: "How long does NGO registration take?", a: "The stated delivery period for this package is 30–90 working days." },
                { q: "What happens after I choose a package?", a: "You'll be taken to WhatsApp with a message that identifies your registration type and selected package, so our team can continue from there." },
                { q: "Do I need to know all the requirements before contacting BuduTech?", a: "No. Tell us what you want to register and we'll guide you through the relevant requirements." },
                { q: "Can I ask questions before making payment?", a: "Yes. You can speak with BuduTech about the service and requirements before proceeding." },
                { q: "What happens after I make payment?", a: "You'll be guided through the information and documentation required for your selected registration, after which processing can proceed." },
                { q: "How do I know BuduTech is a real business?", a: "BuduTech Services LTD is a registered company, RC 9626592." },
              ].map((faq, i) => (
                <details key={i} onToggle={(e) => handleFaqToggle(e, faq.q)} className="group rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200 transition-shadow hover:shadow-md [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-brand-ink outline-none">
                    {faq.q}
                    <span className="ml-6 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-slate-200 transition-transform group-open:rotate-180">
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    </span>
                  </summary>
                  <p className="mt-4 text-slate-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer minimal */}
      <footer className="border-t border-slate-200 bg-white py-12 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} BuduTech Services LTD (RC 9626592). All rights reserved.</p>
      </footer>

      {/* Name/Email Capture Modal */}
      {modalContext && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md animate-in fade-in zoom-in-95 duration-200 rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              onClick={() => setModalContext(null)}
              className="absolute right-6 top-6 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6">
              <h3 className="text-2xl font-black text-brand-ink">Who are we speaking with?</h3>
              <p className="mt-2 text-sm text-slate-600">
                {modalContext.type === "package"
                  ? `You selected the ${modalContext.service} ${modalContext.pkg} Package. Enter your details to continue to WhatsApp.`
                  : "Let us know your name before we chat on WhatsApp."}
              </p>
            </div>

            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-bold text-slate-700">
                  Full Name <span className="text-brand-blue">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-bold text-slate-700">
                  Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  placeholder="e.g. john@example.com"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-brand-blue py-4 text-center font-bold text-white transition-colors hover:bg-brand-blue/90"
                >
                  Continue to WhatsApp →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
