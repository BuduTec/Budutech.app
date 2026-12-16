import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import { site, whatsappUrl } from "@/lib/site";
import { ObligationExplainer, RequestCheckForm } from "@/components/annual-returns/AnnualReturnsClient";

export const metadata: Metadata = {
  title: "CAC Annual Returns Guide Nigeria",
  description:
    "Understand CAC annual returns in Nigeria, when companies may need to file, required information, fees and how BuduTech can assist with corporate compliance.",
  alternates: { canonical: "/annual-returns" },
};

const disclosure =
  "BuduTech Services Limited is an independent private corporate services provider. BuduTech is not the Corporate Affairs Commission (CAC), is not a government agency, and does not claim to act on behalf of or receive endorsement from CAC.";

const faqs = [
  ["What are CAC annual returns?", "They are periodic statutory filings made by a company with CAC to provide relevant information for the applicable reporting period and keep corporate records current."],
  ["Are annual returns the same as tax returns?", "No. They are separate obligations filed with different authorities under different legal frameworks."],
  ["Is every newly incorporated company required to file immediately?", "No. CAMA 2020 provides an exemption relating to the year of incorporation and, subject to statutory conditions, the following year. The actual filing date depends on the company's circumstances and applicable rules."],
  ["If my company was incorporated in 2025, when should I file?", "It may generally be approaching its first annual-return cycle in 2027, but the exact obligation and deadline must be checked against the incorporation date, AGM arrangements, company structure and applicable statutory provisions."],
  ["Is January the deadline for every company?", "No. Do not assume a universal January deadline. The general statutory framework is linked to the AGM, with a specific exception for a company having only one member."],
  ["What if my company has not started trading?", "A lack of trading activity does not automatically remove all corporate filing obligations. The company's actual legal and filing position should be reviewed."],
  ["What if I have missed multiple years?", "BuduTech can review the available filing history, identify possible outstanding years and provide a quotation. Official fees and penalties must be verified before filing."],
  ["How much does filing cost?", "The total depends on the company's category, number of filing years and applicable official charges. BuduTech's professional fee is quoted separately from CAC fees and penalties."],
  ["Does BuduTech work for CAC?", "No. BuduTech Services Limited is an independent private corporate services provider. It is not CAC or a government agency and does not claim CAC endorsement."],
  ["Can BuduTech guarantee that my company will become ACTIVE?", "No. BuduTech can assist with applicable filings and explain the available process. CAC determines its records and processing outcomes."],
  ["Will annual returns help me open a bank account?", "Banks set their own KYC and account-opening requirements. Current corporate documents may be requested, but filing annual returns does not guarantee account approval."],
  ["Do I need to send my CAC portal password?", "No. Do not send CAC portal passwords, bank passwords or other account credentials to BuduTech."],
];

export default function AnnualReturnsPage() {
  const wa = whatsappUrl(
    "Hello BuduTech. I visited your CAC Annual Returns Guide and would like help understanding my company's annual returns obligation. Please guide me on the next steps."
  );
  return (
    <>
      <section className="bg-brand-ink text-white">
        <Container className="py-20 md:py-28">
          <p className="eyebrow text-brand-yellow">After Registration | A BuduTech Compliance Guide</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            Your Company Is Registered. Are You Ready for Its Annual Returns?
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Company registration is an important milestone. Keeping your company&apos;s
            corporate records current is another responsibility. Understand CAC annual
            returns, learn when your company may need to file and discover how BuduTech
            can help you prepare.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#request-check" className="rounded-xl bg-brand-blue px-6 py-4 font-black text-white hover:opacity-90">
              Check My Company&apos;s Filing Obligation
            </a>
            <a href="#guide" className="rounded-xl border border-white/30 px-6 py-4 font-black hover:bg-white/10">
              Learn About Annual Returns
            </a>
            <a href={wa} className="rounded-xl bg-emerald-600 px-6 py-4 font-black text-white hover:opacity-90">
              Chat with BuduTech on WhatsApp
            </a>
          </div>
          <p className="mt-7 max-w-3xl text-sm leading-6 text-slate-400">{disclosure}</p>
        </Container>
      </section>

      <section id="guide" className="section">
        <Container>
          <p className="eyebrow">The Guide</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-black md:text-5xl">Registering a company is the beginning, not the whole journey.</h2>
          <div className="prose-lite mt-6 max-w-3xl space-y-4 text-lg">
            <p>When you register a company, you establish a legal business entity. But incorporation is not the end of your company&apos;s responsibilities.</p>
            <p>Companies have ongoing statutory and administrative obligations. One of these is the filing of annual returns with the Corporate Affairs Commission (CAC), where applicable.</p>
            <p>Annual returns help keep relevant company information on the Commission&apos;s records up to date. The important thing is to know what applies to your company, when it applies and what information you need to prepare.</p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-brand-soft p-8">
              <h3 className="text-2xl font-black">What exactly are CAC annual returns?</h3>
              <p className="mt-4 leading-8 text-slate-600">
                Annual returns are periodic statutory filings made by a company with CAC.
                They provide relevant information about the company for the applicable
                reporting period and help keep the Commission&apos;s records current.
              </p>
              <p className="mt-4 font-bold">They are not the same as:</p>
              <ul className="mt-2 list-disc space-y-1 pl-6 leading-7 text-slate-600">
                <li>Annual financial statements</li><li>Company income tax returns</li>
                <li>VAT returns</li><li>A renewal of the certificate of incorporation</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-brand-soft p-8">
              <h3 className="text-2xl font-black">Annual returns are not tax returns.</h3>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <thead><tr className="border-b border-slate-300"><th className="py-2 pr-4">CAC annual returns</th><th className="py-2">Tax returns</th></tr></thead>
                  <tbody className="text-slate-600">
                    <tr className="border-b border-slate-200"><td className="py-2 pr-4">Filed with CAC</td><td className="py-2">Filed with the relevant tax authority</td></tr>
                    <tr className="border-b border-slate-200"><td className="py-2 pr-4">Concern company statutory records</td><td className="py-2">Concern tax reporting and obligations</td></tr>
                    <tr><td className="py-2 pr-4">Does not replace tax filing</td><td className="py-2">Does not replace CAC annual returns</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 leading-7 text-slate-600">A company may have both obligations. Completing one does not automatically complete the other.</p>
            </div>
          </div>

          <h3 className="mt-16 text-3xl font-black">Why should your company take annual returns seriously?</h3>
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Maintain corporate records", "Annual returns form part of keeping relevant company information on CAC records current."],
              ["Understand your compliance position", "A review helps identify whether filings appear outstanding and whether further action may be needed."],
              ["Prepare for business requirements", "Banks, institutional clients and partners may request current corporate documents during verification. Requirements differ by institution."],
              ["Build better administrative habits", "A company that tracks statutory obligations is better organised when preparing for growth and business opportunities."],
            ].map(([t, d]) => (
              <article key={t} className="rounded-3xl border border-slate-200 p-6">
                <h4 className="font-black">{t}</h4><p className="mt-3 leading-7 text-slate-600">{d}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-slate-500">Filing does not guarantee bank approval, contracts, grants, tenders or access to finance.</p>
        </Container>
      </section>

      <section className="section bg-brand-soft">
        <Container>
          <p className="eyebrow">When To File</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-black md:text-5xl">When is your company&apos;s first annual return due?</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            The answer is not determined by incorporation year alone. CAMA 2020 provides an
            exemption relating to the year of incorporation and, subject to the statutory
            conditions, the following year. The general filing timetable is linked to the
            company&apos;s AGM, with a statutory exception for a company having only one member.
          </p>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Incorporated in 2023", "Your company may have entered an annual-return filing cycle already. Review AGM history and CAC filing record to establish what is due."],
              ["Incorporated in 2024", "Your first filing position depends on the statutory exemption, AGM arrangements and company circumstances. Do not assume overdue from the year alone."],
              ["Incorporated in 2025", "Your company may generally be approaching its first annual-return cycle in 2027, subject to the statutory exemption and applicable rules. The exact date must be checked."],
              ["Incorporated in 2026", "Use this period to understand the rules and organise records. Do not assume a filing is immediately due."],
            ].map(([t, d]) => (
              <article key={t} className="rounded-3xl bg-white p-6"><h3 className="font-black">{t}</h3><p className="mt-3 leading-7 text-slate-600">{d}</p></article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-slate-600">
            <strong>Important:</strong> this is general education, not a company-specific legal
            determination. BuduTech will review the relevant facts before advising on next steps.
          </p>
          <div className="mt-10"><ObligationExplainer /></div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-black md:text-4xl">What happens when a company misses applicable annual returns?</h2>
              <p className="mt-5 leading-8 text-slate-600">
                Failing to file when required can create compliance issues. Depending on the
                company&apos;s circumstances and applicable law and CAC process, consequences
                may include late filing charges or penalties and changes to the company&apos;s
                status on CAC records.
              </p>
              <ol className="mt-5 list-decimal space-y-2 pl-6 leading-7 text-slate-600">
                <li>Establish which filing years are outstanding.</li>
                <li>Check whether any statutory exception applies.</li>
                <li>Verify what official charges or penalties are currently assessed.</li>
                <li>Confirm whether additional corrective action is required.</li>
              </ol>
            </div>
            <div>
              <h2 className="text-3xl font-black md:text-4xl">What may be needed for a review?</h2>
              <ul className="mt-5 list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Company name and CAC RC number</li><li>Incorporation date</li>
                <li>Certificate of incorporation, if available</li>
                <li>Current or previous CAC status report, if available</li>
                <li>Company type and membership information</li>
                <li>AGM information, where relevant</li>
                <li>Previous annual-return filing evidence, if available</li>
              </ul>
              <p className="mt-4 leading-7 text-slate-600">Do not upload sensitive documents in the initial form. Additional documents are requested later through a secure channel when necessary.</p>
            </div>
          </div>

          <h2 className="mt-20 text-3xl font-black md:text-4xl">How BuduTech can help</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["1. Initial review", "We collect basic company information and review available records."],
              ["2. Filing-history assessment", "We identify possible outstanding years and information gaps."],
              ["3. Transparent quotation", "BuduTech's service fee is explained separately from official CAC charges and penalties."],
              ["4. Client approval", "We obtain approval before filing or statutory payments."],
              ["5. Preparation and submission", "We assist with the relevant filing using the authorised process."],
              ["6. Updates and delivery", "We provide available acknowledgements, receipts and a summary."],
            ].map(([t, d]) => (
              <article key={t} className="rounded-3xl border border-slate-200 p-6"><h3 className="font-black">{t}</h3><p className="mt-3 leading-7 text-slate-600">{d}</p></article>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl bg-brand-soft p-7">
              <h3 className="font-black">Free preliminary check</h3>
              <p className="mt-3 leading-7 text-slate-600">A basic identity and public-information review, with an indication whether deeper investigation may be needed. It is not a full filing-history review or an official CAC status report.</p>
            </div>
            <div className="rounded-3xl bg-brand-soft p-7">
              <h3 className="font-black">Paid verification, where needed</h3>
              <p className="mt-3 leading-7 text-slate-600">Deeper record and filing-history review, official status-report procurement where required and funded, and a written compliance assessment. Quoted and approved before work begins.</p>
            </div>
          </div>
          <p className="mt-6 leading-7 text-slate-600">BuduTech does not guarantee CAC approval, a particular status, a fixed processing time or bank account opening.</p>
        </Container>
      </section>

      <section className="section bg-brand-soft">
        <Container>
          <p className="eyebrow">Fees</p>
          <h2 className="mt-4 text-3xl font-black md:text-5xl">Know what you are paying for.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Your total depends on filing years, company classification, the official CAC
            assessment and any applicable penalties. BuduTech separates its professional
            service fee from official charges so you can see the breakdown before proceeding.
          </p>
          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <div className="overflow-x-auto rounded-3xl bg-white p-7">
              <h3 className="font-black">BuduTech service fee</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">Confirmed at ₦7,000 per filing year. This is BuduTech&apos;s professional fee, not a CAC charge. Complex cases are confirmed in your quotation before work begins.</p>
              <table className="mt-5 w-full text-left">
                <thead><tr className="border-b border-slate-200"><th className="py-3">Filing years assisted</th><th className="py-3">Service fee</th></tr></thead>
                <tbody>{[1, 2, 3, 4, 5].map((n) => (
                  <tr key={n} className="border-b border-slate-100"><td className="py-3">{n} year{n > 1 ? "s" : ""}</td><td className="py-3 font-bold">₦{(7000 * n).toLocaleString("en-NG")}</td></tr>
                ))}</tbody>
              </table>
            </div>
            <div className="rounded-3xl bg-white p-7">
              <h3 className="font-black">Example quotation layout</h3>
              <table className="mt-5 w-full text-left leading-7">
                <tbody>
                  <tr className="border-b border-slate-100"><td className="py-3">BuduTech professional service fee</td><td className="py-3 font-bold">Per quotation</td></tr>
                  <tr className="border-b border-slate-100"><td className="py-3">CAC annual-return filing fee</td><td className="py-3">To be verified</td></tr>
                  <tr className="border-b border-slate-100"><td className="py-3">Applicable late filing penalty</td><td className="py-3">To be verified, if applicable</td></tr>
                  <tr className="border-b border-slate-100"><td className="py-3">Status report / other official charge</td><td className="py-3">If requested/applicable</td></tr>
                  <tr><td className="py-3 font-black">Total</td><td className="py-3 font-black">Confirmed after assessment</td></tr>
                </tbody>
              </table>
              <p className="mt-4 text-sm leading-6 text-slate-500">Official amounts are verified against the current assessment or authoritative schedule and communicated for your approval before filing. No unverified official figure is presented as fact.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <h2 className="text-3xl font-black md:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-2xl border border-slate-200 p-5">
                <summary className="cursor-pointer font-black">{q}</summary>
                <p className="mt-3 leading-7 text-slate-600">{a}</p>
              </details>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-brand-soft p-7">
            <h3 className="font-black">Legal and regulatory sources</h3>
            <p className="mt-3 leading-7 text-slate-600">
              This guide is general education. BuduTech reviews CAMA 2020, applicable CAC
              regulations and fee schedules, and Nigeria Data Protection Act guidance before
              advising on a specific company. Official charges are verified at assessment time.
            </p>
            <p className="mt-3 text-sm text-slate-500">Compliance Desk: <a className="font-bold text-brand-blue" href={`mailto:${site.complianceEmail}`}>{site.complianceEmail}</a> · {site.location}</p>
          </div>
        </Container>
      </section>

      <section id="request-check" className="section bg-brand-soft">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="text-3xl font-black md:text-5xl">Know where your company stands.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Whether your company is approaching its first annual return or you want to
                review previous filings, BuduTech can help you understand the available
                records and next steps.
              </p>
              <a href={wa} className="mt-7 inline-block rounded-xl bg-emerald-600 px-6 py-4 font-black text-white hover:opacity-90">Chat with BuduTech on WhatsApp</a>
              <p className="mt-6 text-sm leading-6 text-slate-500">
                The preliminary check is subject to information available and is not a
                government-issued status report or legal determination. See our{" "}
                <Link href="/privacy" className="font-bold text-brand-blue underline">Privacy Notice</Link> and{" "}
                <Link href="/terms" className="font-bold text-brand-blue underline">Terms</Link>.
              </p>
            </div>
            <RequestCheckForm />
          </div>
        </Container>
      </section>
    </>
  );
}
