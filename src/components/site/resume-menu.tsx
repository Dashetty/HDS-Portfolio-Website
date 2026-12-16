"use client";

import { ArrowUpRight } from "lucide-react";
import { Popover } from "radix-ui";
import type { ReactNode } from "react";

import { resumes } from "@/content/site";

export function ResumeMenu({
  children,
  side = "bottom",
  align = "end",
}: {
  children: ReactNode;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
}) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>{children}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side={side}
          align={align}
          sideOffset={10}
          collisionPadding={16}
          className="z-50 w-[min(320px,calc(100vw-2rem))] rounded-xl border border-transparent bg-[var(--color-bg-surface)] p-1.5 shadow-[0_4px_16px_rgba(23,25,23,0.12),0_16px_36px_rgba(23,25,23,0.16)] ring-1 ring-black/[0.08]"
        >
          <p className="px-2.5 pt-1.5 pb-1 font-mono text-[11px] text-[var(--color-text-muted)]">
            Pick the resume that fits your role
          </p>
          <ul className="flex flex-col">
            {resumes.map((resume) => (
              <li key={resume.id}>
                <Popover.Close asChild>
                  <a
                    href={resume.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-0.5 rounded-lg px-2.5 py-2 transition-colors duration-150 hover:bg-[var(--color-bg-subtle)] focus-visible:bg-[var(--color-bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <span className="flex items-center justify-between gap-3 font-display text-sm font-medium text-[var(--color-text-primary)] transition-colors duration-150 group-hover:text-[var(--color-accent)]">
                      {resume.label}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]"
                        strokeWidth={1.75}
                      />
                    </span>
                    <span className="text-xs leading-[1.45] text-[var(--color-text-secondary)]">
                      {resume.description}
                    </span>
                  </a>
                </Popover.Close>
              </li>
            ))}
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
