import type { Metadata } from "next";
import Logo from "@/components/brand/Logo";
import { asset, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="grain relative flex h-full flex-col items-center justify-center bg-charcoal px-6 text-center">
      <a href={asset("/")} aria-label={`${site.name} home`} className="text-bone">
        <Logo title="" className="h-5 w-auto" />
      </a>
      <div className="mt-10 h-px w-10 bg-ochre" />
      <h1 className="mt-10 font-display text-display-lg italic text-cream">
        This bottle&apos;s empty.
      </h1>
      <p className="mt-4 max-w-sm leading-relaxed text-smoke">
        The page you were after isn&apos;t here. The bar, happily, still is.
      </p>
      <a href={asset("/")} className="btn btn-light group mt-10">
        Back to {site.name} <span className="arrow" aria-hidden="true">→</span>
      </a>
    </main>
  );
}
