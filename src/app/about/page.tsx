import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import { Label } from "@/components/Brand";
import CallToAction from "@/components/CallToAction";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Meet Nishtra Tech, an independent web development studio combining design thinking with engineering discipline.",
};

export default function Page() {
  return (
    <>
      <section className="py-20">
        <Label>The people behind the pixels</Label>
        <h1 className="mt-7 text-6xl tracking-tight md:text-8xl">
          A small studio.
          <br />A <span className="font-serif italic text-accent">considered</span> approach.
        </h1>
      </section>
      <AboutSection full />
      <CallToAction />
    </>
  );
}
