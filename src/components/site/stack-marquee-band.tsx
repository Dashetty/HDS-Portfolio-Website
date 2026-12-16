import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/ui/reveal";
import { skillGroups } from "@/content/site";

const skills = Array.from(new Set(skillGroups.flatMap((group) => group.items)));

export function StackMarqueeBand() {
  return (
    <section
      aria-label="Technical stack"
      className="mx-auto w-full max-w-[1040px] border-t border-[var(--color-border)]/70 px-6 py-4 sm:px-10"
    >
      <Reveal>
        <Marquee speed={32} gap="0.625rem" fade pauseOnHover>
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-block whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--color-text-primary)]"
            >
              {skill}
            </span>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
