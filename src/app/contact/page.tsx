import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Nishtra Tech about your project and start a conversation about a thoughtful digital experience.",
};

export default function Page() {
  return <ContactForm />;
}
