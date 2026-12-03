import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Nishtra Tech website and selected portfolio work.",
};

export default function Page() {
  return <LegalPage terms />;
}
