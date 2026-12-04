"use client";

import { useNow } from "@/lib/use-now";
import { site } from "@/lib/site";

const BUILD_YEAR = Number(process.env.NEXT_PUBLIC_BUILD_YEAR);

export function useYear() {
  return useNow()?.getFullYear() ?? BUILD_YEAR;
}

export default function SiteFooter({ className = "" }: { className?: string }) {
  const year = useYear();
  return (
    <footer
      className={`flex flex-col gap-3 bg-parchment px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-taupe sm:flex-row sm:items-center sm:justify-between md:px-12 lg:px-16 ${className}`}
    >
      <p className="eyebrow">
        © {year} {site.name} · {site.address.area}
      </p>
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <li>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow inline-flex min-h-11 items-center hover:text-charcoal"
          >
            Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a
            href={`mailto:${site.email}`}
            className="eyebrow inline-flex min-h-11 items-center normal-case tracking-[0.08em] hover:text-charcoal"
          >
            {site.email}
          </a>
        </li>
      </ul>
    </footer>
  );
}
