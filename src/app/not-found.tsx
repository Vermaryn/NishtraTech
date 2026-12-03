import type { Metadata } from "next";
import Link from "next/link";
import { Label } from "@/components/Brand";
import { button } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <section className="py-24">
      <Label>Route not found / 404</Label>
      <p
        aria-hidden="true"
        className="text-[clamp(8rem,25vw,20rem)] leading-none tracking-tighter text-accent"
      >
        4<span className="font-serif italic">0</span>4
      </p>
      <h1 className="my-8 text-3xl">Looks like this page went somewhere else.</h1>
      <Link href="/" className={button}>
        Back to Nishtra
      </Link>
    </section>
  );
}
