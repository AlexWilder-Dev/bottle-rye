/**
 * Everything about the venue in one place. Change a detail here and it updates
 * across the whole site: the slides, the footer, the booking form, the search
 * engine data and the social preview.
 */

/** 0 = Sunday … 6 = Saturday, matching JavaScript's Date#getDay(). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** 24-hour "HH:MM". Use "24:00" for midnight closing. */
export type ClockTime = `${number}:${number}`;

export type OpeningHours = Record<Weekday, { open: ClockTime; close: ClockTime } | null>;

const openingHours: OpeningHours = {
  0: { open: "14:00", close: "22:00" }, // Sunday
  1: null, // Monday: closed
  2: { open: "17:00", close: "23:00" },
  3: { open: "17:00", close: "23:00" },
  4: { open: "17:00", close: "23:00" },
  5: { open: "16:00", close: "24:00" },
  6: { open: "16:00", close: "24:00" },
};

export const site = {
  name: "Bottle + Rye",
  shortName: "Bottle + Rye",
  tagline: "Natural wine bar · Brixton Village",
  description:
    "An independent natural wine bar in Brixton Village, London. Rotating chef residencies, carefully chosen wines, neighbourhood spirit.",

  /** The public URL, used for social previews, the sitemap and search data. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://alexwilder-dev.github.io/bottle-rye").replace(
    /\/$/,
    "",
  ),

  email: "hello@bottleandrye.com",
  instagram: {
    handle: "bottleandrye",
    url: "https://www.instagram.com/bottleandrye/",
  },

  address: {
    street: "404–406 Market Row",
    area: "Brixton Village",
    city: "London",
    postcode: "SW9 8LD",
    country: "GB",
  },

  /** Hours are interpreted in this time zone, wherever the visitor is. */
  timeZone: "Europe/London",

  openingHours,

  happyHour: {
    days: [2, 3, 4, 5, 6] as Weekday[],
    start: "17:00" as ClockTime,
    end: "18:30" as ClockTime,
    offers: [
      { name: "House wine & beer", detail: "Rotating natural selection", price: 5 },
      { name: "Cocktails", detail: "Full cocktail menu", price: 8 },
      { name: "Any two small plates", price: 14 },
    ],
  },

  booking: {
    /**
     * Paste a booking link here (SevenRooms, Resy, OpenTable, Tock…) and every
     * "Book" button will open it, with date, time and party size added where the
     * provider supports it. Leave empty to send booking requests by email.
     */
    url: "",
    /** Last booking slot, in minutes before closing time. */
    lastSittingBeforeClose: 90,
    /** Gap between booking slots, in minutes. */
    slotInterval: 30,
    maxPartySize: 8,
  },

  newsletter: {
    /**
     * The form endpoint from your mailing list provider (Buttondown, Mailchimp,
     * Kit, etc.). It must accept a standard form POST with an "email" field.
     * Leave empty and sign-ups are sent to the email address above instead.
     */
    formAction: "",
    emailField: "email",
  },

  serviceCharge: "A discretionary 12.5% service charge is added to all bills.",
  allergyNote: "Please let a member of staff know about any allergies.",
} as const;

export const fullAddress = [
  site.address.street,
  site.address.area,
  `${site.address.city} ${site.address.postcode}`,
].join(", ");

export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${fullAddress}`,
)}`;

/** Prefix a path in /public with the deploy base path (e.g. "/bottle-rye"). */
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

/** Build a mailto: link with an optional subject and body. */
export function mailto(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}

export function formatPrice(value: number) {
  return Number.isInteger(value) ? `£${value}` : `£${value.toFixed(2)}`;
}
