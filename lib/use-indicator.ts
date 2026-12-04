"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

export interface IndicatorRect {
  left: number;
  width: number;
}

/**
 * Measures the element matching `selector` inside `container`, so a single
 * underline can glide between tabs or links. Re-measures on resize and once
 * web fonts have loaded (which changes text widths).
 */
export function useIndicator(
  container: RefObject<HTMLElement | null>,
  selector: string,
  activeKey: unknown,
): IndicatorRect | null {
  const [rect, setRect] = useState<IndicatorRect | null>(null);

  useLayoutEffect(() => {
    const root = container.current;
    if (!root) return;
    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      const active = root.querySelector<HTMLElement>(selector);
      if (!active) return setRect(null);
      const a = active.getBoundingClientRect();
      const r = root.getBoundingClientRect();
      setRect({ left: a.left - r.left, width: a.width });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    document.fonts?.ready.then(measure);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [container, selector, activeKey]);

  return rect;
}
