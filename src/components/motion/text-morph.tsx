"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

import { EASE_OUT, SPRING_LAYOUT, SPRING_LETTER, SPRING_SWAP } from "@/lib/ease";
import { cn } from "@/lib/utils";

type Glyph = {
  id: number;
  char: string;
};

type MorphState = {
  text: string;
  nextId: number;
  glyphs: Glyph[];
  keptIds: Set<number>;
  enterOrder: Map<number, number>;
  leaveOrder: Map<number, number>;
  enterAnchor: Map<number, number>;
  leaveAnchor: Map<number, number>;
};

const STAGGER_IN = 0.03;
const STAGGER_OUT = 0.018;
const RISE = 7;
const FADE_IN = { duration: 0.16, ease: EASE_OUT } as const;
const FADE_OUT = { duration: 0.12, ease: EASE_OUT } as const;

function lcsPairs(prev: Glyph[], nextChars: string[]): [number, number][] {
  const m = prev.length;
  const n = nextChars.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0),
  );

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (prev[i].char === nextChars[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const pairs: [number, number][] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (prev[i].char === nextChars[j]) {
      pairs.push([i, j]);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }
  return pairs;
}

function buildInitial(text: string): MorphState {
  let nextId = 0;
  const glyphs = Array.from(text).map((char) => ({
    id: nextId++,
    char,
  }));
  return {
    text,
    nextId,
    glyphs,
    keptIds: new Set(glyphs.map((g) => g.id)),
    enterOrder: new Map(),
    leaveOrder: new Map(),
    enterAnchor: new Map(),
    leaveAnchor: new Map(),
  };
}

function buildTransition(prev: MorphState, nextText: string): MorphState {
  const nextChars = Array.from(nextText);
  const pairs = lcsPairs(prev.glyphs, nextChars);
  const prevToNext = new Map<number, number>(pairs);
  const nextToPrev = new Map<number, number>(pairs.map(([pi, ni]) => [ni, pi]));

  const keptIds = new Set<number>();
  const enterOrder = new Map<number, number>();
  const leaveOrder = new Map<number, number>();
  const enterAnchor = new Map<number, number>();
  const leaveAnchor = new Map<number, number>();

  let nextId = prev.nextId;
  let lastKeptId = -1;
  let enterSeq = 0;
  const glyphs: Glyph[] = nextChars.map((char, ni) => {
    const pi = nextToPrev.get(ni);
    if (pi !== undefined) {
      const id = prev.glyphs[pi].id;
      keptIds.add(id);
      lastKeptId = id;
      return { id, char };
    }
    const id = nextId++;
    enterOrder.set(id, enterSeq++);
    if (lastKeptId !== -1) enterAnchor.set(id, lastKeptId);
    return { id, char };
  });

  const leaving: { id: number; anchor: number }[] = [];
  let prevKeptId = -1;
  for (let pi = 0; pi < prev.glyphs.length; pi++) {
    const g = prev.glyphs[pi];
    if (prevToNext.has(pi)) {
      prevKeptId = g.id;
    } else {
      leaving.push({ id: g.id, anchor: prevKeptId });
    }
  }

  leaving.reverse().forEach((item, idx) => {
    leaveOrder.set(item.id, idx);
    if (item.anchor !== -1) leaveAnchor.set(item.id, item.anchor);
  });

  return {
    text: nextText,
    nextId,
    glyphs,
    keptIds,
    enterOrder,
    leaveOrder,
    enterAnchor,
    leaveAnchor,
  };
}

function drawnX(el: HTMLElement): number {
  const transform = getComputedStyle(el).transform;
  if (!transform || transform === "none") return 0;
  return new DOMMatrixReadOnly(transform).m41;
}

export function TextMorph({
  children: text,
  className,
}: {
  children: string;
  className?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const nodesRef = useRef(new Map<number, HTMLSpanElement>());
  const prevXRef = useRef(new Map<number, number>());

  const [morph, setMorph] = useState<MorphState>(() => buildInitial(text));
  const [width, setWidth] = useState<number | undefined>(undefined);

  if (morph.text !== text) {
    setMorph(buildTransition(morph, text));
  }

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const origin = root.getBoundingClientRect().left;
    const nextX = new Map<number, number>();

    for (const glyph of morph.glyphs) {
      const el = nodesRef.current.get(glyph.id);
      if (!el) continue;
      nextX.set(glyph.id, el.getBoundingClientRect().left - origin - drawnX(el));
    }

    setWidth(root.offsetWidth);

    if (!reduce) {
      const travel = (id: number | undefined): number => {
        if (id === undefined) return 0;
        const before = prevXRef.current.get(id);
        const after = nextX.get(id);
        if (before === undefined || after === undefined) return 0;
        return after - before;
      };

      for (const glyph of morph.glyphs) {
        const el = nodesRef.current.get(glyph.id);
        if (!el) continue;
        if (morph.keptIds.has(glyph.id)) {
          const dx = travel(glyph.id);
          if (Math.abs(dx) > 0.5) {
            animate(el, { x: [drawnX(el) - dx, 0] }, SPRING_LAYOUT);
          }
        } else {
          const anchor = morph.enterAnchor.get(glyph.id);
          const dx = travel(anchor);
          if (Math.abs(dx) > 0.5) {
            animate(el, { x: [-dx, 0] }, SPRING_LAYOUT);
          }
        }
      }

      for (const [id, anchor] of morph.leaveAnchor) {
        const el = nodesRef.current.get(id);
        if (!el) continue;
        const dx = travel(anchor);
        if (Math.abs(dx) > 0.5) {
          animate(el, { x: drawnX(el) + dx }, SPRING_LAYOUT);
        }
      }
    }

    prevXRef.current = nextX;
  }, [morph, reduce]);

  return (
    <motion.span
      initial={false}
      animate={width === undefined ? undefined : { width }}
      transition={reduce ? { duration: 0 } : SPRING_SWAP}
      className={cn("inline-block align-bottom whitespace-pre", className)}
    >
      <span className="sr-only">{text}</span>
      <span ref={rootRef} aria-hidden="true" className="relative inline-flex whitespace-pre">
        <AnimatePresence initial={false} mode="popLayout" custom={morph}>
          {morph.glyphs.map((glyph) => (
            <motion.span
              key={glyph.id}
              ref={(node) => {
                if (node) nodesRef.current.set(glyph.id, node);
                else nodesRef.current.delete(glyph.id);
              }}
              className="inline-block"
              custom={morph}
              variants={{
                enter: { opacity: 0, y: reduce ? 0 : RISE },
                shown: (m: MorphState) => {
                  const delay = reduce
                    ? 0
                    : (m.enterOrder.get(glyph.id) ?? 0) * STAGGER_IN;
                  return {
                    opacity: 1,
                    y: 0,
                    transition: {
                      y: { ...SPRING_LETTER, delay },
                      opacity: { ...FADE_IN, delay },
                    },
                  };
                },
                gone: (m: MorphState) => {
                  const delay = reduce
                    ? 0
                    : (m.leaveOrder.get(glyph.id) ?? 0) * STAGGER_OUT;
                  return {
                    opacity: 0,
                    y: reduce ? 0 : RISE,
                    transition: {
                      y: { ...SPRING_LETTER, delay },
                      opacity: { ...FADE_OUT, delay },
                    },
                  };
                },
              }}
              initial="enter"
              animate="shown"
              exit="gone"
            >
              {glyph.char}
            </motion.span>
          ))}
        </AnimatePresence>
      </span>
    </motion.span>
  );
}
