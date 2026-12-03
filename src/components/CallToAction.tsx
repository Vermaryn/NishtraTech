import Link from "next/link";
import { Arrow, Label } from "@/components/Brand";
import { button } from "@/lib/styles";

export default function CallToAction() {
  return (
    <section className="relative border-t border-line py-20 md:py-28">
      <Label>Next chapter / Yours</Label>
      <div className="mt-8 flex flex-col justify-between gap-9 lg:flex-row lg:items-end">
        <h2 className="max-w-3xl text-5xl leading-[1.03] tracking-[-0.05em] md:text-7xl">
          Have something
          <br />
          worth <span className="font-serif italic text-accent">building?</span>
        </h2>
        <div className="max-w-sm">
          <p className="mb-7 leading-7 text-stone-300">
            Tell us what you’re working on. We’ll help turn the idea into a digital experience that
            works.
          </p>
          <Link className={button} href="/contact">
            Start a Project <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
