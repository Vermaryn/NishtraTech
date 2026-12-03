import type { Metadata } from "next";
import { Label } from "@/components/Brand";
import CallToAction from "@/components/CallToAction";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, business websites, e-commerce, React and Next.js, AI experiences, and website redesigns.",
};

export default function Page() {
  return (
    <>
      <section className="py-20">
        <Label>Capabilities / Built around your business</Label>
        <h1 className="mt-7 max-w-4xl text-6xl tracking-tight md:text-8xl">
          Purpose first.
          <br />
          <span className="font-serif italic text-accent">Technology second.</span>
        </h1>
      </section>
      <ServicesSection full />
      <ProcessSection />
      <CallToAction />
    </>
  );
}
