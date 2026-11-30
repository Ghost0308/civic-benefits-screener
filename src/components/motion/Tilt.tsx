"use client";

import { useEffect, useRef, type ReactNode } from "react";

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees. */
  max?: number;
  /** Depth of the lift in pixels. */
  lift?: number;
};

/**
 * Pointer-driven 3D tilt for a single element.
 *
 * The wrapper stays transparent and only writes CSS custom properties, so the
 * child keeps its own layout and colours. Motion is skipped for coarse
 * pointers, reduced-motion users, and when JavaScript never runs, in which
 * case the element simply renders flat.
 */
export function Tilt({ children, className, max = 7, lift = 10 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const reset = () => {
      node.style.setProperty("--tilt-x", "0deg");
      node.style.setProperty("--tilt-y", "0deg");
      node.style.setProperty("--tilt-z", "0px");
    };

    // Written straight to the element rather than through rAF: the CSS
    // transition already smooths the motion, and this keeps the tilt working
    // in contexts where animation frames are throttled.
    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.setProperty("--tilt-x", `${(-py * max).toFixed(2)}deg`);
      node.style.setProperty("--tilt-y", `${(px * max).toFixed(2)}deg`);
      node.style.setProperty("--tilt-z", `${lift}px`);
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", reset);

    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [max, lift]);

  return (
    <div ref={ref} className={`tilt ${className ?? ""}`}>
      <div className="tilt-inner">{children}</div>
    </div>
  );
}
