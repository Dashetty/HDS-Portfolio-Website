import type { TextPart } from "./site";

export type SplitChip = {
  label: string;
  value: string;
};

export type ProjectPreview = {
  src: string;
  domain: string;
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: TextPart[];
  chips: SplitChip[];
  stack: string[];
  primaryHref: string;
  secondaryLink?: {
    label: string;
    href: string;
  };
  preview?: ProjectPreview;
};

export const projects: Project[] = [
  {
    slug: "confi-invoice",
    title: "Confi_Invoice",
    summary: [
      { text: "Extracts receipt data automatically and " },
      { text: "routes uncertain invoices to a human review queue", highlight: true },
      { text: "—keeping " },
      { text: "every raw prediction and edit auditable", highlight: true },
      { text: "." },
    ],
    chips: [
      { label: "Focus", value: "Applied AI · Backend" },
      { label: "Result", value: "≥ 0.85 confidence gate" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Docker"],
    primaryHref: "https://github.com/Dashetty/Confi_Invoice",
  },
  {
    slug: "getmecontext",
    title: "GetMeContext",
    summary: [
      { text: "Multi-PDF search and " },
      { text: "MCP server", highlight: true },
      { text: " that " },
      { text: "cites exact page numbers", highlight: true },
      { text: " and " },
      { text: "refuses to guess", highlight: true },
      { text: " when the documents don't support an answer." },
    ],
    chips: [
      { label: "Focus", value: "RAG · MCP Server" },
      { label: "Result", value: "100% recall@5 · 113 tests" },
    ],
    stack: ["Python", "MCP", "LangChain", "ChromaDB", "Gemini API"],
    primaryHref: "https://github.com/Dashetty/GetMeContext",
  },
  {
    slug: "rohit-contracting",
    title: "Rohit Contracting LLC",
    summary: [
      { text: "Production website", highlight: true },
      { text: " designed and built for a " },
      { text: "luxury villa construction firm in Dubai", highlight: true },
      { text: "." },
    ],
    chips: [
      { label: "Focus", value: "Full Stack · Client" },
      { label: "Status", value: "Live in Dubai, UAE" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    primaryHref: "https://www.rohitcontracting.ae/",
    secondaryLink: {
      label: "GitHub",
      href: "https://github.com/Dashetty/RohitContractingLLC",
    },
    preview: {
      src: "/previews/rohit-contracting.jpg",
      domain: "rohitcontracting.ae",
      alt: "Rohit Contracting LLC live website preview",
    },
  },
];

export type OpenSourceContribution = {
  repo: string;
  summary: TextPart[];
  prs: {
    label: string;
    href: string;
    title: string;
  }[];
};

export const openSourceContributions: OpenSourceContribution[] = [
  {
    repo: "BetterDevOrg / Protocol",
    summary: [
      { text: "Built a " },
      { text: "reusable accessible loading spinner", highlight: true },
      { text: " and added " },
      { text: "Next.js server-component SEO metadata", highlight: true },
      { text: " for /login and /profile." },
    ],
    prs: [
      {
        label: "#36",
        href: "https://github.com/BetterDevOrg/Protocol/pull/36",
        title: "feat(ui): add reusable spinner and adopt on profile loading state",
      },
      {
        label: "#34",
        href: "https://github.com/BetterDevOrg/Protocol/pull/34",
        title: "feat(profile): add SEO metadata via server-component layout",
      },
      {
        label: "#32",
        href: "https://github.com/BetterDevOrg/Protocol/pull/32",
        title: "feat(login): add SEO metadata via server-component layout",
      },
    ],
  },
  {
    repo: "clayseal / clayseal-identity",
    summary: [
      { text: "Added a runnable " },
      { text: "Express JWT verification example", highlight: true },
      { text: " with " },
      { text: "JWKS, issuer, and audience validation", highlight: true },
      { text: "." },
    ],
    prs: [
      {
        label: "#22",
        href: "https://github.com/clayseal/clayseal-identity/pull/22",
        title: "examples: add minimal Express verifier example",
      },
    ],
  },
  {
    repo: "lingdojo / kana-dojo",
    summary: [
      { text: "Contributed " },
      { text: "community trivia content", highlight: true },
      { text: " to the open-source Japanese learning platform." },
    ],
    prs: [
      {
        label: "#19007",
        href: "https://github.com/lingdojo/kana-dojo/pull/19007",
        title: "content: add new trivia question",
      },
    ],
  },
];
