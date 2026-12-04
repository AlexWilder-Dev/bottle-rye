"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SLIDES, SLIDE_COUNT, slideIndex, type SlideId } from "@/lib/slides";

/*
 * The site is a row of full-screen slides in a native CSS scroll-snap
 * container. The browser does the heavy lifting (touch swipes with real
 * physics, trackpad gestures, anchor links, focus); this file adds:
 *
 * - vertical mouse wheels and keyboards turning the page, one slide per gesture
 * - inner panes (like a long menu) scrolling first, then turning the page
 * - the URL hash following the current slide, so any slide can be shared
 * - tabbing into another slide bringing it into view
 */

interface DeckApi {
  /** The slide currently filling most of the screen. */
  index: number;
  /** Slides that have been shown, so their entrance only plays once. */
  seen: ReadonlySet<number>;
  /** The progress bar, scaled every frame while scrolling (no React re-render). */
  progressRef: React.RefObject<HTMLDivElement | null>;
  goTo: (to: number | SlideId, options?: { focus?: boolean }) => void;
  scrollerRef: React.RefObject<HTMLElement | null>;
}

const DeckContext = createContext<DeckApi | null>(null);

export function useDeck() {
  const ctx = useContext(DeckContext);
  if (!ctx) throw new Error("useDeck must be used inside <DeckProvider>");
  return ctx;
}

/** A gesture is a run of wheel events less than this far apart (trackpad inertia). */
const GESTURE_GAP_MS = 200;
/** Scrolling has settled when no scroll event has arrived for this long. */
const SETTLE_MS = 140;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function isTypingTarget(el: Element | null) {
  return !!el?.closest(
    'input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="tablist"], [role="listbox"], [role="slider"]',
  );
}

/** The nearest inner pane that can still scroll in the given direction. */
function scrollablePane(from: Element | null, dir: 1 | -1): HTMLElement | null {
  for (let pane = from?.closest<HTMLElement>("[data-scroll-area]"); pane; ) {
    const canScroll =
      dir > 0
        ? pane.scrollTop + pane.clientHeight < pane.scrollHeight - 1
        : pane.scrollTop > 0;
    if (canScroll) return pane;
    pane = pane.parentElement?.closest<HTMLElement>("[data-scroll-area]") ?? null;
  }
  return null;
}

const FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * A pane that scrolls but holds nothing focusable can't be scrolled from the
 * keyboard once focus is elsewhere, so give it a tab stop. Only those panes.
 */
function syncPaneTabStops(deck: HTMLElement) {
  for (const pane of deck.querySelectorAll<HTMLElement>("[data-scroll-area]")) {
    const overflows = pane.scrollHeight > pane.clientHeight + 1;
    const owned = pane.dataset.tabStop === "auto";
    const hasFocusable = [...pane.querySelectorAll(FOCUSABLE)].some((n) => n !== pane);
    if (overflows && !hasFocusable && !pane.hasAttribute("tabindex")) {
      pane.tabIndex = 0;
      pane.dataset.tabStop = "auto";
    } else if (owned && (!overflows || hasFocusable)) {
      pane.removeAttribute("tabindex");
      delete pane.dataset.tabStop;
    }
  }
}

export function DeckProvider({ children }: { children: ReactNode }) {
  const scrollerRef = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [announcement, setAnnouncement] = useState("");
  const progressRef = useRef<HTMLDivElement | null>(null);

  /** Where the deck is heading, or resting. */
  const target = useRef(0);
  /** True while a goTo() scroll is in flight, so slides it passes aren't marked seen. */
  const programmatic = useRef(false);

  const markSeen = useCallback((i: number) => {
    setSeen((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
  }, []);

  const goTo = useCallback<DeckApi["goTo"]>(
    (to, options = {}) => {
      const el = scrollerRef.current;
      const i = typeof to === "number" ? to : slideIndex(to);
      if (!el || i < 0) return;
      const next = Math.max(0, Math.min(SLIDE_COUNT - 1, i));
      const left = next * el.clientWidth;
      target.current = next;

      if (Math.abs(el.scrollLeft - left) < 2) {
        programmatic.current = false;
        markSeen(next);
      } else {
        programmatic.current = true;
        el.scrollTo({ left, behavior: prefersReducedMotion() ? "instant" : "smooth" });
      }
      if (options.focus) {
        (el.children[next] as HTMLElement | undefined)?.focus({ preventScroll: true });
      }
    },
    [markSeen],
  );

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let frame = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const measure = () => {
      frame = 0;
      const position = el.scrollLeft / (el.clientWidth || 1);
      // The bar starts one slide's worth in, so the first slide shows a sliver.
      progressRef.current?.style.setProperty("scale", `${(position + 1) / SLIDE_COUNT} 1`);
      const i = Math.round(position);
      setIndex(i);
      if (!programmatic.current || i === target.current) markSeen(i);
    };

    const settle = (announce = true) => {
      const i = Math.round(el.scrollLeft / (el.clientWidth || 1));
      target.current = i;
      programmatic.current = false;
      markSeen(i);
      // If focus was left behind on a slide that's now off screen (after a key
      // press, wheel or swipe), bring it along, or the next Tab would jump back.
      const section = el.children[i] as HTMLElement | undefined;
      const active = document.activeElement;
      if (section && active && active !== section && el.contains(active) && !section.contains(active)) {
        section.focus({ preventScroll: true });
      }
      if (announce) setAnnouncement(`${SLIDES[i].label}, section ${i + 1} of ${SLIDE_COUNT}`);
      const current = location.hash.slice(1) || "home";
      if (current !== SLIDES[i].id) {
        const url = i === 0 ? location.pathname + location.search : `#${SLIDES[i].id}`;
        history.replaceState(history.state, "", url);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, SETTLE_MS);
    };

    /* Arrive at a deep link (/#menus) without animating across the site. */
    const fromHash = slideIndex(location.hash.slice(1));
    if (fromHash > 0 && Math.round(el.scrollLeft / el.clientWidth) !== fromHash) {
      el.scrollTo({ left: fromHash * el.clientWidth, behavior: "instant" });
    }
    measure();
    settle(false);
    const ready = requestAnimationFrame(() =>
      document.documentElement.setAttribute("data-deck-ready", ""),
    );

    /* Mouse wheels and vertical trackpad swipes turn one slide per gesture. */
    let lastWheel = 0;
    let gestureTurned = false;
    let gestureScrolledPane = false;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch-zoom
      // A dialog (like the drinks list) scrolls on its own.
      if (document.querySelector("dialog[open]")) return;
      if (e.timeStamp - lastWheel > GESTURE_GAP_MS) {
        gestureTurned = false;
        gestureScrolledPane = false;
      }
      lastWheel = e.timeStamp;

      // Sideways trackpad swipes are native scrolling, snapped by CSS.
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const dir = Math.sign(e.deltaY) as 1 | -1 | 0;
      if (!dir) return;

      // Let a long menu scroll first. Don't turn the page in the same gesture
      // that reached its end, or the slide would fly away mid-read.
      if (scrollablePane(e.target as Element, dir)) {
        gestureScrolledPane = true;
        return;
      }
      e.preventDefault();
      if (gestureTurned || gestureScrolledPane) return;
      gestureTurned = true;
      goTo(target.current + dir);
    };

    /* Arrow keys, Page Up/Down, Home and End. */
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (document.querySelector("dialog[open]")) return;
      const focused = e.target instanceof Element && e.target !== document.body ? e.target : null;
      if (isTypingTarget(focused)) return;

      // The pane holding focus, or else the current slide's scrollable pane.
      const pane = (dir: 1 | -1) =>
        scrollablePane(
          focused?.closest("[data-scroll-area]") ??
            el.children[target.current]?.querySelector("[data-scroll-area]") ??
            null,
          dir,
        );

      let dir: 1 | -1 | 0 = 0;
      let page = false;
      switch (e.key) {
        case "ArrowRight":
          goTo(target.current + 1);
          break;
        case "ArrowLeft":
          goTo(target.current - 1);
          break;
        case "ArrowDown":
          dir = 1;
          break;
        case "ArrowUp":
          dir = -1;
          break;
        case "PageDown":
          dir = 1;
          page = true;
          break;
        case "PageUp":
          dir = -1;
          page = true;
          break;
        case "Home":
          goTo(0);
          break;
        case "End":
          goTo(SLIDE_COUNT - 1);
          break;
        default:
          return;
      }
      e.preventDefault();
      if (dir) {
        const scrollArea = pane(dir);
        if (scrollArea) {
          scrollArea.scrollBy({
            top: dir * (page ? scrollArea.clientHeight * 0.85 : 80),
            behavior: prefersReducedMotion() ? "instant" : "smooth",
          });
        } else {
          goTo(target.current + dir);
        }
      }
    };

    /* In-page links (#menus) glide instead of jumping, and keep history tidy. */
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!.slice(1) || "home";
      if (slideIndex(id) < 0) return;
      e.preventDefault();
      goTo(id as SlideId, { focus: true });
    };

    const onHashChange = () => {
      const i = slideIndex(location.hash.slice(1) || "home");
      if (i >= 0 && i !== target.current) goTo(i);
    };

    /* Tabbing into another slide brings it into view. */
    const onFocusIn = (e: FocusEvent) => {
      const section = (e.target as Element).closest?.<HTMLElement>("[data-slide-index]");
      if (!section || section.parentElement !== el) return;
      const i = Number(section.dataset.slideIndex);
      if (i !== target.current) goTo(i);
    };

    /* Stay on the same slide when the window changes size or orientation. */
    const resize = new ResizeObserver(() => {
      el.scrollTo({ left: target.current * el.clientWidth, behavior: "instant" });
      syncPaneTabStops(el);
    });

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("focusin", onFocusIn);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);
    resize.observe(el);
    // Text reflows once web fonts arrive, which can change which panes overflow.
    document.fonts?.ready.then(() => syncPaneTabStops(el));

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(ready);
      clearTimeout(settleTimer);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
      resize.disconnect();
    };
  }, [goTo, markSeen]);

  const api = useMemo<DeckApi>(
    () => ({ index, seen, progressRef, goTo, scrollerRef }),
    [index, seen, goTo],
  );

  return (
    <DeckContext.Provider value={api}>
      {children}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </DeckContext.Provider>
  );
}

/** The scrolling row of slides. */
export function Deck({ children }: { children: ReactNode }) {
  const { scrollerRef } = useDeck();
  return (
    <main
      id="main"
      ref={scrollerRef}
      tabIndex={-1}
      className="deck no-scrollbar"
      aria-label="Bottle + Rye"
    >
      {children}
    </main>
  );
}

interface SlideProps {
  id: SlideId;
  children: ReactNode;
  className?: string;
}

/** One full-screen section. Its heading must have the id `${id}-title`. */
export function Slide({ id, children, className = "" }: SlideProps) {
  const { seen } = useDeck();
  const i = slideIndex(id);
  return (
    <section
      id={id}
      data-slide={id}
      data-slide-index={i}
      data-theme={SLIDES[i].theme}
      data-seen={seen.has(i) ? "" : undefined}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      className={className}
    >
      {children}
    </section>
  );
}
