"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "@/components/brand/Logo";
import OpenStatus from "@/components/OpenStatus";
import { useDeck } from "@/components/deck/Deck";
import { useIndicator } from "@/lib/use-indicator";
import { fullAddress, site } from "@/lib/site";
import { SLIDES, SLIDE_COUNT } from "@/lib/slides";

const NAV_LINKS = SLIDES.filter((s) => s.inNav);
const pad = (n: number) => String(n).padStart(2, "0");

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d={dir === "left" ? "M8.5 3 4.5 7l4 4" : "M5.5 3l4 4-4 4"}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navigation() {
  const { index, goTo } = useDeck();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const underline = useIndicator(linksRef, '[aria-current="location"] [data-label]', index);

  // "light" slides have a light background, so the nav goes dark.
  const onLight = SLIDES[index].theme === "light";
  const text = onLight ? "text-charcoal" : "text-bone";
  const pill = onLight
    ? "bg-bone/90 ring-charcoal/10 shadow-[0_8px_30px_-12px_rgb(13_11_9/0.25)]"
    : "bg-ink/50 ring-bone/10";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  // Close the mobile menu if the window grows past the mobile layout.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setMenuOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => {
    // Close synchronously so focus returns before the deck moves it to the slide.
    dialogRef.current?.close();
    setMenuOpen(false);
  };

  return (
    <>
      <a
        href="#main"
        className="eyebrow sr-only z-[60] bg-ochre px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      {/* Mobile: a soft scrim behind the bar keeps it legible over photos */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-28 transition-[background] duration-500 md:hidden"
        style={{
          background: onLight
            ? "linear-gradient(to bottom, rgb(245 240 232 / 0.94) 20%, rgb(245 240 232 / 0))"
            : "linear-gradient(to bottom, rgb(13 11 9 / 0.82) 20%, rgb(13 11 9 / 0))",
        }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${text}`}
        style={{
          paddingTop: "max(1rem, env(safe-area-inset-top))",
          paddingLeft: "env(safe-area-inset-left)",
          paddingRight: "env(safe-area-inset-right)",
        }}
      >
        <nav
          aria-label="Main"
          className="relative flex h-14 items-center justify-between px-5 md:px-8 lg:px-10"
        >
          <a
            href="#home"
            aria-label={`${site.name}, back to the start`}
            className="-m-2 flex items-center p-2"
          >
            <Logo title="" className="h-4 w-auto md:h-[18px]" />
          </a>

          {/* Desktop links */}
          <ul
            ref={linksRef}
            className={`absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full px-2 ring-1 ring-inset backdrop-blur-md transition-[background-color,box-shadow] duration-500 md:flex ${pill}`}
          >
            {NAV_LINKS.map((slide) => {
              const i = SLIDES.indexOf(slide);
              const active = index === i;
              return (
                <li key={slide.id}>
                  <a
                    href={`#${slide.id}`}
                    aria-current={active ? "location" : undefined}
                    className={`eyebrow flex h-10 items-center px-3.5 transition-opacity duration-300 lg:px-4 ${
                      active ? "opacity-100" : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span data-label>{slide.label}</span>
                  </a>
                </li>
              );
            })}
            {/* One underline that glides to the current section */}
            <li
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-0 h-px bg-current transition-[translate,width,opacity] duration-500 ease-out-expo"
              style={{
                width: underline?.width ?? 0,
                translate: `${underline?.left ?? 0}px 0`,
                opacity: underline ? 1 : 0,
              }}
            />
          </ul>

          <div className="flex items-center gap-2">
            {/* Desktop: previous / counter / next */}
            <div
              className={`hidden items-center rounded-full ring-1 ring-inset backdrop-blur-md transition-[background-color,box-shadow] duration-500 md:flex ${pill}`}
            >
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                disabled={index === 0}
                aria-label="Previous section"
                className="grid size-10 place-items-center rounded-full transition-opacity hover:opacity-100 disabled:opacity-25 opacity-70"
              >
                <Chevron dir="left" />
              </button>
              <p className="flex items-baseline gap-1 tabular-nums" aria-label={`Section ${index + 1} of ${SLIDE_COUNT}`}>
                <span className="font-display text-base leading-none">{pad(index + 1)}</span>
                <span className="text-[11px] opacity-75">/ {pad(SLIDE_COUNT)}</span>
              </p>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                disabled={index === SLIDE_COUNT - 1}
                aria-label="Next section"
                className="grid size-10 place-items-center rounded-full transition-opacity hover:opacity-100 disabled:opacity-25 opacity-70"
              >
                <Chevron dir="right" />
              </button>
            </div>

            {/* Mobile: counter + menu */}
            <p className="flex items-baseline gap-1 tabular-nums md:hidden" aria-hidden="true">
              <span className="font-display text-base leading-none">{pad(index + 1)}</span>
              <span className="text-[11px] opacity-75">/ {pad(SLIDE_COUNT)}</span>
            </p>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="-mr-2 grid size-11 place-items-center md:hidden"
            >
              <span className="sr-only">Open menu</span>
              <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
                <path d="M1 1.5h20M7 10.5h14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Site menu"
        className="sheet bg-charcoal text-bone md:hidden"
        onClose={() => setMenuOpen(false)}
      >
        <div
          className="grain relative flex h-full flex-col"
          style={{
            paddingTop: "max(1rem, env(safe-area-inset-top))",
            paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
          }}
        >
          <div className="flex h-14 items-center justify-between px-5">
            <a href="#home" onClick={closeMenu} aria-label={`${site.name}, back to the start`} className="-m-2 p-2">
              <Logo title="" className="h-4 w-auto" />
            </a>
            <button
              type="button"
              onClick={closeMenu}
              className="-mr-2 grid size-11 place-items-center"
              autoFocus
            >
              <span className="sr-only">Close menu</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m2 2 12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav aria-label="Site" className="flex flex-1 items-center px-8">
            <ul className="flex flex-col gap-1">
              {SLIDES.map((slide, i) => (
                <li key={slide.id} className="stagger" style={{ "--d": 80 + i * 45 } as React.CSSProperties}>
                  <a
                    href={`#${slide.id}`}
                    onClick={closeMenu}
                    aria-current={index === i ? "location" : undefined}
                    className={`group flex items-baseline gap-4 py-1.5 font-display text-[clamp(2rem,9vw,2.75rem)] leading-tight transition-colors ${
                      index === i ? "text-ochre" : "text-cream hover:text-ochre"
                    }`}
                  >
                    <span className="eyebrow w-6 text-smoke tabular-nums">{pad(i + 1)}</span>
                    {slide.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="stagger space-y-4 px-8" style={{ "--d": 420 } as React.CSSProperties}>
            <OpenStatus />
            <p className="text-sm leading-relaxed text-smoke">{fullAddress}</p>
            <p className="flex gap-6">
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-arrow text-bone">
                Instagram<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={`mailto:${site.email}`} className="link-arrow text-bone">
                Email us
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
