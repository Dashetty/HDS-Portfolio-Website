import { ArrowUpRight } from "lucide-react";

import { HighlightedText } from "@/components/ui/highlighted-text";
import { LinkPreview } from "@/components/ui/link-preview";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  const titleLink = (
    <a
      href={project.primaryHref}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
    >
      {project.title}
    </a>
  );

  return (
    <article className="group border-t border-[var(--color-border)] py-6 transition-colors duration-200 ease-[var(--ease-out)] hover:border-[var(--color-accent)] sm:py-7">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-12">
        <div className="min-w-0">
          <h3 className="font-display text-[1.75rem] leading-[1.06] font-medium tracking-[-0.03em] text-[var(--color-text-primary)] transition-colors duration-200 ease-[var(--ease-out)] group-hover:text-[var(--color-accent)] sm:text-[2.35rem]">
            {project.preview ? (
              <LinkPreview
                imageSrc={project.preview.src}
                imageAlt={project.preview.alt}
                domain={project.preview.domain}
                side="top"
                align="start"
              >
                {titleLink}
              </LinkPreview>
            ) : (
              titleLink
            )}
          </h3>

          <p className="mt-2 max-w-[54ch] text-[15px] leading-[1.55] text-pretty text-[var(--color-text-secondary)] transition-colors duration-200 ease-[var(--ease-out)] group-hover:text-[var(--color-accent)]">
            <HighlightedText parts={project.summary} />
          </p>

          <p className="mt-2.5 font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
            {project.stack.join(" · ")}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 md:items-end">
          {project.chips.map((chip) => (
            <span key={chip.label} className="split-chip">
              <span className="split-chip-label">{chip.label}</span>
              <span className="split-chip-value">{chip.value}</span>
            </span>
          ))}

          <div className="mt-1.5 flex items-center gap-4">
            {project.secondaryLink ? (
              <a
                href={project.secondaryLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-dotted font-mono text-xs font-medium text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
              >
                {project.secondaryLink.label}
              </a>
            ) : null}

            <a
              href={project.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="inline-flex items-center justify-center rounded-sm p-1 text-[var(--color-text-primary)] transition-[transform,color] duration-200 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
            >
              <ArrowUpRight className="h-5 w-5" strokeWidth={1.4} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
