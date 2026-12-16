"use client";

import {
  Briefcase,
  FileText,
  GitPullRequest,
  Home,
  Layers,
  PenLine,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { Dock, DockItem, DockSeparator } from "@/components/motion/dock";
import { nav } from "@/content/site";
import { SPRING_LAYOUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

import { ResumeMenu } from "./resume-menu";

const SECTION_IDS = [
  "top",
  "experience",
  "work",
  "open-source",
  "background",
  "writing",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

const MOBILE_DOCK_ITEMS: {
  id: SectionId;
  href: string;
  label: string;
  Icon: typeof Home;
}[] = [
  { id: "top", href: "#top", label: "Home", Icon: Home },
  { id: "experience", href: "#experience", label: "Experience", Icon: Briefcase },
  { id: "work", href: "#work", label: "Selected Work", Icon: Layers },
  { id: "open-source", href: "#open-source", label: "Open Source", Icon: GitPullRequest },
  { id: "writing", href: "#writing", label: "Writing", Icon: PenLine },
];

export function SiteHeader() {
  const [activeId, setActiveId] = useState<SectionId>("top");
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: "-32% 0px -55% 0px", threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop: Centered floating glass pill header */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 hidden justify-center px-6 md:flex">
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)]/75 bg-[var(--color-bg-surface)]/88 px-2 py-1.5 shadow-[0_6px_24px_rgba(23,25,23,0.08),0_1px_3px_rgba(23,25,23,0.05)] backdrop-blur-xl">
          <a
            href="#top"
            onClick={() => setActiveId("top")}
            className="rounded-full px-3 py-1.5 font-display text-sm font-semibold tracking-[-0.02em] text-[var(--color-text-primary)] transition-colors duration-150 hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Hardeep
          </a>

          <span
            aria-hidden="true"
            className="mx-0.5 h-4 w-px bg-[var(--color-border-strong)]/70"
          />

          <nav aria-label="Primary" className="flex items-center gap-0.5 text-[13px]">
            {nav.map((item) => {
              const id = item.href.slice(1) as SectionId;
              const isActive = activeId === id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setActiveId(id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative isolate rounded-full px-3 py-1.5 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
                    isActive
                      ? "text-[var(--color-highlight-ink)]"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={reduce ? { duration: 0 } : SPRING_LAYOUT}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[var(--color-highlight-bg)]"
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <span
            aria-hidden="true"
            className="mx-0.5 h-4 w-px bg-[var(--color-border-strong)]/70"
          />

          <ResumeMenu side="bottom" align="end">
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3.5 py-1.5 text-xs font-medium text-[#FAF8F4] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--color-primary-hover)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Resume</span>
            </button>
          </ResumeMenu>
        </div>
      </header>

      {/* Mobile: Bottom-center floating beUI Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <Dock size={40}>
          {MOBILE_DOCK_ITEMS.map(({ id, href, label, Icon }) => (
            <DockItem
              key={id}
              href={href}
              aria-label={label}
              active={activeId === id}
              onClick={() => setActiveId(id)}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </DockItem>
          ))}
          <DockSeparator />
          <ResumeMenu side="top" align="center">
            <button
              type="button"
              aria-label="Choose a resume"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-primary)] text-[#FAF8F4] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--color-primary-hover)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <FileText className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
          </ResumeMenu>
        </Dock>
      </nav>
    </>
  );
}
