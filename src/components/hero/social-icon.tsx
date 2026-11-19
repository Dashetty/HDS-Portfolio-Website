import type { SVGProps } from "react";

import type { SocialIcon as SocialIconName } from "@/content/site";

type Props = SVGProps<SVGSVGElement> & { name: SocialIconName };

export function SocialIcon({ name, ...props }: Props) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    ...props,
  } as const;

  if (name === "github") {
    return (
      <svg {...common}>
        <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 4.1 5.4 4.4 5.4 4.4a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 10.8c0 4.6 2.7 5.7 5.5 6-.4.4-.6 1.1-.6 2.1V21" />
        <path d="M15 19.5c.5.8 1.2 1.2 2 1" strokeDasharray="1 2" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg {...common}>
        <path d="M3.5 6.5C3.3 4.8 4.6 3.5 6.5 3.3c3.6-.3 7.8-.2 11.2.2 1.8.2 3.1 1.6 3.1 3.4.1 3.7.2 7.7-.2 11.4-.2 1.8-1.5 3.1-3.3 3.2-3.8.3-7.8.2-11.6-.1-1.7-.1-3-1.5-3.1-3.2-.2-3.8-.2-7.9.9-11.7z" />
        <circle cx="8" cy="8.5" r="1" fill="currentColor" />
        <path d="M8 12v5.5" />
        <path d="M12 17.5v-5.5m0 2c.4-1.5 1.3-2 2.5-2 1.7 0 2.5 1 2.5 3v4.5" />
      </svg>
    );
  }

  if (name === "source") {
    return (
      <svg {...common}>
        <path d="M4.5 4.5l14.8 15m.2-15L4.7 19.5" />
        <path d="M6 4l12.5 13M18.5 4.5L7.5 18" strokeDasharray="2 3" opacity="0.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M3.5 6.5C3.4 5.3 4.4 4.5 5.5 4.4c4.3-.3 8.8-.2 13 .1 1.2.1 2.1 1 2.2 2.2.2 3.6.2 7.2-.1 10.8-.1 1.2-1.1 2.1-2.3 2.1-4.2.2-8.6.2-12.8-.2-1.1-.1-2-1-2.1-2.2-.3-3.6-.3-7.2.1-10.7z" />
      <path d="M4 6l7.4 6.2c.4.3.9.3 1.3 0L20 6" />
      <path d="M4 18l5.5-5M20 18l-5.5-5" strokeDasharray="1.5 2.5" opacity="0.6" />
    </svg>
  );
}
