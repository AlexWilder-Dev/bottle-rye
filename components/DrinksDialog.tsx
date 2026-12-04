"use client";

import { useEffect, useId, useRef } from "react";
import {
  cocktails,
  drinksNotes,
  otherDrinks,
  wineList,
  type Drink,
  type Wine,
} from "@/lib/content";
import { asset, formatPrice, site } from "@/lib/site";

function Biodynamic() {
  return (
    <abbr
      title="biodynamic"
      className="ml-2 inline-block translate-y-[-0.15em] rounded-sm border border-ochre/50 px-1 py-px align-middle font-body text-[9px] font-medium not-italic tracking-wider text-ochre no-underline"
    >
      BD
    </abbr>
  );
}

function SectionRule({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-3">
      <span className="eyebrow shrink-0 text-ochre">{children}</span>
      <span className="h-px flex-1 bg-ochre/25" aria-hidden="true" />
    </span>
  );
}

const SIZES = ["glass", "carafe", "bottle"] as const;

function WineTable({ section, wines }: { section: string; wines: Wine[] }) {
  return (
    <table className="mb-10 w-full break-inside-avoid border-collapse">
      <caption className="mb-2 text-left">
        <SectionRule>{section}</SectionRule>
      </caption>
      <thead>
        <tr className="text-[10px] uppercase tracking-[0.14em] text-smoke">
          <th scope="col" className="pb-1 text-left font-normal">
            <span className="sr-only">Wine</span>
          </th>
          {SIZES.map((size) => (
            <th key={size} scope="col" className="w-[3.4rem] pb-1 text-right font-normal">
              {size}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {wines.map((w) => (
          <tr key={w.name} className="border-t border-bone/10 align-baseline">
            <th scope="row" className="py-3 pr-3 text-left font-normal">
              <span className="font-display text-[1.15rem] leading-snug text-cream">{w.name}</span>
              {w.biodynamic && <Biodynamic />}
              <span className="mt-0.5 block text-[12.5px] leading-snug text-smoke">
                {w.vintage} · {w.grapes} · {w.region}
                {w.note && <span className="text-bone/70"> · {w.note}</span>}
              </span>
            </th>
            {SIZES.map((size) => (
              <td key={size} className="py-3 text-right text-[13px] tabular-nums text-bone/85">
                {w[size] !== undefined ? (
                  formatPrice(w[size]!)
                ) : (
                  <>
                    <span aria-hidden="true" className="text-bone/25">
                      –
                    </span>
                    <span className="sr-only">not available</span>
                  </>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function DrinkList({ section, items, note }: { section: string; items: Drink[]; note?: string }) {
  return (
    <section className="mb-10 break-inside-avoid">
      <h3 className="mb-2">
        <SectionRule>{section}</SectionRule>
      </h3>
      <ul>
        {items.map((d) => (
          <li key={d.name} className="flex items-baseline gap-4 border-t border-bone/10 py-3">
            <div className="min-w-0 flex-1">
              <p className="font-display text-[1.15rem] leading-snug text-cream">{d.name}</p>
              {d.detail && <p className="mt-0.5 text-[12.5px] leading-snug text-smoke">{d.detail}</p>}
            </div>
            <p className="text-[13px] tabular-nums text-bone/85">{formatPrice(d.price)}</p>
          </li>
        ))}
      </ul>
      {note && <p className="mt-3 font-display text-base italic text-smoke">{note}</p>}
    </section>
  );
}

interface DrinksDialogProps {
  open: boolean;
  onClose: () => void;
}

/** The full drinks list, as a native modal dialog (focus trap and Escape for free). */
export default function DrinksDialog({ open, onClose }: DrinksDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      scrollRef.current?.scrollTo({ top: 0 });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog ref={ref} aria-labelledby={titleId} className="sheet bg-charcoal text-bone" onClose={onClose}>
      <div className="flex h-full flex-col">
        <header
          className="flex shrink-0 items-center justify-between gap-4 border-b border-bone/10 px-5 py-3 md:px-10"
          style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
        >
          <h2 id={titleId} className="font-display text-2xl italic text-cream md:text-3xl">
            Drinks
          </h2>
          <div className="flex items-center gap-3 md:gap-6">
            <a
              href={asset(drinksNotes.pdf)}
              download
              className="link-arrow text-bone/80 hover:text-ochre"
            >
              <span className="hidden sm:inline">Download</span> PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              className="-mr-2 grid size-11 place-items-center text-bone/70 transition-colors hover:text-bone"
            >
              <span className="sr-only">Close drinks list</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m2 2 12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </header>

        <div
          ref={scrollRef}
          // Focusable so the list can be scrolled from the keyboard: it has no links.
          tabIndex={0}
          className="flex-1 overflow-y-auto overscroll-contain px-5 pb-16 pt-8 focus-visible:outline-offset-[-3px] md:px-10"
          style={{ paddingBottom: "max(4rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto max-w-6xl">
            <p className="max-w-2xl text-sm leading-relaxed text-smoke">
              Every wine on the list is organic; those marked
              <Biodynamic /> are biodynamic too. Prices are by the glass, carafe and bottle,
              where offered.
            </p>

            <div className="mt-10 gap-x-16 md:columns-2">
              {wineList.map((s) => (
                <WineTable key={s.section} section={s.section} wines={s.wines} />
              ))}
            </div>

            <div className="gap-x-16 md:columns-2">
              <DrinkList section="Cocktails" items={cocktails} note={drinksNotes.cocktails} />
              {otherDrinks.map((s) => (
                <DrinkList key={s.section} section={s.section} items={s.items} note={s.note} />
              ))}
              <section className="mb-10 break-inside-avoid">
                <h3 className="mb-2">
                  <SectionRule>Spirits</SectionRule>
                </h3>
                <p className="border-t border-bone/10 pt-3 font-display text-base italic text-smoke">
                  {drinksNotes.spirits}
                </p>
              </section>
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-bone/10 pt-6 text-[13px] text-smoke md:flex-row md:justify-between">
              <p>{site.serviceCharge}</p>
              <p>{site.allergyNote}</p>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
