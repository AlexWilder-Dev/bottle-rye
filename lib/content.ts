/**
 * Menus, the current residency and events.
 *
 * Edit this file to update the site. The shapes mirror the Sanity schemas in
 * /studio, so moving to a CMS later is a matter of fetching the same data.
 */

export type Dietary = "v" | "vg" | "gf";

export const DIETARY_LABELS: Record<Dietary, string> = {
  v: "vegetarian",
  vg: "vegan",
  gf: "gluten free",
};

/* ───────────────────────────── Residency ───────────────────────────── */

export const residency = {
  name: "Clangour Café",
  chef: "Sam Finnie",
  strapline: "Charcoal-led cooking, foraged ingredients, fine-dining instincts.",
  bio: "Grown in Brixton, rooted in technique.",
  formerly: ["Gastrologist", "Da Terra"],
};

/* ──────────────────────────────── Food ─────────────────────────────── */

export interface FoodItem {
  name: string;
  description?: string;
  price: number;
  dietary?: Dietary[];
}

export const foodMenu: { section: string; items: FoodItem[] }[] = [
  {
    section: "Small plates",
    items: [
      { name: "Charred leeks", description: "smoked cream, hazelnut", price: 9, dietary: ["v"] },
      { name: "Confit duck", description: "pickled damson, chicory", price: 13 },
      { name: "Foraged mushroom", description: "on toasted rye", price: 10, dietary: ["vg"] },
      { name: "Burrata", description: "heritage tomato, basil oil", price: 11, dietary: ["v"] },
    ],
  },
  {
    section: "Larger",
    items: [
      { name: "Charcoal lamb", description: "white bean, salsa verde", price: 22 },
      { name: "Whole plaice", description: "brown butter, capers", price: 24 },
      { name: "Celeriac steak", description: "walnut cream", price: 18, dietary: ["vg"] },
    ],
  },
];

/* ─────────────────────────────── Drinks ────────────────────────────── */
/* Transcribed from public/drinks-menu.pdf. Keep the two in step.        */

export interface Wine {
  vintage: string;
  name: string;
  grapes: string;
  region: string;
  biodynamic: boolean;
  /** Prices in pounds. Omit a size that isn't offered. */
  glass?: number;
  carafe?: number;
  bottle?: number;
  note?: string;
}

export const wineList: { section: string; wines: Wine[] }[] = [
  {
    section: "Sparkling",
    wines: [
      { vintage: "NV", name: "Cava", grapes: "xarel·lo", region: "catalunya, spain", biodynamic: true, glass: 8, bottle: 42 },
      { vintage: "2024", name: "Anna Pet Nat", grapes: "sauvignon blanc, riesling", region: "moravia, czech republic", biodynamic: true, glass: 11, bottle: 62 },
    ],
  },
  {
    section: "White",
    wines: [
      { vintage: "2023", name: "Bianco", grapes: "catarratto", region: "sicily, italy", biodynamic: false, glass: 6, carafe: 22 },
      { vintage: "2023", name: "Oniric", grapes: "xarel·lo", region: "penedès, spain", biodynamic: true, glass: 8, carafe: 30, bottle: 42 },
      { vintage: "2024", name: "Campana", grapes: "marsanne, roussanne, vermentino", region: "corbières, france", biodynamic: true, bottle: 48 },
      { vintage: "2024", name: "Sur le Granit", grapes: "chardonnay", region: "beaujolais, france", biodynamic: true, glass: 10, carafe: 38, bottle: 56 },
      { vintage: "2023", name: "Just White", grapes: "grüner veltliner, riesling", region: "moravia, czech republic", biodynamic: false, glass: 11, carafe: 42, bottle: 60 },
      { vintage: "2023", name: "Sybille Kuntz Qualitätswein", grapes: "riesling", region: "mosel, germany", biodynamic: true, bottle: 62 },
      { vintage: "2024", name: "O’Rosal", grapes: "albariño, loureiro", region: "rías baixas, spain", biodynamic: false, bottle: 63 },
      { vintage: "2023", name: "Espera Branco", grapes: "bical, arinto", region: "alcobaça, portugal", biodynamic: false, bottle: 67 },
      { vintage: "2022", name: "A Liberdade", grapes: "field blend", region: "dão, portugal", biodynamic: false, bottle: 72 },
    ],
  },
  {
    section: "Orange",
    wines: [
      { vintage: "2024", name: "Brisat", grapes: "xarel·lo, parellada", region: "penedès, spain", biodynamic: true, glass: 9, carafe: 34, bottle: 46 },
      { vintage: "2024", name: "Suelo Vivo Blanco", grapes: "garnacha blanca, moscatel", region: "navarra, spain", biodynamic: true, bottle: 54 },
      { vintage: "2022", name: "Procanico", grapes: "procanico", region: "tuscany, italy", biodynamic: false, bottle: 63 },
      { vintage: "NV", name: "Pepin", grapes: "muscat, klevner", region: "alsace, france", biodynamic: true, glass: 12, carafe: 45, bottle: 65 },
    ],
  },
  {
    section: "Pink",
    wines: [
      { vintage: "2024", name: "Pink", grapes: "zweigelt", region: "burgenland, austria", biodynamic: true, glass: 9, carafe: 34, bottle: 49 },
      { vintage: "2022", name: "Naturaleza Salvaje", grapes: "garnacha blanca, garnacha tinta", region: "navarra, spain", biodynamic: false, bottle: 57 },
    ],
  },
  {
    section: "Red",
    wines: [
      { vintage: "2022", name: "Tinto", grapes: "tempranillo", region: "navarra, spain", biodynamic: true, glass: 6, carafe: 22 },
      { vintage: "2023", name: "Suelo Vivo", grapes: "garnacha tinta", region: "navarra, spain", biodynamic: true, glass: 9, carafe: 34, bottle: 50, note: "served chilled" },
      { vintage: "2023", name: "Coudoulet Rouge", grapes: "grenache, mourvèdre", region: "rhône, france", biodynamic: true, glass: 9.5, carafe: 36, bottle: 53 },
      { vintage: "2024", name: "Sous les Cailloux", grapes: "syrah, cinsault, carignan", region: "languedoc, france", biodynamic: true, bottle: 56 },
      { vintage: "MV", name: "Majer", grapes: "blaufränkisch, alibernet, cabernet sauvignon", region: "hlohovec, slovakia", biodynamic: false, bottle: 58 },
      { vintage: "2023", name: "Chibu", grapes: "field blend", region: "dão, portugal", biodynamic: true, glass: 11, carafe: 42, bottle: 60 },
      { vintage: "2018", name: "Anjou Villages Brissac", grapes: "cabernet franc", region: "loire, france", biodynamic: false, glass: 11.5, carafe: 44, bottle: 62 },
      { vintage: "2022", name: "Serpent à Plumes", grapes: "malbec, merlot", region: "cahors, france", biodynamic: true, bottle: 65 },
      { vintage: "2022", name: "Crozes-Hermitage", grapes: "syrah", region: "rhône, france", biodynamic: true, bottle: 85 },
      { vintage: "2022", name: "Melo VdF", grapes: "gamay, pinot noir, chardonnay", region: "beaujolais, france", biodynamic: false, bottle: 85 },
    ],
  },
  {
    section: "Sweet",
    wines: [
      { vintage: "2022", name: "Krov Stefensberg", grapes: "riesling", region: "mosel, germany", biodynamic: true, glass: 10 },
    ],
  },
];

export interface Drink {
  name: string;
  detail?: string;
  price: number;
}

export const cocktails: Drink[] = [
  { name: "After Five", detail: "ellc vodka + cocoa butter, amontillado, vanilla, tonka syrup, fresh mint", price: 12.5 },
  { name: "Garden of Picon", detail: "picon amer, elephant sloe gin, parafante, luxardo maraschino, orange bitters", price: 12.5 },
  { name: "Serotonin Sour", detail: "cazcabel tequila, kumquat fair, campari, kwai feh, lime, egg white", price: 12.5 },
  { name: "Bedtime in Manhattan", detail: "bulleit rye + brown butter, chamomile, amaro nonino, dolin rouge", price: 12.5 },
  { name: "Kaki Sidecar", detail: "martell vs + brie, persimmon syrup, lemon, ilegal mezcal, peach bitters", price: 13 },
];

export const otherDrinks: { section: string; note?: string; items: Drink[] }[] = [
  {
    section: "Non-alcoholic",
    items: [
      { name: "Traubensaft 2024", detail: "grüner veltliner, frühroter veltliner · kamptal, austria", price: 5.5 },
      { name: "Days Lager", detail: "330ml", price: 5 },
    ],
  },
  {
    section: "Beer & cider",
    items: [
      { name: "Brixton Coldharbour Lager", detail: "can", price: 6 },
      { name: "Brixton Atlantic Pale", detail: "can", price: 6 },
      { name: "Galipette Organic Apple Cider", price: 6.5 },
      { name: "Zapian Sagardo", detail: "750ml", price: 25 },
    ],
  },
  {
    section: "Soft",
    items: [
      { name: "Fresh lemonade", price: 3.5 },
      { name: "Light tonic or lemonade", price: 3.5 },
      { name: "Soda water or ginger beer", price: 3.5 },
      { name: "Raspberry rose soda", price: 3.5 },
      { name: "Cola", price: 3.5 },
    ],
  },
  {
    section: "Hot",
    items: [
      { name: "Espresso or americano", price: 3 },
      { name: "English breakfast", price: 2.8 },
      { name: "Chamomile", price: 2.8 },
      { name: "Red forest fruit", price: 2.8 },
    ],
  },
];

export const drinksNotes = {
  cocktails: "Ask the bar about classic cocktails.",
  spirits: "Ask the bar for spirit recommendations.",
  pdf: "/drinks-menu.pdf",
};

export const wineCount = wineList.reduce((n, s) => n + s.wines.length, 0);
export const biodynamicCount = wineList.reduce(
  (n, s) => n + s.wines.filter((w) => w.biodynamic).length,
  0,
);

/** One wine by the glass from each style, for the menu preview. */
export const winesByTheGlass = wineList
  .map(({ section, wines }) => {
    const wine = wines.find((w) => w.glass !== undefined);
    return wine ? { section, wine } : null;
  })
  .filter((x): x is { section: string; wine: Wine } => x !== null);

/* ─────────────────────────────── Events ────────────────────────────── */

export interface SiteEvent {
  title: string;
  description: string;
  /** "YYYY-MM-DD". Dated events disappear from the site the day after. */
  date?: string;
  /** For regular events instead of a date, e.g. "Every Sunday". */
  recurring?: string;
  status?: string;
  /** Optional booking or ticket link. */
  url?: string;
}

export const events: SiteEvent[] = [
  {
    title: "Supper Club: Late Summer",
    date: "2025-04-12",
    description: "A six-course menu from Sam Finnie. Seasonal, charcoal-led, foraged.",
    status: "A few spots left",
  },
  {
    title: "Natural Wine Tasting",
    date: "2025-04-16",
    description: "An informal evening with three producers from the Loire Valley.",
    status: "Open to all",
  },
  {
    title: "Sunday Sessions",
    recurring: "Every Sunday",
    description: "Long lunches, good wine, nowhere to be. From 2pm.",
    status: "Walk-ins welcome",
  },
];

/** Recurring events, plus dated events from `todayIso` onwards, soonest first. */
export function upcomingEvents(todayIso: string) {
  const dated = events
    .filter((e) => e.date && e.date >= todayIso)
    .sort((a, b) => a.date!.localeCompare(b.date!));
  return [...dated, ...events.filter((e) => !e.date)];
}
