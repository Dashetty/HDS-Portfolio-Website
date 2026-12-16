"use client";

import { motion, useReducedMotion } from "motion/react";
import { createContext, useContext, useId, type ReactNode } from "react";

import { SPRING_LAYOUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

type DockContextValue = {
  size: number;
  pillLayoutId: string;
};

const DockContext = createContext<DockContextValue | null>(null);

export function Dock({
  children,
  className,
  size = 42,
}: {
  children: ReactNode;
  className?: string;
  size?: number;
}) {
  const pillLayoutId = useId();

  return (
    <DockContext.Provider value={{ size, pillLayoutId }}>
      <div
        className={cn(
          "inline-flex h-auto items-center gap-1 rounded-full border border-[var(--color-border-strong)]/80 bg-[var(--color-bg-surface)]/92 px-2 py-1.5 shadow-[0_8px_28px_rgba(23,25,23,0.14),0_2px_8px_rgba(23,25,23,0.08)] backdrop-blur-xl",
          className,
        )}
      >
        {children}
      </div>
    </DockContext.Provider>
  );
}

export function DockItem({
  children,
  className,
  onClick,
  href,
  external,
  active = false,
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  active?: boolean;
  "aria-label"?: string;
}) {
  const dock = useContext(DockContext);
  const reduce = useReducedMotion() ?? false;
  const size = dock?.size ?? 42;
  const pillLayoutId = dock?.pillLayoutId ?? "dock-pill";

  const pill = active ? (
    <motion.span
      layoutId={pillLayoutId}
      transition={reduce ? { duration: 0 } : SPRING_LAYOUT}
      className="pointer-events-none absolute inset-0.5 -z-10 rounded-full bg-[var(--color-highlight-bg)]"
    />
  ) : null;

  const baseClass = cn(
    "relative isolate inline-flex shrink-0 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-[transform,color] duration-150 ease-[var(--ease-out)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
    active && "text-[var(--color-accent)]",
    className,
  );

  const style = { width: size, height: size };

  if (href) {
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        aria-label={ariaLabel}
        aria-current={active ? "page" : undefined}
        onClick={onClick}
        style={style}
        className={baseClass}
      >
        {pill}
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      style={style}
      className={cn("cursor-pointer", baseClass)}
    >
      {pill}
      {children}
    </button>
  );
}

export function DockSeparator({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mx-0.5 h-5 w-px shrink-0 self-center bg-[var(--color-border-strong)]/80",
        className,
      )}
    />
  );
}
