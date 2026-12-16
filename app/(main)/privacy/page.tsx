import Container from "@/components/Container";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy Policy", description: "How BuduTech Services LTD collects, uses and protects your information." };

const sections: [string, string[]][] = [
  ["Who we are", ["BuduTech Services LTD is a private company registered in Nigeria, RC 9626592.", "We are based in Port Harcourt, Rivers State, and work with clients across Nigeria and beyond.", "We are not the Corporate Affairs Commission (CAC) or any government agency."]],
  ["What we collect", ["Contact details you share with us, such as your name, phone number and email address.", "Business information needed for your service, such as proposed business names, director or trustee details, and documents you send us for a filing.", "Basic website information, such as pages visited, where analytics tools are in use."]],
  ["Why we collect it", ["To reply to your enquiry and explain your options.", "To prepare and process the service you asked for, including filings with the relevant authority.", "To keep records of work done, payments and documents issued to you."]],
  ["What we never do", ["We do not sell your personal data.", "We never ask for your CAC portal password or your bank password. Do not send them to anyone claiming to be BuduTech.", "We do not use your documents for any purpose outside the service you requested, except where the law requires it."]],
  ["Who sees your information", ["Only the people working on your service.", "Where a filing requires it, the relevant authority receives the information needed for that filing. For example, CAC receives the details submitted for a registration.", "We share the minimum needed, and only for the work you approved."]],
  ["How long we keep it", ["We keep service records for as long as needed to support you, meet legal obligations, and resolve questions about work already done.", "You may ask us what we hold about you, and ask for correction or deletion where the law allows."]],
  ["Your rights", ["You may ask to see the personal information we hold about you.", "You may ask us to correct information that is wrong.", "You may opt out of marketing messages at any time.", "These rights sit under Nigeria's data protection law, including the Nigeria Data Protection Act 2023."]],
  ["Cookies and analytics", ["Our website may use basic analytics to understand which pages people find useful.", "We do not use analytics to collect your filing documents or passwords."]],
  ["Contact us about privacy", [`Email ${site.email} for privacy questions.`, `For annual returns and compliance matters, email ${site.complianceEmail}.`]]
];

export default function PrivacyPage() {
  return (
    <section className="section"><Container>
      <span className="eyebrow">Privacy</span>
      <h1 className="mt-3 text-5xl font-black tracking-tight">Privacy Policy</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Plain language, no surprises. This page explains what information we collect, why, and what we never do with it.</p>
      <p className="mt-3 text-sm font-semibold text-slate-500">Last updated: 16 December 2026</p>
      <div className="mt-12 max-w-3xl space-y-10">
        {sections.map(([title, paragraphs]) => (
          <div key={title}><h2 className="text-2xl font-black">{title}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 leading-8 text-slate-600">{paragraph}</p>)}
          </div>
        ))}
      </div>
    </Container></section>
  );
}
