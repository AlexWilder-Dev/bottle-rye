"use client";

import { useDeck } from "@/components/deck/Deck";
import { SLIDE_COUNT } from "@/lib/slides";

/** A hairline along the bottom edge showing how far through the site you are. */
export default function ProgressBar() {
  const { progressRef } = useDeck();
  return (
    <div
      ref={progressRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-0.5 origin-left bg-ochre/80"
      style={{ scale: `${1 / SLIDE_COUNT} 1` }}
    />
  );
}
