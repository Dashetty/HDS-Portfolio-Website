export type Accent = "amber" | "purple" | "sky" | "emerald";

export type ProjectLinkIcon = "globe" | "github" | "play" | "chat";

export type ProjectMockup =
  | {
      kind: "browser";
      url: string;
      badge: string;
      brand: string;
      brandRight: string;
      headline: string;
      subline: string;
      footerLeft: string;
      footerRight: string;
    }
  | {
      kind: "terminal";
      url: string;
      badge: string;
      query: string;
      status: string;
      citation: string;
      footerLeft: string;
      footerRight: string;
    }
  | { kind: "whatsapp"; url: string; badge: string }
  | { kind: "grid"; url: string; badge: string };

export type Project = {
  slug: string;
  index: string;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string;
  stamp: string;
  accent: Accent;
  mockup: ProjectMockup;
  stack: string[];
  links: { label: string; href: string; icon: ProjectLinkIcon; primary?: boolean }[];
};

export const projects: Project[] = [
  {
    slug: "rohit-contracting",
    index: "001",
    emoji: "🏛️",
    title: "Rohit Contracting LLC",
    subtitle: "Production website for Dubai luxury villa construction firm",
    description:
      "Engineered a production web platform for a turnkey contracting firm in Dubai specializing in luxury private villas and turnkey civil contracting. Designed with pixel-perfect responsive ergonomics, fast modern layout, and high-impact visual storytelling.",
    meta: "client product · architecture",
    stamp: "[PRODUCTION]",
    accent: "amber",
    mockup: {
      kind: "browser",
      url: "rohitcontracting.com",
      badge: "Dubai, UAE",
      brand: "ROHIT CONTRACTING LLC",
      brandRight: "LUXURY VILLAS",
      headline: "Turnkey Architectural Contracting",
      subline: "High-end bespoke villas & commercial design",
      footerLeft: "Next.js · TypeScript",
      footerRight: "● Live Production",
    },
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Production Client"],
    links: [
      {
        label: "launch details",
        href: "https://github.com/Dashetty/RohitContractingLLC",
        icon: "globe",
        primary: true,
      },
      {
        label: "github",
        href: "https://github.com/Dashetty/RohitContractingLLC",
        icon: "github",
      },
    ],
  },
  {
    slug: "getmecontext",
    index: "002",
    emoji: "🧠",
    title: "GetMeContext",
    subtitle: "RAG-powered PDF question answering with grounded citations",
    description:
      "Engineered an intelligent multi-document Question-Answering engine leveraging Retrieval-Augmented Generation (RAG). Extracts embeddings using ChromaDB vector store and retrieves relevant context through LangChain and Google Gemini with verifiable source chunks.",
    meta: "ai systems · rag retrieval",
    stamp: "[OPEN SOURCE]",
    accent: "purple",
    mockup: {
      kind: "terminal",
      url: "getmecontext.ai",
      badge: "RAG Engine",
      query: 'QUERY: "Analyze risk clauses in document"',
      status: "ChromaDB Vector: 0.94",
      citation:
        '[Cited Source p. 14]: "Liability cap limited to aggregate fees paid in preceding 12 months..."',
      footerLeft: "LangChain · Gemini API",
      footerRight: "Grounded Citation",
    },
    stack: ["Python", "LangChain", "Gemini API", "ChromaDB", "Streamlit"],
    links: [
      {
        label: "demo repository",
        href: "https://github.com/Dashetty/GetMeContext",
        icon: "globe",
        primary: true,
      },
      {
        label: "github",
        href: "https://github.com/Dashetty/GetMeContext",
        icon: "github",
      },
    ],
  },
  {
    slug: "whatsapp-sidebar-hover",
    index: "003",
    emoji: "💬",
    title: "WhatsApp Sidebar Hover",
    subtitle: "Distraction-free minimalist UI extension for WhatsApp Web",
    description:
      "Built an unobtrusive productivity extension that hides the crowded WhatsApp chat list when not in use. Smoothly slides the panel in only when the cursor hovers the left screen boundary, preserving focus and privacy during desktop work.",
    meta: "browser extension · focus tool",
    stamp: "[EXTENSION]",
    accent: "sky",
    mockup: {
      kind: "whatsapp",
      url: "chrome://extensions/whatsapp-focus",
      badge: "Zero Distraction",
    },
    stack: ["JavaScript", "CSS3 Hardware Acceleration", "Chrome Extension API"],
    links: [
      {
        label: "view project",
        href: "https://github.com/Dashetty/WhatsApp-Sidebar-hover",
        icon: "chat",
        primary: true,
      },
      {
        label: "github",
        href: "https://github.com/Dashetty/WhatsApp-Sidebar-hover",
        icon: "github",
      },
    ],
  },
  {
    slug: "youtube-grid-fix",
    index: "004",
    emoji: "📺",
    title: "YouTube Multi-Column Grid Fix",
    subtitle: "Anti-Shorts, widescreen multi-column grid optimizer",
    description:
      "Custom script and extension that reconstructs the YouTube desktop feed into an expansive 6-column grid. Automatically purges algorithmic Shorts shelves, suppresses intrusive banners, and corrects channel page search layout defects.",
    meta: "browser extension · feed ergonomics",
    stamp: "[EXTENSION]",
    accent: "emerald",
    mockup: {
      kind: "grid",
      url: "youtube.com/feed [dense-grid]",
      badge: "Shorts Blocked",
    },
    stack: ["JavaScript", "CSS Grid", "UserScripts"],
    links: [
      {
        label: "extension source",
        href: "https://github.com/Dashetty/YouTube-Layout-Fix---Optimized-for-Multi-Column-Grid-No-Shorts",
        icon: "play",
        primary: true,
      },
      {
        label: "github",
        href: "https://github.com/Dashetty/YouTube-Layout-Fix---Optimized-for-Multi-Column-Grid-No-Shorts",
        icon: "github",
      },
    ],
  },
];
