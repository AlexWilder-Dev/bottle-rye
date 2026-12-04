import type { MetadataRoute } from "next";
import { asset, site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · Natural Wine Bar`,
    short_name: site.shortName,
    description: site.description,
    start_url: asset("/"),
    scope: asset("/"),
    display: "standalone",
    background_color: "#1a1815",
    theme_color: "#1a1815",
    icons: [
      { src: asset("/icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
      { src: asset("/icon-512.png"), sizes: "512x512", type: "image/png", purpose: "any" },
      { src: asset("/icon-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
