import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { certifications, education } from "@/content/site";

export function CredentialsSection() {
  return (
    <section
      id="background"
      aria-label="Education and Certifications"
      className="mx-auto w-full max-w-[1040px] scroll-mt-24 border-t border-[var(--color-border)]/70 px-6 py-10 sm:px-10 sm:py-14"
    >
      <Reveal>
        <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
          04
        </span>
        <h2 className="mt-1 font-display text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[2.15rem]">
          Background
        </h2>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        <Reveal delay={0.06}>
          <div>
            <h3 className="font-mono text-xs font-medium tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
              Education
            </h3>
            <div className="mt-3">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-base font-semibold text-[var(--color-text-primary)]">
                  {education.school}
                </p>
                <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                  {education.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {education.degree}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <mark className="mark-highlight font-mono tabular-nums">
                  CGPA {education.cgpa}
                </mark>
                <mark className="mark-highlight font-mono">
                  {education.leadership}
                </mark>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div>
            <h3 className="font-mono text-xs font-medium tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
              Certifications
            </h3>
            <ul className="mt-3 divide-y divide-[var(--color-border)]/70">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm leading-[1.5] text-[var(--color-text-primary)]">
                      <mark className="mark-highlight">{cert.title}</mark>
                    </p>
                    <p className="mt-1 font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                  {"href" in cert && cert.href ? (
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-dotted group inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                    >
                      <span>Verify</span>
                      <ArrowUpRight
                        className="h-3 w-3 transition-transform duration-180 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
