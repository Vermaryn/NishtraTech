"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { focus } from "@/lib/styles";

const lightPalette = {
  "--site-background": "#F7F6F2",
  "--site-text": "#171717",
  "--site-secondary": "#666666",
  "--site-surface": "#FFFFFF",
  "--site-band": "#FFFFFF",
  "--site-border": "#E5E2DA",
  "--site-control-border": "#858178",
  "--site-accent": "#B7F34A",
  "--site-accent-text": "#45651C",
  "--site-focus": "#45651C",
  "--site-button-hover": "#c8f779",
  colorScheme: "light",
} as CSSProperties;

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setLight(localStorage.getItem("nishtra-theme") === "light");
    } catch {
      setLight(false);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const root = document.documentElement;
    root.dataset.theme = light ? "light" : "dark";
    for (const [key, value] of Object.entries(lightPalette)) {
      if (key.startsWith("--")) {
        if (light) root.style.setProperty(key, String(value));
        else root.style.removeProperty(key);
      }
    }
    root.style.colorScheme = light ? "light" : "dark";
    root.style.backgroundColor = light ? "#F7F6F2" : "#151614";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", light ? "#F7F6F2" : "#151614");

    try {
      localStorage.setItem("nishtra-theme", light ? "light" : "dark");
    } catch {
      // Theme selection still works if browser storage is unavailable.
    }
  }, [light, ready]);

  return (
    <button
      type="button"
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={light}
      title={light ? "Switch to dark theme" : "Switch to light theme"}
      onClick={() => setLight((value) => !value)}
      className={`group inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full border border-stone-500 px-3 text-sm hover:border-accent hover:bg-surface active:scale-95 ${focus}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
      >
        {light ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
          </>
        ) : (
          <path d="M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11Z" />
        )}
      </svg>
      <span className="hidden xl:inline">{light ? "Light" : "Dark"}</span>
    </button>
  );
}
