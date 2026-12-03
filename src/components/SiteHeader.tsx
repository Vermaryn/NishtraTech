"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Mark } from "@/components/Brand";
import ThemeToggle from "@/components/ThemeToggle";
import { links } from "@/lib/site-data";
import { focus } from "@/lib/styles";

function hrefFor(label: string) {
  return label === "Process" ? "/#process" : `/${label.toLowerCase()}`;
}

export default function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();
  const active = pathname.split("/")[1];
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menu) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      );
    focusable()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
      } else if (event.key === "Tab") {
        const items = focusable();
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      menuButtonRef.current?.focus();
    };
  }, [menu]);

  return (
    <>
      <header className="relative z-30 flex min-h-24 items-center justify-between gap-2 border-b border-line md:gap-4">
        <Link
          href="/"
          aria-label="Nishtra Tech home"
          className={`flex min-h-11 items-center gap-2 ${focus}`}
        >
          <Mark />
          <span className="text-xl font-semibold tracking-tight">
            nishtra<span className="font-normal text-stone-300"> tech</span>
            <span className="ml-1 align-top text-xs text-accent">®</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {links.map((label) => (
            <Link
              key={label}
              href={hrefFor(label)}
              aria-current={active === label.toLowerCase() ? "page" : undefined}
              className={`flex min-h-11 items-center text-sm transition hover:text-accent ${active === label.toLowerCase() ? "text-accent" : "text-stone-300"} ${focus}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className={`hidden min-h-11 items-center gap-8 rounded-full border border-stone-500 px-5 text-sm transition hover:border-accent hover:text-accent lg:inline-flex ${focus}`}
        >
          Start a Project <Arrow />
        </Link>
        <div className="flex shrink-0 items-center gap-1 md:gap-3">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            onClick={() => setMenu((value) => !value)}
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            aria-controls="mobile-nav"
            className={`min-h-11 px-3 text-sm lg:hidden ${focus}`}
          >
            {menu ? "Close −" : "Menu +"}
          </button>
        </div>
      </header>
      {menu && (
        <nav
          ref={menuRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-24 z-20 min-h-[calc(100dvh-6rem)] bg-ink px-8 py-10 lg:hidden"
        >
          {links.map((label, index) => (
            <Link
              key={label}
              onClick={() => setMenu(false)}
              className={`flex min-h-20 items-center gap-6 border-b border-line text-3xl ${focus}`}
              href={hrefFor(label)}
            >
              <span className="font-mono text-xs text-accent">0{index + 1}</span>
              {label}
              <span className="ml-auto">↗</span>
            </Link>
          ))}
          <Link
            onClick={() => setMenu(false)}
            href="/contact"
            className="mt-10 inline-flex min-h-12 items-center justify-between gap-8 rounded-full bg-action px-6 py-3 text-sm font-semibold text-[#151614]"
          >
            Start a Project <Arrow />
          </Link>
        </nav>
      )}
    </>
  );
}
