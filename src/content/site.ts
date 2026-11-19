export type MarkerColor = "amber" | "sky" | "orange" | "emerald";

export type BioSegment = {
  text: string;
  marker?: MarkerColor;
  rotate?: number;
};

export const site = {
  name: "Hardeep Dilip Shetty",
  displayName: "hardeep shetty",
  firstName: "hardeep",
  role: "Software Engineer & Builder",
  location: "Manipal, India",
  timezone: "Asia/Kolkata",
  avatar: "/avatar.svg",
  description:
    "Software engineer obsessed with AI systems, Python, TypeScript, and pixel-perfect craft. Measure twice, cut once, ship always.",
  github: "https://github.com/Dashetty",
  repos: "https://github.com/Dashetty?tab=repositories",
  repoCount: 26,
} as const;

export const nav = [
  { label: "home", href: "#home" },
  { label: "work", href: "#projects" },
  { label: "repos", href: site.repos, external: true },
  { label: "github", href: site.github, external: true, hideOnMobile: true },
] as const;

export const bio: BioSegment[][] = [
  [
    { text: "Software engineer obsessed with " },
    { text: "AI systems", marker: "amber", rotate: -0.6 },
    { text: ", " },
    { text: "Python", marker: "sky", rotate: 0.5 },
    { text: ", " },
    { text: "TypeScript", marker: "orange", rotate: -0.4 },
    { text: ", and " },
    { text: "pixel-perfect craft", marker: "emerald", rotate: 0.6 },
    { text: "." },
  ],
  [
    { text: "Studying resilient computing from " },
    { text: "distributed systems", marker: "sky", rotate: -0.5 },
    { text: " to " },
    { text: "scalable architecture", marker: "emerald", rotate: 0.4 },
    { text: "." },
  ],
  [
    { text: "Measure twice, cut once, and committed to " },
    { text: "shipping always", marker: "amber", rotate: -0.5 },
    { text: "." },
  ],
];

export type SocialIcon = "github" | "linkedin" | "source" | "contact";

export const socials: {
  label: string;
  href: string;
  icon: SocialIcon;
  rotate: string;
  hover: string;
}[] = [
  {
    label: "github",
    href: site.github,
    icon: "github",
    rotate: "-1.5deg",
    hover: "hover:text-black dark:hover:text-white hover:border-neutral-800 dark:hover:border-neutral-300",
  },
  {
    label: "linkedin",
    href: "https://linkedin.com/in/hardeep-shetty",
    icon: "linkedin",
    rotate: "1.2deg",
    hover: "hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-400 dark:hover:border-sky-500",
  },
  {
    label: "source",
    href: "https://github.com/Dashetty/Hardeep-Shetty-Portfolio",
    icon: "source",
    rotate: "-1deg",
    hover: "hover:text-black dark:hover:text-white hover:border-neutral-800 dark:hover:border-neutral-300",
  },
  {
    label: "contact",
    href: site.github,
    icon: "contact",
    rotate: "2deg",
    hover: "hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-500",
  },
];
