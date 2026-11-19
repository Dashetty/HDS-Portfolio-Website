import { ArrowUpRight } from "lucide-react";

import { projects } from "@/content/projects";
import { site } from "@/content/site";

import { ProjectCard } from "./project-card";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Highlighted Products and Systems"
      className="relative mx-auto mt-6 mb-24 w-full max-w-4xl scroll-mt-24 px-4 sm:px-6"
    >
      <div className="mb-8 flex flex-col gap-2 border-b border-neutral-200/60 pb-3 sm:flex-row sm:items-baseline sm:justify-between dark:border-neutral-800/60">
        <div>
          <h2 className="flex flex-wrap items-center gap-2 font-handwriting text-2xl text-neutral-800 sm:text-3xl dark:text-neutral-100">
            <span>things i’ve built &amp; shipped</span>
            <span className="font-mono text-xs font-normal text-neutral-400 dark:text-neutral-500">
              ({projects.length} featured)
            </span>
          </h2>
          <p className="mt-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
            Client products, AI query engines, and focused power-user tools.
          </p>
        </div>

        <a
          href={site.repos}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1 font-mono text-xs text-neutral-500 transition-colors hover:text-amber-600 sm:inline-flex dark:text-neutral-400 dark:hover:text-amber-400"
        >
          <span>view all {site.repoCount} repos</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
