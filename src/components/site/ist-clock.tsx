"use client";

import { useEffect, useState } from "react";

import { site } from "@/content/site";

export function IstClock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: site.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const tick = () => setTime(formatter.format(new Date()));
    tick();

    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      title={`${site.location} · GMT+5:30`}
      className="flex items-center gap-1.5 rounded-full border border-neutral-200/60 bg-neutral-100/60 px-2.5 py-1 font-mono text-[11px] text-neutral-600 sm:text-xs dark:border-neutral-700/50 dark:bg-neutral-800/60 dark:text-neutral-300"
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)]"
      />
      <span>{time} IST</span>
    </div>
  );
}
