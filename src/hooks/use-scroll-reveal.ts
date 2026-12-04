"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Starts visible (so SSR / no-JS / slow-JS renders always show content).
 * On mount, if the element is already in the viewport it stays visible with
 * no animation. Only if it's below the fold does JS briefly hide it so it
 * can fade/translate in once scrolled into view.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options?: IntersectionObserverInit,
) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let firstRun = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (firstRun) {
          firstRun = false;
          if (!entry.isIntersecting) {
            setVisible(false);
          }
          return;
        }
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15, ...options },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return { ref, visible };
}
