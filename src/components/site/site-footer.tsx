export function SiteFooter() {
  return (
    <footer className="mx-auto mb-10 w-full max-w-4xl px-4 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-2 border-t border-neutral-200/60 pt-6 font-mono text-[11px] text-neutral-500 sm:flex-row dark:border-neutral-800/60 dark:text-neutral-400">
        <span className="rotate-[-1deg] font-handwriting text-xs text-neutral-500 dark:text-neutral-400">
          measure twice, cut once, ship always
        </span>
        <span>built with next.js · motion · tailwind</span>
      </div>
    </footer>
  );
}
