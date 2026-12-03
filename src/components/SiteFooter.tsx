import Link from "next/link";
import { Label, Mark } from "@/components/Brand";
import { links } from "@/lib/site-data";
import { focus } from "@/lib/styles";

function hrefFor(label: string) {
  return label === "Process" ? "/#process" : `/${label.toLowerCase()}`;
}

export default function SiteFooter() {
  return (
    <footer className="border-t border-line pb-7 pt-12">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <Link href="/" className={`inline-flex min-h-11 items-center gap-3 ${focus}`}>
            <Mark small />
            <span className="text-xl font-semibold">nishtra tech</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-stone-300">
            Independent thinking.
            <br />
            Thoughtful digital experiences.
          </p>
          <a
            className={`mt-4 inline-flex min-h-11 items-center text-sm ${focus}`}
            href="mailto:hello@nishtratech.com"
          >
            hello@nishtratech.com ↗
          </a>
        </div>
        <nav aria-label="Footer navigation" className="md:col-span-3">
          <Label>Explore</Label>
          {links.map((label) => (
            <Link
              key={label}
              href={hrefFor(label)}
              className={`flex min-h-11 w-fit items-center text-sm text-stone-300 hover:text-accent ${focus}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="md:col-span-3">
          <Label>Elsewhere</Label>
          <p className="mt-4 text-sm leading-7 text-stone-300">LinkedIn · GitHub · Instagram</p>
          <p className="mt-3 text-xs leading-6 text-stone-300">
            Studio social profiles coming soon.
          </p>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6 text-xs text-stone-300">
        <span>© 2026 Nishtra Tech. All rights reserved.</span>
        <div className="flex gap-5">
          <Link href="/privacy" className={`inline-flex min-h-11 items-center ${focus}`}>
            Privacy Policy
          </Link>
          <Link href="/terms" className={`inline-flex min-h-11 items-center ${focus}`}>
            Terms
          </Link>
        </div>
        <span className="font-mono tracking-widest">
          BUILT WITH INTENTION. <span className="text-accent">↗</span>
        </span>
      </div>
    </footer>
  );
}
