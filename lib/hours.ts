import { site, type ClockTime, type Weekday } from "./site";

export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;
const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/** British weeks start on Monday. */
const WEEK_ORDER: Weekday[] = [1, 2, 3, 4, 5, 6, 0];

export function toMinutes(time: ClockTime): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(mins: number): ClockTime {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` as ClockTime;
}

/** "17:00" → "5pm", "18:30" → "6:30pm", "24:00" → "midnight" */
export function formatTime(time: ClockTime | number): string {
  const mins = typeof time === "number" ? time : toMinutes(time);
  if (mins % (24 * 60) === 0) return "midnight";
  const h24 = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  const suffix = h24 >= 12 ? "pm" : "am";
  const h12 = h24 % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
}

export function formatRange(open: ClockTime, close: ClockTime) {
  return `${formatTime(open)} – ${formatTime(close)}`;
}

function dayRangeLabel(days: Weekday[], short = false) {
  const names = short ? DAY_SHORT : DAY_NAMES;
  const first = names[days[0]];
  const last = names[days[days.length - 1]];
  return days.length === 1 ? first : `${first} – ${last}`;
}

export interface HoursGroup {
  days: Weekday[];
  label: string;
  shortLabel: string;
  /** null when closed */
  hours: string | null;
}

/** Consecutive days with the same hours, Monday first: "Tuesday – Thursday · 5pm – 11pm". */
export function groupedHours(): HoursGroup[] {
  const groups: HoursGroup[] = [];
  let key = "";
  for (const day of WEEK_ORDER) {
    const h = site.openingHours[day];
    const k = h ? `${h.open}-${h.close}` : "closed";
    const last = groups[groups.length - 1];
    if (last && k === key) {
      last.days.push(day);
    } else {
      groups.push({ days: [day], label: "", shortLabel: "", hours: h ? formatRange(h.open, h.close) : null });
      key = k;
    }
  }
  for (const g of groups) {
    g.label = dayRangeLabel(g.days);
    g.shortLabel = dayRangeLabel(g.days, true);
  }
  return groups;
}

export const happyHourLabel = {
  days: dayRangeLabel(site.happyHour.days, true),
  daysLong: dayRangeLabel(site.happyHour.days),
  time: formatRange(site.happyHour.start, site.happyHour.end),
};

export interface LondonNow {
  day: Weekday;
  minutes: number;
  /** "2026-12-04" */
  isoDate: string;
}

const londonFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timeZone,
  weekday: "short",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** The current day and time at the venue, whatever the visitor's time zone. */
export function londonNow(date: Date): LondonNow {
  const parts = Object.fromEntries(londonFormatter.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    day: DAY_SHORT.indexOf(parts.weekday as (typeof DAY_SHORT)[number]) as Weekday,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    isoDate: `${parts.year}-${parts.month}-${parts.day}`,
  };
}

export interface OpenStatus {
  isOpen: boolean;
  text: string;
}

export function openStatus(now: LondonNow): OpenStatus {
  const today = site.openingHours[now.day];
  if (today) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (now.minutes >= open && now.minutes < close) {
      const closingSoon = close - now.minutes <= 60;
      return {
        isOpen: true,
        text: `${closingSoon ? "Closing soon" : "Open now"} · until ${formatTime(close)}`,
      };
    }
    if (now.minutes < open) {
      return { isOpen: false, text: `Opens today at ${formatTime(open)}` };
    }
  }
  for (let offset = 1; offset <= 7; offset++) {
    const day = ((now.day + offset) % 7) as Weekday;
    const hours = site.openingHours[day];
    if (hours) {
      const when = offset === 1 ? "tomorrow" : DAY_NAMES[day];
      return { isOpen: false, text: `Closed · opens ${when} at ${formatTime(hours.open)}` };
    }
  }
  return { isOpen: false, text: "Closed" };
}

export function isHappyHour(now: LondonNow) {
  return (
    site.happyHour.days.includes(now.day) &&
    now.minutes >= toMinutes(site.happyHour.start) &&
    now.minutes < toMinutes(site.happyHour.end)
  );
}

/** Weekday of a calendar date such as "2026-12-04". */
export function weekdayOf(isoDate: string): Weekday {
  return new Date(`${isoDate}T00:00:00Z`).getUTCDay() as Weekday;
}

/** Bookable times for a given day, from opening until the last sitting. */
export function bookingSlots(day: Weekday): ClockTime[] {
  const hours = site.openingHours[day];
  if (!hours) return [];
  const { lastSittingBeforeClose, slotInterval } = site.booking;
  const first = toMinutes(hours.open);
  const last = toMinutes(hours.close) - lastSittingBeforeClose;
  const slots: ClockTime[] = [];
  for (let t = first; t <= last; t += slotInterval) slots.push(fromMinutes(t));
  return slots;
}

/** "2026-12-04" → "Fri 4 December" */
export function formatDate(isoDate: string, opts: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    ...opts,
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

/** schema.org OpeningHoursSpecification, for search engines. */
export function openingHoursSpecification() {
  return groupedHours()
    .filter((g) => g.hours)
    .map((g) => {
      const h = site.openingHours[g.days[0]]!;
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: g.days.map((d) => DAY_NAMES[d]),
        opens: h.open,
        // schema.org has no "24:00"; Google recommends 23:59 for midnight.
        closes: h.close === "24:00" ? "23:59" : h.close,
      };
    });
}
