"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { TextMorph } from "@/components/motion/text-morph";

const ROLES = [
  "Full Stack roles",
  "Backend roles",
  "Applied AI roles",
] as const;

export function RoleMorph() {
  const reduce = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [reduce, paused]);

  if (reduce) {
    return (
      <mark className="mark-highlight text-xs">
        Open to Full Stack, Backend &amp; Applied AI roles
      </mark>
    );
  }

  return (
    <mark
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mark-highlight inline-flex items-baseline gap-1 text-xs"
    >
      <span>Open to</span>
      <TextMorph>{ROLES[index]}</TextMorph>
    </mark>
  );
}
