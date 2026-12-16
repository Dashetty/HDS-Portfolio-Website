import { ArrowUpRight } from "lucide-react";

import { LinkPreview } from "@/components/ui/link-preview";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/content/site";

export function WritingSection() {
  return (
    <section
      id="writing"
      aria-label="Writing"
      className="mx-auto w-full max-w-[1040px] scroll-mt-20 border-t border-[var(--color-border)]/70 px-6 py-10 sm:px-10 sm:py-12"
    >
      <Reveal>
        <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
          05
        </span>
        <h2 className="mt-1 font-display text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[2.15rem]">
          Writing
        </h2>

        <LinkPreview
          imageSrc={site.blogPreview}
          imageAlt="Skald by Dash blog preview"
          domain={site.blogDomain}
          side="top"
          align="end"
        >
          <a
            href={site.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 flex flex-col justify-between gap-4 border-y border-[var(--color-border)] py-6 transition-colors duration-200 ease-[var(--ease-out)] hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] sm:flex-row sm:items-center sm:py-7"
          >
            <div>
              <h3 className="font-display text-2xl leading-[1.15] font-medium tracking-[-0.02em] text-[var(--color-text-primary)] transition-colors duration-200 ease-[var(--ease-out)] group-hover:text-[var(--color-accent)] sm:text-[1.75rem]">
                {site.blogName}
              </h3>
              <p className="mt-1.5 max-w-[54ch] text-[15px] leading-[1.55] text-[var(--color-text-secondary)]">
                Notes on backend architecture, applied AI systems, and building software in public.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-[var(--color-text-primary)] transition-colors duration-200 ease-[var(--ease-out)] group-hover:text-[var(--color-accent)]">
              <span>Visit blog</span>
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.5}
              />
            </span>
          </a>
        </LinkPreview>
      </Reveal>
    </section>
  );
}
