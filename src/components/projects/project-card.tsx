import type { Project } from "@/content/projects";
import { projectAccents } from "@/lib/accents";
import { cn } from "@/lib/utils";

import { ProjectLinks, ProjectMockup } from "./project-mockup";

export function ProjectCard({ project }: { project: Project }) {
  const accent = projectAccents[project.accent];
  const stampRotate = Number(project.index) % 2 === 0 ? "rotate-[1.5deg]" : "rotate-[-1.5deg]";

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e7e1d0] bg-[#faf7ee]/95 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_14px_36px_rgba(0,0,0,0.09)] sm:rounded-3xl sm:p-5 dark:border-neutral-800/90 dark:bg-[#12131a]/95 dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute top-0 right-4 z-20 h-4 w-16 -rotate-3 border-y", accent.tape)}
      />

      <div>
        <ProjectMockup mockup={project.mockup} />

        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-handwriting text-xs text-neutral-500 dark:text-neutral-400">
            № {project.index} · {project.meta}
          </span>
          <span
            className={cn(
              "inline-block rounded-[3px] border px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider shadow-2xs",
              accent.stamp,
              stampRotate,
            )}
          >
            {project.stamp}
          </span>
        </div>

        <h3
          className={cn(
            "text-lg font-semibold tracking-tight text-neutral-900 transition-colors sm:text-xl dark:text-neutral-100",
            accent.hoverTitle,
          )}
        >
          {project.title} {project.emoji}
        </h3>
        <p className="mt-0.5 font-handwriting text-xs text-neutral-500 dark:text-neutral-400">
          {project.subtitle}
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-neutral-600 sm:text-[13px] dark:text-neutral-300">
          {project.description}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-neutral-300/70 bg-white/50 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900/50 dark:text-neutral-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <ProjectLinks project={project} />
    </article>
  );
}
