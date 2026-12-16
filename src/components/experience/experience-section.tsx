import { HighlightedText } from "@/components/ui/highlighted-text";
import { Reveal } from "@/components/ui/reveal";
import { experience } from "@/content/site";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="mx-auto w-full max-w-[1040px] scroll-mt-20 border-t border-[var(--color-border)]/70 px-6 py-10 sm:px-10 sm:py-12"
    >
      <Reveal>
        <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
          01
        </span>
        <h2 className="mt-1 font-display text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[2.15rem]">
          Experience
        </h2>

        <div className="mt-6 space-y-6">
          {experience.map((item) => (
            <div key={item.company}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-lg leading-[1.25] font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-xl">
                    {item.role} · {item.company}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--color-text-muted)]">
                    {item.location}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                  {item.period}
                </span>
              </div>

              <ul className="mt-3 max-w-[64ch] list-disc space-y-1.5 pl-5 text-[15px] leading-[1.6] text-[var(--color-text-secondary)]">
                {item.bullets.map((bullet, index) => (
                  <li key={index}>
                    <HighlightedText parts={bullet} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
