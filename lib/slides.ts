/**
 * The sections of the site, in order. The id is also the URL hash
 * (e.g. /#menus), so sections can be linked to and shared.
 */
export const SLIDES = [
  { id: "home", label: "Home", theme: "dark", inNav: false },
  { id: "about", label: "About", theme: "dark", inNav: true },
  { id: "residency", label: "Residency", theme: "light", inNav: true },
  { id: "menus", label: "Menus", theme: "light", inNav: true },
  { id: "events", label: "Events", theme: "dark", inNav: true },
  { id: "visit", label: "Visit", theme: "light", inNav: true },
  { id: "newsletter", label: "Newsletter", theme: "dark", inNav: false },
] as const satisfies readonly { id: string; label: string; theme: "light" | "dark"; inNav: boolean }[];

export type SlideId = (typeof SLIDES)[number]["id"];
export type SlideTheme = (typeof SLIDES)[number]["theme"];

export const SLIDE_COUNT = SLIDES.length;

export function slideIndex(id: string): number {
  return SLIDES.findIndex((s) => s.id === id);
}
