import { nav } from "@/content/site";
import { cn } from "@/lib/utils";

import { IstClock } from "./ist-clock";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pt-4 select-none sm:pt-6">
      <div className="pointer-events-auto flex w-[calc(100%-1.25rem)] max-w-4xl items-center justify-between rounded-full border border-neutral-200/80 bg-white/70 px-4 py-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-xl transition-all duration-300 sm:w-[calc(100%-2rem)] sm:px-8 sm:py-3 dark:border-neutral-800/80 dark:bg-neutral-900/70 dark:shadow-[0_8px_30px_rgb(0,0,0,0.35)]">
        <nav className="flex items-center gap-3 font-mono text-xs font-medium text-neutral-600 sm:gap-5 sm:text-sm dark:text-neutral-400">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              {...("external" in item && item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={cn(
                "transition-colors hover:text-neutral-950 dark:hover:text-white",
                item.href === "#home" && "text-neutral-950 dark:text-white",
                "hideOnMobile" in item && item.hideOnMobile && "hidden sm:inline",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-4">
          <IstClock />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
