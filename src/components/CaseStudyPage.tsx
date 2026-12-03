import Link from "next/link";
import { Label, ProjectLinks, ProjectVisual } from "@/components/Brand";
import CallToAction from "@/components/CallToAction";
import type { Project } from "@/lib/site-data";
import { focus } from "@/lib/styles";

export default function CaseStudyPage({ project }: { project: Project }) {
  return (
    <>
      <section className="py-16">
        <Link
          href="/work"
          className={`inline-flex min-h-11 items-center text-sm text-stone-300 ${focus}`}
        >
          ← All work
        </Link>
        <Label>
          {project.category} / {project.type}
        </Label>
        <h1 className="mt-6 text-7xl tracking-tight md:text-9xl">
          {project.name}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-2xl leading-relaxed">{project.summary}</p>
        <p className="mt-5 max-w-3xl leading-7 text-stone-300">{project.description}</p>
        <ProjectLinks project={project} />
        <ProjectVisual project={project} />
      </section>
      <section className="border-t border-line py-16">
        <h2 className="text-3xl">Technology used</h2>
        <ul className="mt-7 flex flex-wrap gap-3">
          {project.stack.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-line px-4 py-2 text-sm text-stone-300"
            >
              {technology}
            </li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}
