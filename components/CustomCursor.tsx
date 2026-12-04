"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = 'a, button, select, label, summary, [role="button"], [role="tab"]';
const TEXT_FIELDS = "input, textarea";
/** Fraction of the remaining distance covered per 60fps frame. */
const FOLLOW = 0.35;

/**
 * A small dot that follows the mouse and swells over links. A light dot with
 * `mix-blend-mode: difference` reads on both the light and dark slides.
 *
 * Only for a real mouse, and not when the visitor prefers reduced motion. It
 * never re-renders React: position is written straight to the element and
 * size/visibility are data attributes styled in globals.css.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const dot = dotRef.current;
    if (!enabled || !dot) return;
    const root = document.documentElement;
    root.setAttribute("data-cursor", "");

    let targetX = -100;
    let targetY = -100;
    let x = targetX;
    let y = targetY;
    let frame = 0;
    let last = 0;

    const render = (time: number) => {
      const dt = last ? Math.min(time - last, 64) : 16.7;
      last = time;
      const t = 1 - Math.pow(1 - FOLLOW, dt / 16.7);
      x += (targetX - x) * t;
      y += (targetY - y) * t;
      dot.style.translate = `${x}px ${y}px`;
      if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) {
        frame = requestAnimationFrame(render);
      } else {
        frame = 0;
        last = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!dot.hasAttribute("data-visible")) {
        // Appear where the mouse is, rather than gliding in from the corner.
        x = targetX;
        y = targetY;
        dot.setAttribute("data-visible", "");
      }
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      dot.toggleAttribute("data-hover", !!target?.closest?.(INTERACTIVE));
      dot.toggleAttribute("data-field", !!target?.closest?.(TEXT_FIELDS));
    };
    const onLeave = () => dot.removeAttribute("data-visible");

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeAttribute("data-cursor");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={dotRef} aria-hidden="true" className="cursor" />;
}
