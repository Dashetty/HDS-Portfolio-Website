export type TextPart = {
  text: string;
  highlight?: boolean;
};

export type Resume = {
  id: string;
  label: string;
  description: string;
  href: string;
};

export const resumes: Resume[] = [
  {
    id: "backend-ai",
    label: "Backend & AI Resume",
    description: "REST APIs, PostgreSQL, RAG/MCP services, evaluation pipelines, CI quality gates.",
    href: "/resumes/Hardeep-Shetty-Backend-AI-Resume.pdf",
  },
  {
    id: "fullstack-ai-automation",
    label: "Full-Stack & AI Automation Resume",
    description: "Live client sites, LLM integrations, backend services, and end-to-end delivery.",
    href: "/resumes/Hardeep-Shetty-Full-Stack-AI-Automation-Resume.pdf",
  },
];

export const site = {
  name: "Hardeep Dilip Shetty",
  shortName: "Hardeep Shetty",
  role: "Software Engineer",
  location: "Manipal, India",
  captionLocation: "Manipal, IN",
  timezone: "Asia/Kolkata",
  portrait: "/hardeep-portrait.jpg",
  email: "hardeep.d.shetty@gmail.com",
  github: "https://github.com/Dashetty",
  repos: "https://github.com/Dashetty?tab=repositories",
  repoCount: 26,
  linkedin: "https://www.linkedin.com/in/hardeep-shetty-aa5587396",
  blog: "https://skaldbydash.pages.dev/",
  blogDomain: "skaldbydash.pages.dev",
  blogPreview: "/previews/skald-blog.jpg",
  blogName: "Skald by Dash",
  motto: "Measure twice, cut once, ship always.",
  description:
    "Software engineer shipping reliable backends, applied AI pipelines, and clean full-stack web applications.",
} as const;

export const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Open Source", href: "#open-source", hideOnMobile: true },
  { label: "Background", href: "#background", hideOnMobile: true },
  { label: "Writing", href: "#writing" },
] as const;

export const experience: {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: TextPart[][];
}[] = [
  {
    company: "DataTurtles",
    role: "Software Engineer Intern",
    period: "Jun 2025 – Jul 2025",
    location: "Noida, India · Remote",
    bullets: [
      [
        { text: "Improved " },
        { text: "Express.js and PostgreSQL", highlight: true },
        { text: " backend modules for an email campaign platform." },
      ],
      [
        { text: "Integrated " },
        { text: "SendGrid", highlight: true },
        { text: " for bulk delivery and verified API reliability with Postman." },
      ],
    ],
  },
];

export const education = {
  school: "NMAM Institute of Technology, Nitte",
  degree: "B.Tech in Information Science Engineering",
  period: "2022 – 2026",
  cgpa: "8.73",
  leadership: "Secretary, VISTA Club, NMAMIT",
} as const;

export const certifications = [
  {
    title: "Introduction to Model Context Protocol",
    issuer: "Claude Academy",
    date: "Dec 2026",
    href: "https://academy.claude.com/verify/6fbab41e3227a491641c8dfb1962af78",
  },
  {
    title: "Juniper Networks Certified Associate – Junos (JNCIA-Junos)",
    issuer: "Juniper Networks",
    date: "Aug 2025",
  },
] as const;

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    label: "Backend & Web",
    items: ["FastAPI", "Node.js", "Express.js", "Next.js", "REST APIs", "Tailwind CSS"],
  },
  {
    label: "AI & Data",
    items: ["MCP", "LangChain", "RAG", "LLM Evaluation", "PostgreSQL", "ChromaDB"],
  },
  {
    label: "DevOps & Testing",
    items: ["Docker", "GitHub Actions", "CI/CD", "pytest", "Git", "Linux"],
  },
] as const;
