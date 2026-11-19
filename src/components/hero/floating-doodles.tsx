"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export function FloatingDoodles() {
  return (
    <div className="absolute top-8 left-0 z-20 hidden flex-col gap-6 md:flex lg:left-4 xl:left-8">
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-3, -1, -3] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-20 cursor-grab transition-transform duration-300 hover:scale-110 active:cursor-grabbing lg:w-24 xl:w-28"
      >
        <Image
          src="/doodles/brain.png"
          alt=""
          loading="eager"
          width={360}
          height={292}
          sizes="(min-width: 1280px) 112px, (min-width: 1024px) 96px, 80px"
          className="w-full object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] dark:drop-shadow-[0_8px_25px_rgba(0,0,0,0.7)]"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0], rotate: [2, 4, 2] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-20 transition-transform duration-300 hover:scale-110 lg:w-24 xl:w-28"
      >
        <Image
          src="/doodles/book.png"
          alt=""
          loading="eager"
          width={360}
          height={260}
          sizes="(min-width: 1280px) 112px, (min-width: 1024px) 96px, 80px"
          className="w-full object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] dark:drop-shadow-[0_8px_25px_rgba(0,0,0,0.7)]"
        />
        <Link
          href="https://github.com/Dashetty?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute -bottom-2 -left-2 rotate-[-6deg] rounded-full border border-neutral-700/80 bg-neutral-900/90 px-2 py-0.5 font-mono text-[10px] text-amber-300 shadow-md transition-colors hover:text-white lg:text-[11px] dark:bg-black/90"
        >
          ↗ my repos ↗
        </Link>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-2, 0, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="w-16 transition-transform duration-300 hover:scale-110 lg:w-20 xl:w-24"
      >
        <Image
          src="/doodles/knight.png"
          alt=""
          loading="eager"
          width={174}
          height={360}
          sizes="(min-width: 1280px) 96px, (min-width: 1024px) 80px, 64px"
          className="w-full object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] dark:drop-shadow-[0_8px_25px_rgba(0,0,0,0.7)]"
        />
      </motion.div>
    </div>
  );
}
