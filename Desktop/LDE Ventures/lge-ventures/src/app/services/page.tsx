import ServicesIndex from "@/components/services/ServicesIndex";
import { Metadata } from "next";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Services | ${BRAND.name}`,
  description: "Overview of services",
};

export default function ServicesPage() {
  return (
    <section className="pt-28 pb-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <header className="max-w-3xl mb-12">
          <p className="label-caps">Services</p>
          <h1 className="text-warm-white font-[family-name:var(--font-display)] mt-4">What we do</h1>
          <p className="text-warm-white/60 mt-4">Practical, reliable services that work together.</p>
        </header>

        <ServicesIndex />
      </div>
    </section>
  );
}
