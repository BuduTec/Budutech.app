"use client";
import { useEffect } from "react";
import Container from "@/components/Container";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="section">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-4xl font-black">Something went wrong.</h1>
          <p className="mt-3 text-slate-600">Please try again. If the problem continues, contact BuduTech.</p>
          <button onClick={() => reset()} className="mt-6 rounded-xl bg-brand-blue px-6 py-3 font-black text-white">
            Try again
          </button>
        </div>
      </Container>
    </section>
  );
}
