"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow, SectionHeading } from "@/components/Brand";
import { services } from "@/lib/site-data";
import { focus } from "@/lib/styles";

export default function ServicesSection({ full = false }: { full?: boolean }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="border-t border-line py-20 md:py-28">
      <SectionHeading
        number="03"
        title="What we build"
        text="Good design deserves great engineering."
      />
      <div className="grid gap-10 md:grid-cols-12">
        <p className="max-w-xs text-base leading-relaxed text-stone-300 md:col-span-4">
          From the first idea to the final interaction. A focused set of capabilities, built around
          what your business needs.
        </p>
        <div className="md:col-span-8">
          {services.map(([name, subtitle, detail], index) => (
            <article key={name} className="border-t border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={`service-${index}`}
                  onClick={() => setOpen(open === index ? -1 : index)}
                  className={`group flex min-h-22 w-full items-center gap-5 py-5 text-left ${focus}`}
                >
                  <span className="font-mono text-xs text-stone-300">0{index + 1}</span>
                  <span
                    className={`flex-1 text-xl tracking-tight md:text-3xl ${open === index ? "text-accent" : ""}`}
                  >
                    {name}
                  </span>
                  <span className="text-2xl">{open === index ? "−" : "+"}</span>
                </button>
              </h3>
              <div id={`service-${index}`} hidden={open !== index} className="pb-7 pl-9">
                <p className="mb-2 text-lg">{subtitle}</p>
                <p className="max-w-xl text-sm leading-7 text-stone-300">{detail}</p>
                {full && (
                  <Link
                    href="/contact"
                    className={`mt-5 inline-flex min-h-11 items-center gap-6 text-sm text-accent ${focus}`}
                  >
                    Discuss your project <Arrow />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
