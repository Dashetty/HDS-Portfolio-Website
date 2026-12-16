"use client";

import { useEffect, useRef, useState } from "react";

import { TextMorph } from "@/components/motion/text-morph";
import { site } from "@/content/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copy email address"
      className="link-dotted cursor-pointer font-mono text-xs text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
    >
      <TextMorph>{copied ? "Copied email ✓" : site.email}</TextMorph>
    </button>
  );
}
