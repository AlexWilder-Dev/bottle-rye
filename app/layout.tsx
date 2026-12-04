import type { Metadata, Viewport } from "next";
import { Caveat, Cormorant_Garamond, DM_Sans } from "next/font/google";
import LogoSymbol from "@/components/brand/LogoSymbol";
import CustomCursor from "@/components/CustomCursor";
import { site } from "@/lib/site";
import { SLIDES } from "@/lib/slides";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  // Origin only: Next adds the base path (/bottle-rye) to generated URLs itself.
  metadataBase: new URL(new URL(site.url).origin),
  title: {
    default: `${site.name} — Natural Wine Bar, Brixton Village`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "natural wine bar",
    "Brixton",
    "Brixton Village",
    "Market Row",
    "wine bar London",
    "chef residency",
    "SW9",
  ],
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: `${site.name} — Natural Wine Bar, Brixton Village`,
    description: site.description,
    url: `${site.url}/`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Natural Wine Bar, Brixton Village`,
    description: site.description,
  },
  formatDetection: { telephone: false },
  appleWebApp: { title: site.shortName, statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#1a1815",
  colorScheme: "dark",
  viewportFit: "cover",
};

/*
 * Runs before first paint:
 * - marks that JavaScript is available (CSS falls back to a plain page without it)
 * - skips the intro on repeat visits in a session, and on deep links like /#menus
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");var ids=${JSON.stringify(
  SLIDES.map((s) => s.id),
)};var h=location.hash.slice(1);var deep=h&&ids.indexOf(h)>0;try{if(deep||sessionStorage.getItem("br:intro"))d.setAttribute("data-intro-seen","");sessionStorage.setItem("br:intro","1")}catch(e){if(deep)d.setAttribute("data-intro-seen","")}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={`${cormorant.variable} ${dmSans.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <LogoSymbol />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
