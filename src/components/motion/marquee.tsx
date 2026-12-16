import { Children, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export type MarqueeProps = {
  children: ReactNode;
  direction?: "left" | "right" | "up" | "down";
  speed?: number;
  pauseOnHover?: boolean;
  gap?: string;
  className?: string;
  fade?: boolean;
};

export function Marquee({
  children,
  direction = "left",
  speed = 30,
  pauseOnHover = true,
  gap = "0.75rem",
  className,
  fade = true,
}: MarqueeProps) {
  const vertical = direction === "up" || direction === "down";
  const reverse = direction === "right" || direction === "down";
  const items = Children.toArray(children);

  return (
    <div
      className={cn(
        "group relative flex flex-nowrap overflow-hidden",
        vertical
          ? "flex-col motion-reduce:overflow-y-auto"
          : "flex-row motion-reduce:overflow-x-auto",
        fade &&
          !vertical &&
          "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        fade &&
          vertical &&
          "[mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
      style={{ "--gap": gap, gap } as CSSProperties}
    >
      {[0, 1].map((dup) => (
        <div
          key={dup}
          aria-hidden={dup === 1 || undefined}
          inert={dup === 1 || undefined}
          style={{
            animationDuration: `${speed}s`,
            animationDirection: reverse ? "reverse" : "normal",
            gap,
          }}
          className={cn(
            "flex shrink-0 items-center",
            vertical ? "flex-col animate-marquee-vertical" : "flex-row animate-marquee",
            pauseOnHover &&
              "[@media(hover:hover)_and_(pointer:fine)]:group-hover:[animation-play-state:paused]",
            "motion-reduce:animate-none",
            dup === 1 && "motion-reduce:hidden",
          )}
        >
          {items.map((child, i) => (
            <div key={i} className="shrink-0">
              {child}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
