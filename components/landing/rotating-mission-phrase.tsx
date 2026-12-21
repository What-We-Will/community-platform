"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  { text: "people power", className: "text-primary-orange" },
  { text: "economic stability", className: "text-accent-green" },
  { text: "democracy", className: "text-accent-gold" },
] as const;

const SCREEN_READER_TEXT = new Intl.ListFormat("en").format(
  PHRASES.map((p) => p.text),
);

const ROTATE_MS = 2800;

/** Alternates the highlighted mission phrase; stays on the first phrase if the user prefers reduced motion. */
export function RotatingMissionPhrase() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % PHRASES.length);
    }, ROTATE_MS);
    return () => clearInterval(interval);
  }, []);

  const { text, className } = PHRASES[index];

  return (
    <>
      <span aria-hidden="true" className={className}>
        {text}
      </span>
      <span className="sr-only">{SCREEN_READER_TEXT}</span>
    </>
  );
}
