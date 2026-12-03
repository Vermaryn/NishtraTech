import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/lib/site-data";
import { focus } from "@/lib/styles";

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 text-xl transition-transform group-hover:translate-x-1"
    >
      {down ? "↓" : "↗"}
    </span>
  );
}

export function Mark({ small = false }: { small?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      className={`${small ? "h-7 w-7" : "h-9 w-9"} shrink-0 text-accent`}
      fill="currentColor"
    >
      <path d="M3 29V7h7l16 17V7h7v22h-7L10 12v17z" />
      <path d="M3 3h7v3H3zm23 27h7v3h-7z" />
    </svg>
  );
}

export function Label({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`font-mono text-xs uppercase tracking-[0.16em] ${light ? "text-ink/75" : "text-stone-300"}`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mb-12 grid gap-7 md:grid-cols-12">
      <div className="md:col-span-4">
        <Label>
          <span className="mr-4 text-accent">/{number}</span> {title}
        </Label>
      </div>
      <div className="md:col-span-8">
        {text && (
          <h2 className="max-w-3xl text-4xl leading-[1.12] tracking-tight md:text-5xl">{text}</h2>
        )}
      </div>
    </div>
  );
}

export function ProjectVisual({ project, hero = false }: { project: Project; hero?: boolean }) {
  const artColor = {
    travel: "bg-[#777760]",
    nonprofit: "bg-[#849274]",
    form: "bg-[#7f918c]",
    institute: "bg-[#9c826d]",
  }[project.visualKind];

  return (
    <div
      className={`relative flex ${hero ? "aspect-[1.18]" : "aspect-[1.35]"} items-center justify-center overflow-hidden ${project.color} p-7 text-[#272b24] md:p-12`}
    >
      <div
        className={`relative flex h-full w-full flex-col overflow-hidden bg-[#f1f0e9] shadow-sm transition duration-700 group-hover:scale-[1.025] ${hero ? "-rotate-6" : ""}`}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <span className="text-lg font-semibold tracking-tight">
            {project.name.toLowerCase()}
            <span className="text-xs">®</span>
          </span>
          <span className="font-mono text-xs">PROJECT &nbsp; LIVE &nbsp; ↗</span>
        </div>
        <div className="relative flex flex-1 flex-col justify-between p-5 md:p-7">
          <span className="font-mono text-xs uppercase tracking-widest">
            {project.visualEyebrow}
          </span>
          <p
            className={`${hero ? "text-4xl md:text-5xl" : "text-4xl lg:text-5xl"} relative z-10 max-w-72 leading-[0.98] tracking-tight ${project.visualKind === "travel" ? "font-serif" : "font-medium"}`}
          >
            {project.label}
          </p>
          <div
            aria-hidden="true"
            className={`absolute bottom-0 right-0 h-[65%] w-[54%] ${artColor}`}
          >
            {project.visualKind === "travel" ? (
              <>
                <div className="absolute -bottom-[20%] left-[-15%] h-[90%] w-[125%] rotate-[-18deg] rounded-[45%] bg-[#c3bca5]" />
                <div className="absolute -bottom-[45%] right-[-20%] h-[100%] w-[110%] rotate-[20deg] rounded-[45%] bg-[#3c4035]" />
                <div className="absolute right-[12%] top-[15%] h-10 w-10 rounded-full bg-[#f0d99b]" />
              </>
            ) : project.visualKind === "nonprofit" ? (
              <div className="absolute inset-[14%] flex flex-col justify-between bg-[#f0efdf] p-4 shadow-xl">
                <span className="font-mono text-[10px] uppercase">Community / Care</span>
                <span className="text-2xl font-semibold leading-none">
                  Together,
                  <br />
                  we grow.
                </span>
                <span className="h-2 w-14 rounded-full bg-[#849274]" />
              </div>
            ) : project.visualKind === "form" ? (
              <div className="absolute inset-[12%] flex flex-col gap-3 bg-[#f0efdf] p-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#3e5651]" />
                  <span className="h-1 w-8 bg-[#a8ada0]" />
                  <span className="h-1 w-8 bg-[#d1d0c5]" />
                </div>
                <span className="mt-1 h-2 w-2/3 bg-[#3c4035]" />
                <span className="h-7 w-full border border-[#c7c4b8]" />
                <span className="h-7 w-full border border-[#c7c4b8]" />
                <span className="mt-auto h-6 w-1/2 self-end rounded-sm bg-[#3e5651]" />
              </div>
            ) : (
              <>
                <div className="absolute bottom-0 left-[10%] h-[70%] w-[80%] bg-[#d8cbb1]">
                  <div className="grid h-full grid-cols-3 gap-2 p-3">
                    <span className="bg-[#806a56]" />
                    <span className="bg-[#806a56]" />
                    <span className="bg-[#806a56]" />
                  </div>
                </div>
                <div className="absolute bottom-0 h-[14%] w-full bg-[#4b5043]" />
              </>
            )}
          </div>
          <span className="relative z-10 mt-4 text-xs underline underline-offset-4">
            Open project details ↗
          </span>
        </div>
        <div className="flex justify-between border-t border-black/10 px-5 py-3 font-mono text-xs">
          <span>Portfolio project.</span>
          <span>Live / Source</span>
        </div>
      </div>
      {hero && (
        <span className="absolute bottom-4 right-4 bg-[#151614] px-3 py-2 font-mono text-xs text-white">
          PROJECT / 001 ↗
        </span>
      )}
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-11 items-center gap-2 text-sm text-accent underline underline-offset-4 ${focus}`}
      >
        Live project <Arrow />
      </a>
      <a
        href={project.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-11 items-center gap-2 text-sm text-stone-300 underline underline-offset-4 ${focus}`}
      >
        Source code <Arrow />
      </a>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group min-w-0">
      <Link
        href={`/work/${project.slug}`}
        aria-label={`View ${project.name} case study`}
        className={`block ${focus}`}
      >
        <ProjectVisual project={project} />
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl tracking-tight">{project.name}</h3>
            <p className="mt-2 text-sm text-stone-300">
              {project.category} · {project.type}
            </p>
          </div>
          <Arrow />
        </div>
      </Link>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-300">{project.summary}</p>
      <ProjectLinks project={project} />
    </article>
  );
}
