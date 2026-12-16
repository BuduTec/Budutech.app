import Container from "@/components/Container";
import { site } from "@/lib/site";

export const metadata = { title: "Terms of Service", description: "The terms that apply when you use BuduTech Services LTD." };

const sections: [string, string[]][] = [
  ["Who we are", ["BuduTech Services LTD is a private company registered in Nigeria, RC 9626592, based in Port Harcourt, Rivers State.", "We are not the Corporate Affairs Commission (CAC) or any government agency.", "Approvals, certificates and official decisions come from the relevant authority, not from BuduTech."]],
  ["What we do", ["We help businesses establish, digitise, develop and scale.", "That includes corporate services, digital solutions, practical training and business tools.", "The exact scope of your service is what we agree with you before work begins."]],
  ["Prices and official fees", ["Where a price is shown on this website, it is our service price for the package described.", "Official fees, filing charges and penalties charged by CAC or another authority are separate, unless your written quote says otherwise.", "We will show official charges separately before you pay. No surprises after."]],
  ["Payment", ["Work begins after we agree the scope and you make the agreed payment or deposit.", "Please confirm payment through our official channels only. If in doubt, email us before paying anyone."]],
  ["Timelines", ["We will tell you the expected timeline before we start.", "Some timelines depend on CAC or another authority. We cannot control their processing time, and we will update you at each step.", "A delay by an authority is not a guarantee of approval or rejection."]],
  ["Your responsibilities", ["Give us accurate information and documents.", "Review names, details and documents carefully before you approve a filing.", "Tell us quickly if anything changes while work is in progress."]],
  ["Refunds", ["If we have not started work, talk to us and we will agree a fair outcome.", "Official fees already paid to an authority, and work already completed, may not be refundable.", "Where a refund applies, we will confirm the amount and timing in writing."]],
  ["Documents and ownership", ["Your registration documents belong to you or your organisation.", "Websites and digital work we build for you are yours once paid for in full, except for third-party tools or licences that carry their own terms."]],
  ["Limits", ["We work carefully, but we do not guarantee approval by CAC, a bank, or any other institution.", "A registered business still needs to meet its ongoing obligations, including annual returns where they apply.", "Nothing on this website is legal, tax or financial advice for your specific situation. Ask us, and we will tell you when you need a specialist."]],
  ["Governing law and contact", ["These terms are governed by the laws of the Federal Republic of Nigeria.", `Questions about these terms: ${site.email}.`, `Compliance and annual returns: ${site.complianceEmail}.`]]
];

export default function TermsPage() {
  return (
    <section className="section"><Container>
      <span className="eyebrow">Terms</span>
      <h1 className="mt-3 text-5xl font-black tracking-tight">Terms of Service</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Clear terms, in plain language. What we do, what it costs, and where our responsibility ends.</p>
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
