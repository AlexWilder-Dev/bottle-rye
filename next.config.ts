import type { NextConfig } from "next";

/**
 * The site is a static export, hosted on GitHub Pages under /bottle-rye.
 *
 * NEXT_PUBLIC_BASE_PATH is set by CI from actions/configure-pages, so it is
 * correct for a project page ("/bottle-rye") and for a custom domain ("").
 * Locally it defaults to "" so `npm run dev` serves from the root.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: {
    // GitHub Pages has no image optimisation server; responsive variants are
    // pre-generated in public/images instead (see scripts/build-images.py).
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    // Used until the browser has the real date (see lib/use-now.ts).
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString().slice(0, 10),
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
  reactStrictMode: true,
};

export default nextConfig;
