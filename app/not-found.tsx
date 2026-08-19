import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <section className="section">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-7xl font-black text-brand-blue">404</div>
          <h1 className="mt-4 text-4xl font-black">This page does not exist.</h1>
          <p className="mt-4 text-slate-600">The link may be outdated or the page may have moved.</p>
          <Link href="/" className="mt-7 inline-block rounded-xl bg-brand-blue px-6 py-3 font-black text-white">
            Back home
          </Link>
        </div>
      </Container>
    </section>
  );
}
