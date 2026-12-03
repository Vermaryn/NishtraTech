import { Label } from "@/components/Brand";

const termsSections = [
  [
    "About this website",
    "This website presents Nishtra Tech’s studio services and selected portfolio projects. Project details are provided for general information; deliverables and ownership are governed by a separate written agreement.",
  ],
  [
    "Project agreements",
    "Information on this website is introductory. Deliverables, pricing, schedules and ownership would be defined in a separate written project agreement.",
  ],
  ["Contact", "For questions about these terms, email hello@nishtratech.com."],
];

const privacySections = [
  [
    "Information you choose to share",
    "When you submit the project enquiry form, its details are sent to the studio inbox through Resend, an email delivery provider. The form does not save enquiry details in your browser.",
  ],
  [
    "Email enquiries",
    "The studio uses enquiry information to respond to your project request. Please do not include sensitive personal information.",
  ],
  [
    "Website data",
    "The site does not use analytics or advertising scripts. Fonts are self-hosted with the site and do not require your browser to contact Google Fonts.",
  ],
  [
    "Your questions",
    "Contact hello@nishtratech.com with privacy questions or requests concerning information you have shared directly.",
  ],
];

export default function LegalPage({ terms = false }: { terms?: boolean }) {
  const sections = terms ? termsSections : privacySections;

  return (
    <section className="mx-auto max-w-3xl py-20">
      <Label>Last updated / December 2026</Label>
      <h1 className="mt-6 text-5xl tracking-tight">{terms ? "Terms of use" : "Privacy policy"}</h1>
      {sections.map(([title, detail]) => (
        <article className="mt-10" key={title}>
          <h2 className="text-2xl">{title}</h2>
          <p className="mt-4 leading-8 text-stone-300">{detail}</p>
        </article>
      ))}
    </section>
  );
}
