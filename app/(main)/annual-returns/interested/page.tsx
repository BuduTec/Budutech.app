import type { Metadata } from "next";
import Container from "@/components/Container";
import InterestedClient from "@/components/annual-returns/InterestedClient";
import { interestLinksConfigured, verifyInterestToken } from "@/lib/annual-returns/interest-token";

export const metadata: Metadata = {
  title: "Confirm Interest — CAC Annual Returns Help",
  description: "Confirm your interest in BuduTech annual returns help for your company.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function InterestedPage({
  searchParams,
}: {
  searchParams: Promise<{ t?: string }>;
}) {
  const { t } = await searchParams;
  const payload = verifyInterestToken(t);

  return (
    <section className="section">
      <Container>
        <p className="eyebrow">BuduTech Compliance Desk</p>
        <h1 className="mt-4 max-w-3xl text-3xl font-black md:text-5xl">
          Annual returns help, without the stress.
        </h1>
        <div className="mt-10 max-w-2xl">
          {payload ? (
            <InterestedClient
              token={t as string}
              companyName={payload.companyName}
              rcNumber={payload.rcNumber}
              registrationYear={payload.registrationYear}
              registrationDate={payload.registrationDate}
              intent={payload.intent}
            />
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 leading-8 shadow-soft md:p-8">
              <h2 className="text-2xl font-black">This link is not valid or has expired.</h2>
              <p className="mt-3 text-slate-600">
                {interestLinksConfigured()
                  ? "Please use the newest email from our Compliance Desk, or start from our annual returns guide."
                  : "Online confirmation is not configured yet. Please contact our Compliance Desk."}
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href="/annual-returns" className="rounded-xl bg-brand-blue px-6 py-4 font-black text-white hover:opacity-90">
                  Read the annual returns guide
                </a>
                <a href="https://wa.me/2349027591229" className="rounded-xl bg-emerald-600 px-6 py-4 font-black text-white hover:opacity-90">
                  WhatsApp +234 902 759 1229
                </a>
              </div>
            </div>
          )}
          <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-500">
            BuduTech Services Limited is an independent private provider. We are
            not the Corporate Affairs Commission (CAC) and this page is not from
            CAC or any government agency.
          </p>
        </div>
      </Container>
    </section>
  );
}
