"use client";

import { Dialog } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { X } from "lucide-react";

import { Tape } from "@/components/ui/tape";
import { posters, type Poster } from "@/content/posters";
import { posterTones } from "@/lib/accents";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

const quoteStyles: Record<Poster["quoteStyle"], string> = {
  hand: "font-handwriting text-xs leading-snug text-white",
  mono: "font-mono text-[11px] leading-tight font-semibold text-neutral-100",
  serif: "font-serif text-[11px] leading-snug text-neutral-200",
};

const aspectStyles: Record<Poster["aspect"], string> = {
  "3/4": "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
};

function PosterFace({ poster, large = false }: { poster: Poster; large?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between border border-neutral-700/60 bg-neutral-900 text-left",
        large
          ? "aspect-[4/3] rounded-lg p-5"
          : cn("rounded-xs p-3", aspectStyles[poster.aspect]),
      )}
    >
      <span
        className={cn(
          "font-mono font-bold tracking-wider uppercase",
          posterTones[poster.tone],
          large ? "text-[11px]" : "text-[9px]",
        )}
      >
        {poster.tag}
      </span>
      <p className={cn(large ? "font-handwriting text-lg leading-snug text-white" : quoteStyles[poster.quoteStyle])}>
        {poster.quote}
      </p>
      <span className={cn("font-mono text-neutral-400", large ? "text-[10px]" : "text-[8px]")}>
        {poster.caption}
      </span>
    </div>
  );
}

function PosterDialog({ poster, onClose }: { poster: Poster | null; onClose: () => void }) {
  return (
    <Dialog.Root
      open={poster !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <AnimatePresence>
        {poster ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
              />
            </Dialog.Overlay>

            <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
              <Dialog.Content asChild forceMount>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={spring}
                  className="pointer-events-auto relative w-full max-w-md rounded-xl border border-neutral-300 bg-[#fdfbf7] p-5 shadow-2xl dark:border-neutral-800 dark:bg-[#12131a]"
                >
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close poster"
                      className="absolute top-3 right-3 cursor-pointer rounded p-1 font-mono text-sm text-neutral-500 transition-colors hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none dark:hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </Dialog.Close>

                  <div className="mb-4 overflow-hidden rounded-lg border border-neutral-300 bg-neutral-900 dark:border-neutral-800">
                    <PosterFace poster={poster} large />
                  </div>

                  <Dialog.Title className="font-handwriting text-lg text-neutral-900 dark:text-neutral-100">
                    {poster.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-2 font-mono text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {poster.story}
                  </Dialog.Description>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}

export function PosterWall() {
  const [active, setActive] = useState<Poster | null>(null);

  return (
    <>
      <div className="absolute top-4 right-0 z-20 hidden w-32 flex-col gap-4 md:flex lg:right-4 lg:w-40 lg:gap-5 xl:right-8 xl:w-44">
        {posters.map((poster) => (
          <motion.button
            key={poster.key}
            type="button"
            onClick={() => setActive(poster)}
            aria-label={`Open poster: ${poster.title}`}
            initial={{ rotate: poster.rotate }}
            whileHover={{ y: -6, scale: 1.05, rotate: 0 }}
            transition={spring}
            className="relative z-10 cursor-pointer rounded-sm border border-neutral-300 bg-[#fdfbf7] p-1.5 text-left shadow-xl hover:z-30 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none dark:border-neutral-800 dark:bg-neutral-900"
          >
            <Tape className="-top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-2 lg:w-14" />
            <PosterFace poster={poster} />
          </motion.button>
        ))}
      </div>

      <PosterDialog poster={active} onClose={() => setActive(null)} />
    </>
  );
}
