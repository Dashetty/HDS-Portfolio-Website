import { ArrowUpRight } from "lucide-react";

import { HighlightedText } from "@/components/ui/highlighted-text";
import { Reveal } from "@/components/ui/reveal";
import { openSourceContributions } from "@/content/projects";
import { site } from "@/content/site";

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      aria-label="Open Source Contributions"
      className="mx-auto w-full max-w-[1040px] scroll-mt-20 border-t border-[var(--color-border)]/70 px-6 py-10 sm:px-10 sm:py-14"
    >
      <Reveal>
        <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
          03
        </span>

        <div className="mt-1 mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[2.15rem]">
            Open Source
          </h2>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-dotted group inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
          >
            <span>GitHub profile</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-180 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </a>
        </div>
      </Reveal>

      <ul className="border-b border-[var(--color-border)]">
        {openSourceContributions.map((item, index) => (
          <li
            key={item.repo}
            className="group border-t border-[var(--color-border)] py-4 transition-colors duration-200 ease-[var(--ease-out)] hover:border-[var(--color-accent)] sm:py-5"
          >
            <Reveal delay={index * 0.05}>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start sm:gap-8">
                <div className="min-w-0">
                  <p className="font-display text-xl leading-[1.2] font-medium tracking-[-0.02em] text-[var(--color-text-primary)] transition-colors duration-200 ease-[var(--ease-out)] group-hover:text-[var(--color-accent)] sm:text-[1.35rem]">
                    {item.repo}
                  </p>
                  <p className="mt-1 max-w-[58ch] text-[15px] leading-[1.55] text-pretty text-[var(--color-text-secondary)]">
                    <HighlightedText parts={item.summary} />
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 pt-0.5">
                  {item.prs.map((pr) => (
                    <a
                      key={pr.href}
                      href={pr.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={pr.title}
                      className="split-chip group/pr transition-transform duration-150 ease-[var(--ease-out)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                    >
                      <span className="split-chip-label">PR</span>
                      <span className="split-chip-value inline-flex items-center gap-0.5">
                        <span>{pr.label}</span>
                        <ArrowUpRight
                          className="h-3 w-3 transition-transform duration-150 ease-[var(--ease-out)] group-hover/pr:translate-x-0.5 group-hover/pr:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
