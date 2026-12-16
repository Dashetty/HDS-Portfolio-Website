import { FileText } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { resumes, site } from "@/content/site";

import { CopyEmail } from "./copy-email";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1040px] px-6 pt-10 pb-24 sm:px-10 sm:pt-12 md:pb-12">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-t border-[var(--color-border)] pt-10 pb-10 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl leading-[1.15] font-medium tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[1.85rem]">
              Always happy to connect.
            </h2>
            <p className="mt-1.5 max-w-[52ch] text-[15px] leading-[1.55] text-pretty text-[var(--color-text-secondary)]">
              Whether you’re hiring for Full Stack, Backend, or Applied AI roles or just
              want to talk engineering, I’d love to hear from you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {resumes.map((resume, index) => (
              <a
                key={resume.id}
                href={resume.href}
                target="_blank"
                rel="noopener noreferrer"
                title={resume.description}
                className={
                  index === 0
                    ? "inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-medium text-[#FAF8F4] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--color-primary-hover)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                    : "inline-flex items-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-[var(--color-text-secondary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
                }
              >
                <FileText
                  className={
                    index === 0
                      ? "h-4 w-4"
                      : "h-4 w-4 text-[var(--color-text-secondary)]"
                  }
                  strokeWidth={1.75}
                />
                <span>{resume.label}</span>
              </a>
            ))}
            <CopyEmail />
          </div>
        </div>
      </Reveal>

      <div className="flex flex-col items-start justify-between gap-3 border-t border-[var(--color-border)]/70 pt-6 text-sm text-[var(--color-text-secondary)] sm:flex-row sm:items-center">
        <p className="font-display font-medium text-[var(--color-text-secondary)]">
          {site.motto}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-dotted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-dotted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
          >
            LinkedIn
          </a>
          <a
            href={site.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="link-dotted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
          >
            Blog
          </a>
        </div>
      </div>
    </footer>
  );
}
