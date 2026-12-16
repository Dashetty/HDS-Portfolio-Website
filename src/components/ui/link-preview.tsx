"use client";

import Image from "next/image";
import { HoverCard } from "radix-ui";
import type { ReactNode } from "react";

export function LinkPreview({
  imageSrc,
  imageAlt,
  domain,
  side = "top",
  align = "start",
  children,
}: {
  imageSrc: string;
  imageAlt: string;
  domain: string;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  children: ReactNode;
}) {
  return (
    <HoverCard.Root openDelay={120} closeDelay={90}>
      <HoverCard.Trigger asChild>{children}</HoverCard.Trigger>
      <HoverCard.Portal>
        <HoverCard.Content
          side={side}
          align={align}
          sideOffset={10}
          collisionPadding={16}
          className="preview-card z-50 hidden w-[310px] rounded-xl border border-transparent bg-[var(--color-bg-surface)] p-1.5 shadow-[0_4px_16px_rgba(23,25,23,0.12),0_16px_36px_rgba(23,25,23,0.16)] ring-1 ring-black/[0.08] sm:w-[340px] [@media(hover:hover)_and_(pointer:fine)]:block"
        >
          <div className="flex items-center justify-between px-2 py-1 font-mono text-[11px] text-[var(--color-text-muted)]">
            <span>{domain}</span>
            <span className="text-[var(--color-accent)]">Live preview ↗</span>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[var(--color-bg-subtle)]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="340px"
              className="object-cover object-top outline-1 -outline-offset-1 outline-black/10"
            />
          </div>
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}
