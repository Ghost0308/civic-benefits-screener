"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay before the animation starts, in milliseconds. */
  delay?: number;
  /** Distance the element travels in, in pixels. */
  distance?: number;
};

/**
 * Reveals children the first time they scroll into view.
 *
 * The element ships fully visible, so content is never stranded hidden when
 * JavaScript is unavailable. Once mounted, the effect arms the hidden state
 * and flips a class on the node itself rather than through React state, which
 * avoids an extra render pass and keeps the observer callback cheap.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  distance = 18,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    node.classList.add("is-armed");

    const show = () => node.classList.add("is-revealed");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    // If the observer never delivers (background tab, odd embedder), show anyway.
    const settle = window.setTimeout(show, 1600);

    return () => {
      window.clearTimeout(settle);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className ?? ""}`}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          "--reveal-distance": `${distance}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
