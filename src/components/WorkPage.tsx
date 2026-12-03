import { Label, ProjectCard } from "@/components/Brand";
import CallToAction from "@/components/CallToAction";
import { projects } from "@/lib/site-data";

export default function WorkPage() {
  return (
    <>
      <section className="py-20">
        <Label>Selected portfolio projects</Label>
        <h1 className="my-7 text-6xl tracking-[-0.05em] md:text-8xl">
          Ideas made <span className="font-serif italic text-accent">tangible.</span>
        </h1>
        <p className="max-w-xl leading-7 text-stone-300">
          A selection of live projects spanning travel, nonprofit work, form experiences, and
          education.
        </p>
      </section>
      <div className="grid gap-x-12 gap-y-20 pb-24 md:grid-cols-2">
        {projects.map((project, index) => (
          <div key={project.slug} className={index === 1 ? "md:pt-24" : ""}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      <CallToAction />
    </>
  );
}
