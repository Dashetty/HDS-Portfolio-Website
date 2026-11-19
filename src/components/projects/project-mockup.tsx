import { ArrowUpRight, Globe, MessageCircle, Play } from "lucide-react";
import type { ComponentType } from "react";

import { SocialIcon } from "@/components/hero/social-icon";
import type { Project, ProjectLinkIcon, ProjectMockup as Mockup } from "@/content/projects";
import { projectAccents } from "@/lib/accents";
import { cn } from "@/lib/utils";

function GithubIcon({ className }: { className?: string }) {
  return <SocialIcon name="github" className={className} />;
}

const linkIcons: Record<ProjectLinkIcon | "arrow", ComponentType<{ className?: string }>> = {
  globe: Globe,
  github: GithubIcon,
  play: Play,
  chat: MessageCircle,
  arrow: ArrowUpRight,
};

function WindowBar({ url, badge, badgeClass }: { url: string; badge: string; badgeClass: string }) {
  return (
    <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/95 px-3 py-2">
      <div className="flex min-w-0 items-center gap-1.5">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500/80" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500/80" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500/80" />
        <span className="ml-2 max-w-[160px] truncate font-mono text-[10px] text-neutral-400">{url}</span>
      </div>
      <span className={cn("ml-2 shrink-0 font-mono text-[9px]", badgeClass)}>{badge}</span>
    </div>
  );
}

function BrowserBody({ mockup }: { mockup: Extract<Mockup, { kind: "browser" }> }) {
  return (
    <div className="flex aspect-video w-full flex-col justify-between bg-neutral-950 p-4 transition-transform duration-300 group-hover:scale-[1.01]">
      <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
        <span className="font-serif text-xs tracking-wider text-amber-200/90">{mockup.brand}</span>
        <span className="font-mono text-[9px] text-neutral-400">{mockup.brandRight}</span>
      </div>
      <div className="my-auto space-y-1 text-center">
        <h4 className="font-serif text-sm font-medium tracking-wide text-neutral-100 sm:text-base">
          {mockup.headline}
        </h4>
        <p className="font-mono text-[10px] text-amber-400/80">{mockup.subline}</p>
      </div>
      <div className="flex items-center justify-between border-t border-neutral-900 pt-2 font-mono text-[9px] text-neutral-500">
        <span>{mockup.footerLeft}</span>
        <span className="text-emerald-400">{mockup.footerRight}</span>
      </div>
    </div>
  );
}

function TerminalBody({ mockup }: { mockup: Extract<Mockup, { kind: "terminal" }> }) {
  const match = mockup.citation.match(/^(\[[^\]]+\]:)([\s\S]*)$/);

  return (
    <div className="flex aspect-video w-full flex-col justify-between bg-neutral-950 p-4 transition-transform duration-300 group-hover:scale-[1.01]">
      <div className="flex items-center justify-between gap-2 border-b border-neutral-800 pb-2">
        <span className="min-w-0 flex-1 truncate font-mono text-[10px] text-purple-300 sm:text-xs">
          {mockup.query}
        </span>
        <span className="hidden shrink-0 font-mono text-[9px] text-emerald-400 sm:inline">
          {mockup.status}
        </span>
      </div>
      <div className="my-auto rounded border border-neutral-800 bg-neutral-900/90 p-2.5 text-left font-mono text-[10px] leading-snug text-neutral-300">
        <span className="font-semibold text-sky-400">{match?.[1]}</span>
        <span>{match?.[2] ?? mockup.citation}</span>
      </div>
      <div className="flex items-center justify-between border-t border-neutral-900 pt-2 font-mono text-[9px] text-neutral-500">
        <span>{mockup.footerLeft}</span>
        <span className="text-purple-400">{mockup.footerRight}</span>
      </div>
    </div>
  );
}

function WhatsAppBody() {
  return (
    <div className="flex aspect-video w-full gap-2 bg-neutral-950 p-3 transition-transform duration-300 group-hover:scale-[1.01]">
      <div className="flex h-full w-12 flex-col items-center gap-2 rounded border border-neutral-800 bg-neutral-900 py-2 opacity-50">
        <span className="h-5 w-5 rounded-full bg-emerald-500/30" />
        <span className="h-5 w-5 rounded-full bg-neutral-800" />
        <span className="h-5 w-5 rounded-full bg-neutral-800" />
      </div>
      <div className="flex h-full flex-1 flex-col justify-between rounded border border-neutral-800 bg-[#0b141a] p-2.5">
        <div className="flex items-center gap-2 border-b border-neutral-800 pb-1.5">
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
          <span className="font-mono text-[10px] font-semibold text-neutral-300">
            Active Conversation [Clean View]
          </span>
        </div>
        <div className="max-w-[80%] self-end rounded-md bg-[#005c4b] p-1.5 font-mono text-[10px] text-neutral-100">
          Sidebar auto-hidden until mouse hover 🚀
        </div>
        <span className="font-mono text-[8px] text-neutral-500">100% Focused Screen Real Estate</span>
      </div>
    </div>
  );
}

function GridBody() {
  return (
    <div className="grid aspect-video w-full grid-cols-4 gap-1.5 bg-neutral-950 p-2.5 transition-transform duration-300 group-hover:scale-[1.01]">
      {Array.from({ length: 12 }).map((_, index) => (
        <div key={index} className="flex flex-col justify-end rounded border border-neutral-800 bg-neutral-900 p-1">
          <span className="mb-1 h-1.5 w-3/4 rounded-xs bg-neutral-700" />
          <span className="h-1 w-1/2 rounded-xs bg-neutral-800" />
        </div>
      ))}
      <div className="col-span-4 flex items-center justify-between rounded border border-emerald-800/60 bg-emerald-950/40 p-1 font-mono text-[9px] text-emerald-300">
        <span>✓ 6-Column Widescreen</span>
        <span>🚫 Zero Shorts Shelves</span>
      </div>
    </div>
  );
}

const badgeClasses: Record<Mockup["kind"], string> = {
  browser: "text-neutral-500",
  terminal: "text-purple-400",
  whatsapp: "text-emerald-400",
  grid: "text-rose-400",
};

export function ProjectMockup({ mockup }: { mockup: Mockup }) {
  return (
    <div className="relative mb-4 overflow-hidden rounded-xl border border-neutral-300/80 bg-neutral-950 shadow-sm dark:border-neutral-700/80">
      <WindowBar url={mockup.url} badge={mockup.badge} badgeClass={badgeClasses[mockup.kind]} />
      {mockup.kind === "browser" ? <BrowserBody mockup={mockup} /> : null}
      {mockup.kind === "terminal" ? <TerminalBody mockup={mockup} /> : null}
      {mockup.kind === "whatsapp" ? <WhatsAppBody /> : null}
      {mockup.kind === "grid" ? <GridBody /> : null}
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const accent = projectAccents[project.accent];

  return (
    <div className="mt-5 flex items-center justify-between border-t border-neutral-200/70 pt-3.5 dark:border-neutral-800/80">
      <div className="flex items-center gap-2">
        {project.links
          .filter((link) => link.primary)
          .map((link) => {
            const Icon = linkIcons[link.icon];
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-1 font-mono text-xs font-semibold transition-colors",
                  accent.link,
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{link.label}</span>
                <linkIcons.arrow className="h-3 w-3" />
              </a>
            );
          })}
      </div>

      {project.links
        .filter((link) => !link.primary)
        .map((link) => {
          const Icon = linkIcons[link.icon];
          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{link.label}</span>
            </a>
          );
        })}
    </div>
  );
}
