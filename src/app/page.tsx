import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: "Web Development & Digital Solutions",
  description:
    "Nishtra Tech builds fast, thoughtful and conversion-focused websites and digital experiences for ambitious businesses.",
};

export default function Page() {
  return <HomePage />;
}
