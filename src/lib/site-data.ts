export type Project = {
  slug: string;
  name: string;
  category: string;
  type: string;
  summary: string;
  description: string;
  color: string;
  label: string;
  visualEyebrow: string;
  visualKind: "travel" | "nonprofit" | "form" | "institute";
  stack: string[];
  sourceUrl: string;
  liveUrl: string;
};

export const links = ["Work", "Services", "Process", "About", "Contact"];

export const projects: Project[] = [
  {
    slug: "atharv-travel",
    name: "Atharv Travel Platform",
    category: "Travel & hospitality",
    type: "Full Stack Application",
    summary: "Travel booking and inquiry management platform",
    description:
      "A full-stack travel website built with Next.js, Node.js, Express.js, and MongoDB to manage travel packages, customer inquiries, newsletter subscriptions, and AI-powered customer assistance.",
    color: "bg-[#d6d3d1]",
    label: "Find your next journey.",
    visualEyebrow: "TRAVEL / BOOKINGS / SUPPORT",
    visualKind: "travel",
    stack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Cloudinary", "Tailwind CSS"],
    sourceUrl: "https://github.com/Vermaryn/Atharv-travel",
    liveUrl: "https://www.atvtravels.com",
  },
  {
    slug: "ngo-website",
    name: "NGO Website",
    category: "Nonprofit",
    type: "Web Design & Development",
    summary: "Modern nonprofit website with improved accessibility",
    description:
      "A modern NGO website designed and developed to improve accessibility, user engagement, and information delivery across desktop, tablet, and mobile devices.",
    color: "bg-[#c5cead]",
    label: "A better way to connect.",
    visualEyebrow: "NONPROFIT / ACCESSIBILITY",
    visualKind: "nonprofit",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "Tailwind CSS",
      "JavaScript",
    ],
    sourceUrl: "https://github.com/Vermaryn/pramila-ngo",
    liveUrl: "https://www.pramilaekasha.com/",
  },
  {
    slug: "multi-step-form",
    name: "Multi-Step Form System",
    category: "Web application",
    type: "Frontend Development",
    summary: "User-friendly multi-step form experience",
    description:
      "A responsive multi-step form application built using HTML, CSS, and JavaScript featuring validation, progress tracking, and a seamless user experience.",
    color: "bg-[#c3c9ce]",
    label: "One clear step at a time.",
    visualEyebrow: "FORMS / VALIDATION / PROGRESS",
    visualKind: "form",
    stack: ["HTML5", "CSS3", "JavaScript"],
    sourceUrl: "https://github.com/Vermaryn/Multi-level-form",
    liveUrl: "https://vermaryn.github.io/Multi-level-form/",
  },
  {
    slug: "institute-website",
    name: "Institute Website",
    category: "Education",
    type: "Website Development",
    summary: "Multi-page educational institute website",
    description:
      "A responsive educational institute website developed to showcase courses, faculty information, institute details, and contact information through a clean multi-page architecture.",
    color: "bg-[#d9d2c4]",
    label: "Learning, clearly presented.",
    visualEyebrow: "EDUCATION / COURSES / FACULTY",
    visualKind: "institute",
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    sourceUrl: "https://github.com/Vermaryn/Institute-Website",
    liveUrl: "https://vermaryn.github.io/Institute-Website/",
  },
];

export const services = [
  [
    "Web Development",
    "Thoughtful websites. Solid foundations.",
    "Custom websites, MERN applications and UI/UX implementation, built with clean architecture and room to grow.",
  ],
  [
    "Business Websites",
    "A credible home for your business.",
    "Clear messaging, intuitive journeys and thoughtful landing pages that help the right people take the next step.",
  ],
  [
    "E-commerce",
    "Less friction. Better shopping.",
    "Product discovery, considered storefronts and responsive customer journeys, from first impression to checkout.",
  ],
  [
    "React / Next.js",
    "Complexity, made approachable.",
    "Scalable component systems, API integrations and maintainable frontend experiences built around your product.",
  ],
  [
    "AI-Powered Experiences",
    "Useful intelligence. Not a gimmick.",
    "Practical search, assisted workflows and conversational interfaces designed around a genuine user need.",
  ],
  [
    "Website Redesign",
    "Keep what works. Rethink the rest.",
    "UX improvements, performance optimization and a fresh visual language, with ongoing maintenance and support.",
  ],
] as const;

export const processSteps = [
  [
    "Discover",
    "First, the right questions.",
    "We listen to your goals, understand your audience and find out what success actually looks like.",
  ],
  [
    "Define",
    "Clarity before complexity.",
    "A shared plan for content, user journeys, scope and the technical foundations.",
  ],
  [
    "Design",
    "Give the idea its character.",
    "A distinctive visual direction, refined into a coherent, responsive experience.",
  ],
  [
    "Build",
    "Where the details add up.",
    "Accessible interfaces, maintainable code and careful testing across devices.",
  ],
  [
    "Launch",
    "Ready for the real world.",
    "Final optimization, deployment and a considered handover. Support doesn’t stop at launch.",
  ],
] as const;
