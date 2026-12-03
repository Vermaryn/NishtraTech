import { SectionHeading } from "@/components/Brand";
import { processSteps } from "@/lib/site-data";

export default function ProcessSection() {
  return (
    <section id="process" className="border-t border-line py-20 md:py-28">
      <SectionHeading number="04" title="Our process" text="A clear path. No black boxes." />
      <div className="grid gap-10 md:grid-cols-12">
        <p className="max-w-xs text-base leading-relaxed text-stone-300 md:col-span-4">
          Small team. Direct conversations. A thoughtful process that keeps you involved at every
          step.
        </p>
        <ol className="md:col-span-8">
          {processSteps.map(([name, subtitle, detail], index) => (
            <li key={name} className="relative border-l border-line pb-10 pl-9 last:pb-0">
              <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-ink font-mono text-xs text-accent">
                0{index + 1}
              </span>
              <div className="grid gap-3 lg:grid-cols-3">
                <h3 className="text-2xl">{name}</h3>
                <div className="lg:col-span-2">
                  <p className="text-base">{subtitle}</p>
                  <p className="mt-2 max-w-lg text-sm leading-7 text-stone-300">{detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
