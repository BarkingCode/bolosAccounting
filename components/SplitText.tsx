"use client";

import { useEffect, useRef } from "react";

interface SplitTextProps {
  text: string;
  className?: string;
  wordDelay?: number;   // ms between each word
  startDelay?: number;  // ms before animation begins
}

/**
 * Animates text word-by-word on scroll into view.
 * Each word slides up and fades in with a staggered delay.
 */
export default function SplitText({
  text,
  className = "",
  wordDelay = 65,
  startDelay = 0,
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect user's reduced-motion preference — show all words immediately
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      el.querySelectorAll<HTMLSpanElement>(".split-word").forEach((word) =>
        word.classList.add("visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const words = el.querySelectorAll<HTMLSpanElement>(".split-word");
          words.forEach((word, i) => {
            setTimeout(
              () => word.classList.add("visible"),
              startDelay + i * wordDelay
            );
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [wordDelay, startDelay]);

  const words = text.split(" ");

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="split-word" aria-hidden="true">
          {word}
          {i < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </span>
  );
}
