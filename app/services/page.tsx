import type { Metadata } from "next";
import Container from "@/components/Container";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore BuduTech business registration, compliance, international incorporation, digital business and technology services."
};

export default function ServicesPage() {
  const groups = ["Business Registration", "International Incorporation", "Compliance", "Digital Business", "Technology"];
  return (
    <section className="section">
      <Container>
        <span className="eyebrow">What do you need to move your business forward?</span>
        <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight">Whether you are starting small, building something serious or preparing for your next level, choose the service that matches where you are now.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Not sure what you need? Start with Get Started and tell us what you are trying to achieve. We will help you identify the right next step.</p>
        <div className="mt-14 space-y-16">
          {groups.map((group) => {
            const items = services.filter((s) => s.category === group);
            if (!items.length) return null;
            return <div key={group}><h2 className="text-2xl font-black">{group}</h2><div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((s) => <ServiceCard key={s.slug} service={s} />)}</div></div>;
          })}
        </div>
      </Container>
    </section>
  );
}
