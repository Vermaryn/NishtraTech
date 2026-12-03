import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink font-sans text-paper selection:bg-action selection:text-[#151614] [&_*]:transition-[color,background-color,border-color,box-shadow,fill,stroke,transform] [&_*]:duration-300 motion-reduce:[&_*]:transition-none">
      <a
        href="#main"
        className="sr-only z-50 bg-action p-4 text-[#151614] focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-16">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}
