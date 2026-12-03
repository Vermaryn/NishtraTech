import Link from "next/link";
import { Arrow, Mark, SectionHeading } from "@/components/Brand";
import { focus } from "@/lib/styles";

const studioValues = [
  [
    "Design-minded development",
    "The details you see and the foundations you don’t deserve equal care.",
  ],
  [
    "Performance first",
    "Efficient code, optimized assets and thoughtful interaction, from the start.",
  ],
  [
    "Built for the real world",
    "Responsive, accessible experiences that remain maintainable after handover.",
  ],
  ["Human collaboration", "Direct communication, honest scope and practical solutions."],
];

export default function AboutSection({ full = false }: { full?: boolean }) {
  return (
    <section className="border-t border-line py-20 md:py-28">
      <SectionHeading
        number="05"
        title="The studio"
        text="Independent in spirit. Intentional in everything."
      />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="relative flex aspect-square max-h-96 items-center justify-center overflow-hidden border border-line bg-surface md:col-span-4">
          <span className="absolute left-5 top-5 font-mono text-xs text-stone-300">
            N / STUDIO NOTES
          </span>
          <div className="scale-[4] -rotate-12">
            <Mark />
          </div>
          <span className="absolute bottom-5 left-5 font-mono text-xs text-stone-300">
            SMALL BY CHOICE. FOCUSED BY DESIGN.
          </span>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="text-xl leading-relaxed md:text-2xl">
            Nishtra Tech is a boutique web development studio for businesses that care about their
            digital presence.
          </p>
          <p className="mt-6 leading-7 text-stone-300">
            We believe a website should be more than a good first impression. It should be clear,
            useful, fast — and unmistakably yours. We bring design thinking and engineering
            discipline to the same table.
          </p>
          <p className="mt-5 leading-7 text-stone-300">
            The name Nishtra is inspired by Nisha. A personal foundation for a studio built on care,
            craft and doing things properly.
          </p>
          {full ? (
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {studioValues.map(([title, detail]) => (
                <div key={title}>
                  <h3 className="text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-stone-300">{detail}</p>
                </div>
              ))}
            </div>
          ) : (
            <Link
              href="/about"
              className={`group mt-8 inline-flex min-h-11 items-center gap-10 border-b border-stone-500 text-sm ${focus}`}
            >
              A little more about us <Arrow />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
