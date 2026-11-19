export type PosterTone = "amber" | "sky" | "emerald" | "rose";

export type Poster = {
  key: string;
  tag: string;
  tone: PosterTone;
  title: string;
  quote: string;
  quoteStyle: "hand" | "mono" | "serif";
  caption: string;
  story: string;
  image: string;
  rotate: number;
  aspect: "3/4" | "4/3";
};

export const posters: Poster[] = [
  {
    key: "motto",
    tag: "Motto",
    tone: "amber",
    title: "Measure Twice, Cut Once, Ship Always",
    quote: "“Measure twice, cut once, ship always.”",
    quoteStyle: "hand",
    caption: "Engineering Ethos",
    story:
      "My personal motto. High engineering precision and deliberate preparation, coupled with an unrelenting commitment to ship finished products to users.",
    image: "/posters/motto.jpg",
    rotate: 3,
    aspect: "3/4",
  },
  {
    key: "ppo",
    tag: "Standard",
    tone: "sky",
    title: "Pixel-Perfect Obsession (PPO)",
    quote: "“If it's off by 2px, I'd notice it.”",
    quoteStyle: "mono",
    caption: "PPO Craft",
    story:
      "“If it's off by 2px, I'd notice it.” Balancing relentless craft and visual rigor with scalable system architecture.",
    image: "/posters/ppo.jpg",
    rotate: -2,
    aspect: "3/4",
  },
  {
    key: "process",
    tag: "Process",
    tone: "emerald",
    title: "Public by Default",
    quote: "Public by default & shipping",
    quoteStyle: "hand",
    caption: "240+ commits",
    story:
      "Building in the open, sharing code, process, and architectural decisions. Receptive to constructive critique and continuous learning.",
    image: "/posters/process.jpg",
    rotate: 4,
    aspect: "4/3",
  },
  {
    key: "drive",
    tag: "Drive",
    tone: "rose",
    title: "“I Have to Finish This” Mentality",
    quote: "“Can't sit straight without seeing a task through.”",
    quoteStyle: "serif",
    caption: "Ownership",
    story:
      "Unable to sit straight without seeing a task through to clean completion. Ownership from inception to production.",
    image: "/posters/drive.jpg",
    rotate: -1.5,
    aspect: "3/4",
  },
];
