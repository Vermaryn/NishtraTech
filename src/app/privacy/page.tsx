import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read how Nishtra Tech handles project enquiry information and website data.",
};

export default function Page() {
  return <LegalPage />;
}
