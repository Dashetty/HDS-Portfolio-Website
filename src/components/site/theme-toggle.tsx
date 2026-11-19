"use client";

import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { useMounted } from "@/hooks/use-mounted";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group relative inline-flex h-7 w-14 shrink-0 cursor-pointer items-center rounded-full border border-neutral-300 bg-neutral-200 p-0.5 shadow-inner transition-all duration-300 ease-out hover:scale-105 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95 dark:border-neutral-700 dark:bg-neutral-800/90 dark:focus-visible:ring-offset-neutral-950"
    >
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-1.5">
        <Sun
          aria-hidden="true"
          className={cn(
            "h-3.5 w-3.5 text-amber-500 transition-opacity duration-300",
            isDark ? "opacity-25" : "opacity-100",
          )}
        />
        <Moon
          aria-hidden="true"
          className={cn(
            "h-3 w-3 text-indigo-400 transition-opacity duration-300",
            isDark ? "opacity-100" : "opacity-25",
          )}
        />
      </span>

      <motion.span
        animate={{ x: isDark ? 28 : 0 }}
        transition={spring}
        className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white text-indigo-400 shadow-sm ring-1 ring-black/5 dark:bg-neutral-950 dark:ring-neutral-700"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
      </motion.span>
    </button>
  );
}
