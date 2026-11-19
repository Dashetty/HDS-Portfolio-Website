import type { Accent } from "@/content/projects";
import type { MarkerColor } from "@/content/site";
import type { PosterTone } from "@/content/posters";

export const markerColors: Record<MarkerColor, string> = {
  amber: "bg-amber-200 dark:bg-amber-400/35",
  sky: "bg-sky-200 dark:bg-sky-400/35",
  orange: "bg-orange-200 dark:bg-orange-400/35",
  emerald: "bg-emerald-200 dark:bg-emerald-400/35",
};

type ProjectAccent = {
  tape: string;
  hoverTitle: string;
  stamp: string;
  link: string;
};

export const projectAccents: Record<Accent, ProjectAccent> = {
  amber: {
    tape: "border-amber-300/60 bg-amber-200/80 dark:border-amber-400/30 dark:bg-amber-300/25",
    hoverTitle: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
    stamp:
      "border-amber-400/80 bg-amber-50/80 text-amber-800 dark:border-amber-500/60 dark:bg-amber-950/40 dark:text-amber-300",
    link: "text-amber-600 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300",
  },
  purple: {
    tape: "border-purple-300/60 bg-purple-200/80 dark:border-purple-400/30 dark:bg-purple-300/25",
    hoverTitle: "group-hover:text-purple-600 dark:group-hover:text-purple-400",
    stamp:
      "border-purple-400/80 bg-purple-50/80 text-purple-800 dark:border-purple-500/60 dark:bg-purple-950/40 dark:text-purple-300",
    link: "text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300",
  },
  sky: {
    tape: "border-sky-300/60 bg-sky-200/80 dark:border-sky-400/30 dark:bg-sky-300/25",
    hoverTitle: "group-hover:text-sky-600 dark:group-hover:text-sky-400",
    stamp:
      "border-sky-400/80 bg-sky-50/80 text-sky-800 dark:border-sky-500/60 dark:bg-sky-950/40 dark:text-sky-300",
    link: "text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300",
  },
  emerald: {
    tape: "border-emerald-300/60 bg-emerald-200/80 dark:border-emerald-400/30 dark:bg-emerald-300/25",
    hoverTitle: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
    stamp:
      "border-emerald-400/80 bg-emerald-50/80 text-emerald-800 dark:border-emerald-500/60 dark:bg-emerald-950/40 dark:text-emerald-300",
    link: "text-emerald-600 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300",
  },
};

export const posterTones: Record<PosterTone, string> = {
  amber: "text-amber-400",
  sky: "text-sky-400",
  emerald: "text-emerald-400",
  rose: "text-rose-400",
};
