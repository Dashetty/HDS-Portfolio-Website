"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { Tape } from "@/components/ui/tape";
import { bio, site, socials, type BioSegment } from "@/content/site";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { useTypewriter } from "@/hooks/use-typewriter";
import { markerColors } from "@/lib/accents";
import { cn } from "@/lib/utils";

import { SocialIcon } from "./social-icon";

function Marker({
  segment,
  index,
  revealed,
  reduced,
}: {
  segment: BioSegment;
  index: number;
  revealed: boolean;
  reduced: boolean;
}) {
  return (
    <span className="group/hl relative isolate mx-0.5 inline-block">
      <motion.span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-[-3px] top-[1px] bottom-[1px] z-0 rounded-xs",
          markerColors[segment.marker!],
        )}
        style={{ transformOrigin: "left" }}
        initial={false}
        animate={{ scaleX: revealed ? 1 : 0, rotate: segment.rotate ?? 0 }}
        transition={
          reduced
            ? { duration: 0 }
            : revealed
              ? { duration: 0.5, ease: "easeOut", delay: index * 0.18 }
              : { duration: 0 }
        }
      />
      <span className="relative z-10 font-semibold text-neutral-900 dark:text-neutral-100">
        {segment.text}
      </span>
    </span>
  );
}

export function NotebookCard() {
  const reduced = useReducedMotion() ?? false;
  const sound = useTypingSound();

  const [started, setStarted] = useState(false);
  const [underlineState, setUnderlineState] = useState(false);
  const [marksState, setMarksState] = useState(false);

  const underline = reduced || underlineState;
  const marks = reduced || marksState;

  const playRef = useRef(sound.play);

  useEffect(() => {
    playRef.current = sound.play;
  });

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), 400);
    return () => clearTimeout(timeout);
  }, []);

  const { typed, done, replay } = useTypewriter(site.displayName, {
    speed: 70,
    enabled: started && !reduced,
    onChar: () => playRef.current(50),
  });

  const visibleName = reduced ? site.displayName : typed;

  useEffect(() => {
    if (!started || reduced || !done) return;

    let second: ReturnType<typeof setTimeout> | undefined;
    const first = setTimeout(() => {
      setUnderlineState(true);
      playRef.current(120);
      second = setTimeout(() => {
        setMarksState(true);
        playRef.current(70);
      }, 250);
    }, 250);

    return () => {
      clearTimeout(first);
      if (second) clearTimeout(second);
    };
  }, [started, done, reduced]);

  function handleReplay() {
    setUnderlineState(false);
    setMarksState(false);
    setStarted(true);
    replay();
  }

  let markerIndex = 0;

  return (
    <div className="relative z-10 mx-auto mt-2 w-full max-w-[560px] sm:mt-4">
      <Tape className="-top-3 left-10 h-6 w-16 -rotate-2 sm:left-14 sm:w-20" />

      <div className="relative rounded-2xl border border-neutral-200/90 bg-[#fdfbf7] p-6 shadow-[0_12px_40px_rgb(0,0,0,0.06)] transition-colors duration-300 sm:p-8 dark:border-neutral-800/90 dark:bg-[#12131a] dark:shadow-[0_16px_50px_rgb(0,0,0,0.45)]">
        <div className="flex items-start gap-4 sm:gap-6">
          <div className="relative shrink-0">
            <Tape className="-top-2.5 left-1/2 h-3 w-11 -translate-x-1/2 -rotate-2" />

            <button
              type="button"
              onClick={handleReplay}
              title="Click to replay writing & sound"
              aria-label="Replay handwriting and sound"
              className="group block rotate-[2.5deg] cursor-pointer rounded-xs border-[2.5px] border-white bg-white p-1 shadow-[0_4px_16px_rgba(0,0,0,0.1)] ring-1 ring-black/10 transition-all duration-300 ease-out hover:rotate-0 hover:scale-105 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none dark:border-neutral-800 dark:bg-neutral-800 dark:shadow-[0_6px_20px_rgba(0,0,0,0.6)] dark:ring-white/15"
            >
              <span className="relative block h-20 w-20 overflow-hidden rounded-xs bg-neutral-200 sm:h-24 sm:w-24 dark:bg-neutral-900">
                <Image
                  src={site.avatar}
                  alt={site.name}
                  fill
                  priority
                  sizes="96px"
                  className="object-cover brightness-[0.99] contrast-[1.05] saturate-[0.95] transition-transform duration-300 group-hover:scale-105"
                />
                <span className="halftone-overlay pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply dark:mix-blend-screen" />
              </span>
              <span className="block border-t border-neutral-100 bg-white px-1 py-0.5 text-center font-handwriting text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                {site.firstName}
              </span>
            </button>

            <span className="pointer-events-none absolute -bottom-2 -left-1 rotate-[-4deg] font-handwriting text-[10px] text-neutral-400 dark:text-neutral-500">
              ✎ engineer
            </span>
          </div>

          <div className="min-w-0 flex-1 pt-0.5">
            <div className="relative">
              <h1
                aria-label={`hey i am ${site.displayName}`}
                className="font-handwriting text-xl leading-tight font-normal tracking-wide sm:text-2xl md:text-3xl"
              >
                <span aria-hidden="true" className="text-neutral-800 dark:text-neutral-200">
                  hey i am{" "}
                </span>
                <span
                  aria-hidden="true"
                  className="relative isolate inline-block font-normal text-blue-600 dark:text-sky-400"
                >
                  <span className="pointer-events-none absolute inset-x-[-4px] top-1 bottom-0.5 z-0 -rotate-1 rounded-xs bg-amber-200/80 dark:bg-amber-400/40" />
                  <span className="relative z-10">{visibleName || "\u00A0"}</span>
                </span>
              </h1>

              <svg
                aria-hidden="true"
                className="mt-0.5 h-2 w-full max-w-[220px] text-neutral-700 opacity-90 transition-all duration-700 sm:h-2.5 dark:text-neutral-300"
                viewBox="0 0 240 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M2 7C50 2 120 3 238 6C170 9 60 8 12 9"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={{ pathLength: underline ? 1 : 0 }}
                  transition={{ duration: underline ? 0.8 : 0, ease: "easeInOut" }}
                />
              </svg>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <span
                title={site.location}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-400"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                builder · manipal
              </span>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay handwriting and sound"
                title="Replay handwriting & sound"
                className="cursor-pointer rounded p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-800 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={sound.toggleMuted}
                aria-label={sound.muted ? "Unmute typing sound" : "Mute typing sound"}
                title="Toggle typing audio"
                className="cursor-pointer rounded p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-800 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
              >
                {sound.muted ? (
                  <VolumeX className="h-3.5 w-3.5" strokeWidth={2.2} />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" strokeWidth={2.2} />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2 font-mono text-[12px] leading-relaxed text-neutral-700 sm:text-[13px] dark:text-neutral-300">
          {bio.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>
              {paragraph.map((segment, segmentIndex) => {
                if (!segment.marker) {
                  return <span key={segmentIndex}>{segment.text}</span>;
                }

                const index = markerIndex++;
                return (
                  <Marker
                    key={segmentIndex}
                    segment={segment}
                    index={index}
                    revealed={marks}
                    reduced={reduced}
                  />
                );
              })}
            </p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-neutral-200/60 pt-4 sm:gap-2.5 dark:border-neutral-800/60">
          <span className="mr-1 rotate-[-2deg] font-handwriting text-xs text-neutral-400 select-none dark:text-neutral-500">
            ✎ socials ➔
          </span>

          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} profile`}
              style={{ "--tilt": social.rotate } as CSSProperties}
              className={cn(
                "group inline-flex rotate-[var(--tilt)] cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 bg-white/60 px-3 py-1 text-neutral-700 shadow-xs backdrop-blur-xs transition-all duration-300 hover:rotate-0 hover:scale-105 hover:border-neutral-800 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none dark:border-neutral-700 dark:bg-neutral-900/60 dark:text-neutral-300 dark:hover:border-neutral-300",
                social.hover,
              )}
            >
              <SocialIcon name={social.icon} className="h-3.5 w-3.5" />
              <span className="font-handwriting text-xs text-neutral-800 dark:text-neutral-200">
                {social.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
