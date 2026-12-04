"use client";

import { londonNow, openStatus } from "@/lib/hours";
import { useNow } from "@/lib/use-now";

interface OpenStatusProps {
  /** "dark" for use on dark backgrounds, "light" on light ones. */
  tone?: "dark" | "light";
  className?: string;
}

/** "Open now · until 11pm", worked out in London time in the visitor's browser. */
export default function OpenStatus({ tone = "dark", className = "" }: OpenStatusProps) {
  const now = useNow();
  const status = now ? openStatus(londonNow(now)) : null;
  const text = tone === "dark" ? "text-bone/80" : "text-charcoal/75";

  return (
    <p
      className={`eyebrow inline-flex items-center gap-2.5 ${text} ${className} ${status ? "" : "invisible"}`}
      // Reserve the space before the time is known, so nothing jumps.
      aria-hidden={status ? undefined : true}
    >
      <span className="relative flex size-2" aria-hidden="true">
        {status?.isOpen && (
          <span className="absolute inset-0 animate-ping rounded-full bg-sage opacity-60 motion-reduce:hidden" />
        )}
        <span
          className={`relative size-2 rounded-full ${status?.isOpen ? "bg-sage" : tone === "dark" ? "bg-smoke" : "bg-taupe"}`}
        />
      </span>
      {status?.text ?? "Open now"}
    </p>
  );
}
