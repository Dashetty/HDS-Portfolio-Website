import Image from "next/image";
import { ArrowUpRight, FileText, Mail } from "lucide-react";

import { IstClock } from "@/components/site/ist-clock";
import { LinkPreview } from "@/components/ui/link-preview";
import { Tape } from "@/components/ui/tape";
import { resumes, site } from "@/content/site";

import { RoleMorph } from "./role-morph";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto w-full max-w-[1040px] px-6 pt-10 pb-10 sm:px-10 md:pt-24 md:pb-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_268px] md:gap-14">
        <div className="min-w-0">
          <div className="hero-enter flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[var(--color-text-muted)]">
            <RoleMorph />
            <span aria-hidden="true">·</span>
            <IstClock />
          </div>

          <h1 className="hero-enter hero-delay-1 mt-4 font-display text-[2.6rem] leading-[1.0] font-medium tracking-[-0.035em] text-balance text-[var(--color-text-primary)] sm:text-[3.5rem] md:text-[4rem]">
            {site.name}
          </h1>

          <p className="hero-enter hero-delay-2 mt-4 max-w-[44ch] text-lg leading-[1.45] text-pretty text-[var(--color-text-secondary)] sm:text-[1.2rem]">
            I build reliable backends, applied AI tools, and clean web apps.
          </p>

          <div className="hero-enter hero-delay-3 mt-6 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={resumes[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-medium text-[#FAF8F4] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--color-primary-hover)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <FileText className="h-4 w-4" strokeWidth={1.75} />
                <span>{resumes[0].label}</span>
              </a>

              <a
                href={resumes[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-[var(--color-text-secondary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <FileText
                  className="h-4 w-4 text-[var(--color-text-secondary)]"
                  strokeWidth={1.75}
                />
                <span>{resumes[1].label}</span>
              </a>
            </div>

            <p className="max-w-[60ch] text-xs leading-[1.55] text-pretty text-[var(--color-text-muted)]">
              <span className="font-medium text-[var(--color-text-secondary)]">Backend &amp; AI</span>{" "}
              is for API, database, and LLM pipeline roles{" "}
              <span className="text-[var(--color-text-muted)]">·</span>{" "}
              <span className="font-medium text-[var(--color-text-secondary)]">
                Full-Stack &amp; AI Automation
              </span>{" "}
              is for product, client-facing, and automation roles.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-[var(--color-text-secondary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <Mail
                  className="h-3.5 w-3.5 text-[var(--color-text-secondary)]"
                  strokeWidth={1.75}
                />
                <span>Email</span>
              </a>

              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-[var(--color-text-secondary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--color-text-muted)] transition-transform duration-180 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>

              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-[var(--color-text-secondary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--color-text-muted)] transition-transform duration-180 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>

              <LinkPreview
                imageSrc={site.blogPreview}
                imageAlt="Skald by Dash blog preview"
                domain={site.blogDomain}
                side="bottom"
                align="start"
              >
                <a
                  href={site.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-[var(--color-text-secondary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <span>Blog</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[var(--color-text-muted)] transition-transform duration-180 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </LinkPreview>
            </div>
          </div>
        </div>

        {/* Single signature craft element: taped archival portrait frame */}
        <div className="hero-enter hero-delay-2 relative mx-auto w-[224px] sm:w-[248px] md:mx-0 md:w-[268px]">
          <Tape className="-top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-2" />

          <figure className="portrait-tilt rounded-xl border border-transparent bg-[var(--color-bg-surface)] p-2 pb-3 shadow-[0_1px_2px_rgba(23,25,23,0.06),0_12px_30px_rgba(23,25,23,0.08)] ring-1 ring-black/[0.07]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-[var(--color-bg-subtle)]">
              <Image
                src={site.portrait}
                alt={site.name}
                fill
                priority
                sizes="(max-width: 768px) 248px, 268px"
                className="object-cover object-top outline-1 -outline-offset-1 outline-black/10"
              />
            </div>

            <figcaption className="mt-2.5 flex items-center justify-between px-0.5">
              <span className="font-display text-xs font-medium text-[var(--color-text-secondary)]">
                {site.shortName}
              </span>
              <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                {site.captionLocation}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
