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
    <span
      title={`${site.location} · GMT+5:30`}
      className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]"
    >
      {time} IST
    </span>
  );
}
