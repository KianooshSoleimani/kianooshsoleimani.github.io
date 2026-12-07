"use client";

import { useEffect, useState } from "react";

/** Cycles a short list of words with a soft slide-fade. Static (first word) under reduced motion. */
export function RotatingWords({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="relative inline-block min-w-[5.5ch] align-bottom text-accent">
      <span key={i} className="word-in inline-block">
        {words[i]}
      </span>
    </span>
  );
}
