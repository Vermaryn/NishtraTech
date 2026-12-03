import type { Metadata } from "next";
import WorkPage from "@/components/WorkPage";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore live portfolio projects from Nishtra Tech across travel, nonprofit, web applications, and education.",
};

export default function Page() {
  return <WorkPage />;
}
