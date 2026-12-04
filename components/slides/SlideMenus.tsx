"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import DrinksDialog from "@/components/DrinksDialog";
import { Slide } from "@/components/deck/Deck";
import {
  DIETARY_LABELS,
  biodynamicCount,
  cocktails,
  drinksNotes,
  foodMenu,
  residency,
  wineCount,
  winesByTheGlass,
  type Dietary,
} from "@/lib/content";
import { happyHourLabel, isHappyHour, londonNow } from "@/lib/hours";
import { delay } from "@/lib/reveal";
import { asset, formatPrice, site } from "@/lib/site";
import { useIndicator } from "@/lib/use-indicator";
import { useNow } from "@/lib/use-now";

const TABS = [
  { id: "food", label: "Food" },
  { id: "drinks", label: "Drinks" },
  { id: "happy-hour", label: "Happy hour" },
] as const;
type TabId = (typeof TABS)[number]["id"];

function DietaryMarks({ marks }: { marks?: Dietary[] }) {
  if (!marks?.length) return null;
  return (
    <span className="ml-2 inline-flex translate-y-[-0.1em] gap-1 align-middle">
      {marks.map((m) => (
        <abbr
          key={m}
          title={DIETARY_LABELS[m]}
          className="grid h-[18px] min-w-[18px] place-items-center rounded-full border border-current px-1 font-body text-[9px] font-medium uppercase not-italic leading-none tracking-wide text-taupe no-underline"
        >
          {m}
        </abbr>
      ))}
    </span>
  );
}

function MenuRow({
  name,
  detail,
  price,
  dietary,
}: {
  name: string;
  detail?: string;
  price: number;
  dietary?: Dietary[];
}) {
  return (
    <li className="border-b border-charcoal/10 py-3.5">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-[1.2rem] leading-snug text-charcoal">
          {name}
          <DietaryMarks marks={dietary} />
        </span>
        <span className="leader" aria-hidden="true" />
        <span className="text-sm font-medium tabular-nums text-charcoal">{formatPrice(price)}</span>
      </div>
      {detail && <p className="mt-0.5 text-[13px] leading-snug text-taupe">{detail}</p>}
    </li>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="eyebrow mb-1 text-taupe">{children}</h3>;
}

function FoodPanel() {
  return (
    <>
      <p className="mb-8 text-center font-display text-lg italic text-taupe">
        Cooked by {residency.chef} for {residency.name}
      </p>
      <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
        {foodMenu.map(({ section, items }) => (
          <section key={section}>
            <SectionTitle>{section}</SectionTitle>
            <ul>
              {items.map((item) => (
                <MenuRow key={item.name} {...item} detail={item.description} />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-8 text-center text-[13px] text-taupe">
        <span className="font-medium">v</span> vegetarian · <span className="font-medium">vg</span>{" "}
        vegan · {site.allergyNote}
      </p>
    </>
  );
}

function DrinksPanel({ onOpenList }: { onOpenList: () => void }) {
  return (
    <>
      <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
        <section>
          <SectionTitle>Cocktails</SectionTitle>
          <ul>
            {cocktails.map((c) => (
              <MenuRow key={c.name} {...c} />
            ))}
          </ul>
          <p className="mt-3 text-[13px] text-taupe">{drinksNotes.cocktails}</p>
        </section>
        <section>
          <SectionTitle>Wine by the glass</SectionTitle>
          <ul>
            {winesByTheGlass.map(({ section, wine }) => (
              <MenuRow
                key={wine.name}
                name={wine.name}
                detail={`${section} · ${wine.grapes} · ${wine.region}`}
                price={wine.glass!}
              />
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-charcoal/15 pt-7 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-xl italic leading-snug text-charcoal">
            The full list is a longer read.
          </p>
          <p className="mt-1 text-sm text-taupe">
            {wineCount} wines, all organic and {biodynamicCount} biodynamic, plus beer, cider and
            soft drinks.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button type="button" onClick={onOpenList} className="btn btn-primary group">
            Full drinks list <span className="arrow" aria-hidden="true">→</span>
          </button>
          <a
            href={asset(drinksNotes.pdf)}
            download
            className="link-arrow text-burgundy hover:text-charcoal"
          >
            PDF
          </a>
        </div>
      </div>
    </>
  );
}

function HappyHourPanel() {
  const now = useNow();
  const onNow = now ? isHappyHour(londonNow(now)) : false;
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <SectionTitle>{happyHourLabel.daysLong}</SectionTitle>
          <p className="font-display text-3xl italic text-burgundy">{happyHourLabel.time}</p>
        </div>
        {onNow && (
          <p className="eyebrow rounded-full bg-burgundy px-3 py-1.5 text-cream">On now</p>
        )}
      </div>
      <ul>
        {site.happyHour.offers.map((offer) => (
          <MenuRow
            key={offer.name}
            name={offer.name}
            detail={"detail" in offer ? offer.detail : undefined}
            price={offer.price}
          />
        ))}
      </ul>
      <p className="mt-6 font-display text-lg italic text-taupe">
        Walk-ins always welcome during happy hour.
      </p>
    </div>
  );
}

export default function SlideMenus() {
  const [tab, setTab] = useState<TabId>("food");
  const [listOpen, setListOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tablistRef = useRef<HTMLDivElement>(null);
  const indicator = useIndicator(tablistRef, '[aria-selected="true"]', tab);
  const uid = useId();

  // Arrow keys move between tabs (WAI-ARIA tabs pattern, automatic activation).
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = TABS.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <Slide id="menus" className="bg-bone text-charcoal">
      <div className="flex h-full flex-col">
        <div className="shrink-0 px-6 pt-24 md:pt-28">
          <h2 id="menus-title" className="sr-only">
            Menus
          </h2>
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Menus"
            className="reveal relative mx-auto flex max-w-md justify-center gap-2 border-b border-charcoal/10 sm:gap-6"
            style={delay(0)}
          >
            {TABS.map((t, i) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${t.id}`}
                  aria-selected={active}
                  aria-controls={`${uid}-panel-${t.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`eyebrow px-3 pb-3.5 pt-2 transition-colors duration-300 ${
                    active ? "text-charcoal" : "text-taupe hover:text-charcoal"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px left-0 h-0.5 bg-burgundy transition-[translate,width] duration-500 ease-out-expo"
              style={{ width: indicator?.width ?? 0, translate: `${indicator?.left ?? 0}px 0` }}
            />
          </div>
        </div>

        <div
          data-scroll-area
          className="reveal no-scrollbar flex-1 overflow-y-auto overscroll-y-contain px-6 md:px-10"
          style={delay(150)}
        >
          {TABS.map((t) => (
            <div
              key={t.id}
              role="tabpanel"
              id={`${uid}-panel-${t.id}`}
              aria-labelledby={`${uid}-tab-${t.id}`}
              hidden={tab !== t.id}
              tabIndex={0}
              className="mx-auto max-w-5xl py-8 focus-visible:outline-offset-8 md:py-10"
            >
              {t.id === "food" && <FoodPanel />}
              {t.id === "drinks" && <DrinksPanel onOpenList={() => setListOpen(true)} />}
              {t.id === "happy-hour" && <HappyHourPanel />}
            </div>
          ))}
        </div>

        <div className="flex shrink-0 flex-col items-center justify-between gap-1 border-t border-charcoal/10 px-6 py-3 text-center sm:flex-row sm:text-left md:px-10 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <p className="text-[12px] text-taupe">{site.serviceCharge}</p>
          <p className="font-display text-lg italic text-charcoal/80">
            Ready to taste?{" "}
            <a href="#visit" className="not-italic text-burgundy underline-offset-4 hover:underline">
              Book a table →
            </a>
          </p>
        </div>
      </div>

      <DrinksDialog open={listOpen} onClose={() => setListOpen(false)} />
    </Slide>
  );
}
