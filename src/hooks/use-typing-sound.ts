"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "portfolio-audio-muted";
const CHANGE_EVENT = "portfolio-audio-muted-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

/**
 * Single integration point for the typing sound.
 *
 * The chosen audio library is not wired yet. When it is, replace the body of
 * `play` (and dispose any instances on unmount) without touching the
 * handwriting sequence.
 */
export function useTypingSound() {
  const muted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const play = useCallback(
    (durationMs = 60) => {
      void durationMs;
      if (muted) return;
      // TODO: call the chosen audio library here.
    },
    [muted],
  );

  const toggleMuted = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, muted ? "0" : "1");
    } catch {
      // Ignore storage failures.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, [muted]);

  return { play, muted, toggleMuted };
}
