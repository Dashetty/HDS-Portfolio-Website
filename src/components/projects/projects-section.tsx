import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

import { ProjectCard } from "./project-card";

export function ProjectsSection() {
  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="mx-auto w-full max-w-[1040px] scroll-mt-20 border-t border-[var(--color-border)]/70 px-6 py-10 sm:px-10 sm:py-14"
    >
      <Reveal>
        <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
          02
        </span>

        <div className="mt-1 mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[2.15rem]">
            Selected Work
          </h2>

          <a
            href={site.repos}
            target="_blank"
            rel="noopener noreferrer"
            className="link-dotted group inline-flex items-center gap-1 font-mono text-xs font-medium tabular-nums text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
          >
            <span>All {site.repoCount} repos</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-180 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </a>
        </div>
      </Reveal>

      <div className="border-b border-[var(--color-border)]">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.06}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
