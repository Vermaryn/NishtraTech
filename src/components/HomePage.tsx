import Link from "next/link";
import AboutSection from "@/components/AboutSection";
import { Arrow, Label, ProjectCard, ProjectVisual, SectionHeading } from "@/components/Brand";
import CallToAction from "@/components/CallToAction";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import { projects } from "@/lib/site-data";
import { button, focus } from "@/lib/styles";

export default function HomePage() {
  return (
    <>
      <section className="relative pb-12 pt-12 md:pb-16 md:pt-16">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Label>Independent web development studio</Label>
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-stone-300">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Available for select projects — 2026
          </span>
        </div>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-8">
            <h1 className="text-[clamp(3.6rem,7.5vw,7.5rem)] leading-[0.98] font-medium tracking-[-0.065em]">
              Built to stand out.
              <br />
              Engineered to
              <br />
              <span className="font-serif font-normal italic text-accent">perform.</span>
              <span className="ml-4 inline-block align-middle text-accent">
                <svg
                  viewBox="0 0 80 80"
                  className="h-12 w-12 shrink-0 md:h-20 md:w-20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M10 65 66 9M12 9h54v54" stroke="currentColor" strokeWidth="5" />
                </svg>
              </span>
            </h1>
            <p className="mt-8 max-w-md text-base leading-7 text-stone-300">
              We build digital experiences that look exceptional
              <br className="hidden md:block" /> and work exceptionally. Thoughtfully designed.
              <br className="hidden md:block" /> Precisely developed. Unmistakably yours.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/contact" className={`group ${button}`}>
                Start a Project <Arrow />
              </Link>
              <a
                href="#work"
                className={`group inline-flex min-h-12 items-center gap-5 text-sm ${focus}`}
              >
                Explore our work <Arrow down />
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-4 lg:-ml-16">
            <div className="mb-4 flex justify-between font-mono text-xs text-stone-300">
              <span>CRAFT IN EVERY PIXEL.</span>
              <span>↙ 001</span>
            </div>
            <ProjectVisual project={projects[0]} hero />
            <div className="mt-4 flex justify-between font-mono text-xs text-stone-300">
              <span>DESIGN × CODE × PURPOSE</span>
              <span>[ LIVE IDEAS ]</span>
            </div>
          </div>
        </div>
        <div className="mt-14 flex items-center justify-between border-t border-line pt-6">
          <Label>Small studio. Big attention to detail.</Label>
          <a
            href="#intro"
            aria-label="Scroll to studio introduction"
            className={`flex h-11 w-11 items-center justify-center rounded-full border border-line ${focus}`}
          >
            ↓
          </a>
        </div>
      </section>
      <div className="-mx-6 flex flex-wrap justify-center gap-x-8 gap-y-4 border-y border-line bg-band px-6 py-5 font-mono text-xs uppercase tracking-[0.16em] text-stone-300 md:-mx-12 lg:-mx-16">
        <span>Strategy</span>
        <span className="text-accent">✳</span>
        <span>Design</span>
        <span className="text-accent">✳</span>
        <span>Development</span>
        <span className="text-accent">✳</span>
        <span>Performance</span>
        <span className="text-accent">✳</span>
        <span>A little obsession</span>
      </div>
      <section id="intro" className="py-20 md:py-28">
        <SectionHeading
          number="01"
          title="A considered approach"
          text="Not just websites. Digital experiences built with intention."
        />
        <div className="grid md:grid-cols-12">
          <p className="max-w-2xl text-lg leading-8 text-stone-300 md:col-span-8 md:col-start-5">
            The best websites balance feeling with function. We connect strategy, design and
            development to create thoughtful digital spaces — built for the people who use them, and
            the businesses behind them.
          </p>
        </div>
      </section>
      <section id="work" className="border-t border-line py-20 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>
              <span className="mr-4 text-accent">/02</span> Selected portfolio projects
            </Label>
            <h2 className="mt-6 text-5xl tracking-[-0.045em] md:text-6xl">
              Selected work<span className="text-accent">.</span>
            </h2>
          </div>
          <Link
            href="/work"
            className={`group inline-flex min-h-11 items-center gap-9 border-b border-line text-sm ${focus}`}
          >
            Explore all projects <Arrow />
          </Link>
        </div>
        <div className="grid items-start gap-x-10 gap-y-14 md:grid-cols-2">
          <ProjectCard project={projects[0]} />
          <div className="md:pt-24">
            <ProjectCard project={projects[1]} />
          </div>
        </div>
      </section>
      <ServicesSection />
      <section className="border-t border-line py-10">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <Label>Our toolkit /</Label>
          {[
            "React",
            "Next.js",
            "Node.js",
            "Express",
            "MongoDB",
            "TypeScript",
            "Tailwind CSS",
            "REST & AI APIs",
          ].map((tool) => (
            <span key={tool} className="text-sm text-stone-300">
              {tool}
            </span>
          ))}
        </div>
      </section>
      <ProcessSection />
      <AboutSection />
      <section className="border-t border-line py-16">
        <Label>Good work is a conversation</Label>
        <p className="mt-6 max-w-3xl text-2xl leading-relaxed tracking-tight md:text-3xl">
          “The best partnerships start with listening — and get stronger with every honest
          conversation.”
        </p>
        <p className="mt-5 text-sm text-stone-300">
          A studio principle, not a client testimonial. Client perspectives will live here when
          available.
        </p>
      </section>
      <CallToAction />
    </>
  );
}
