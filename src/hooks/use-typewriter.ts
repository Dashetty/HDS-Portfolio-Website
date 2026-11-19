"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type TypewriterOptions = {
  speed?: number;
  startDelay?: number;
  enabled?: boolean;
  onChar?: () => void;
  onComplete?: () => void;
};

export function useTypewriter(
  text: string,
  { speed = 70, startDelay = 0, enabled = true, onChar, onComplete }: TypewriterOptions = {},
) {
  const [count, setCount] = useState(0);
  const [runId, setRunId] = useState(0);
  const onCharRef = useRef(onChar);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCharRef.current = onChar;
    onCompleteRef.current = onComplete;
  });

  useEffect(() => {
    if (!enabled) return;

    let interval: ReturnType<typeof setInterval> | undefined;

    const timeout = setTimeout(() => {
      let index = 0;
      interval = setInterval(() => {
        index += 1;
        setCount(index);
        onCharRef.current?.();

        if (index >= text.length) {
          if (interval) clearInterval(interval);
          onCompleteRef.current?.();
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, startDelay, enabled, runId]);

  const replay = useCallback(() => {
    setCount(0);
    setRunId((value) => value + 1);
  }, []);

  return {
    typed: text.slice(0, count),
    count,
    done: count >= text.length,
    isTyping: count < text.length,
    replay,
  };
}
