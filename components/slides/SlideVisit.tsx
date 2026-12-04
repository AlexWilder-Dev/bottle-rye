"use client";

import { useId, useState, type FormEvent } from "react";
import OpenStatus from "@/components/OpenStatus";
import Picture from "@/components/Picture";
import SiteFooter from "@/components/SiteFooter";
import { Slide } from "@/components/deck/Deck";
import {
  DAY_NAMES,
  bookingSlots,
  formatDate,
  formatTime,
  groupedHours,
  happyHourLabel,
  londonNow,
  toMinutes,
  weekdayOf,
} from "@/lib/hours";
import { delay } from "@/lib/reveal";
import { directionsUrl, mailto, site, type ClockTime } from "@/lib/site";
import { useNow } from "@/lib/use-now";

const HOURS = groupedHours();
const MAX_GUESTS = site.booking.maxPartySize;
const GROUP = "group";

function ChevronDown() {
  return (
    <svg
      className="pointer-events-none absolute bottom-4 right-0 text-taupe"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      aria-hidden="true"
    >
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function BookingCard() {
  const now = useNow();
  const london = now ? londonNow(now) : null;
  const today = london?.isoDate ?? "";
  const uid = useId();

  const [date, setDate] = useState("");
  const [time, setTime] = useState<ClockTime | "">("");
  const [guests, setGuests] = useState("2");
  const [sent, setSent] = useState(false);

  const chosenDate = date || today;
  const day = chosenDate ? weekdayOf(chosenDate) : null;
  let slots = day === null ? [] : bookingSlots(day);
  if (chosenDate === today && london) {
    // Allow booking up to half an hour ahead.
    slots = slots.filter((s) => toMinutes(s) >= london.minutes + 30);
  }
  const chosenTime: ClockTime | "" = slots.includes(time as ClockTime)
    ? (time as ClockTime)
    : (slots.find((s) => s === "20:00") ?? slots[0] ?? "");
  const isGroup = guests === GROUP;
  const unavailable = !!chosenDate && slots.length === 0;
  const closedReason =
    day !== null && !site.openingHours[day]
      ? `We're closed on ${DAY_NAMES[day]}s.`
      : "No more tables today. Try another date.";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isGroup) {
      window.location.href = mailto(
        "Group booking enquiry",
        `Hello ${site.name},\n\nWe're a group of more than ${MAX_GUESTS} and would love to come in${
          chosenDate ? ` on ${formatDate(chosenDate, { weekday: "long" })}` : ""
        }.\n\nName:\nNumber of guests:\nPhone:\n\nThanks!\n`,
      );
      setSent(true);
      return;
    }
    if (!chosenDate || !chosenTime) return;
    const when = `${formatDate(chosenDate, { weekday: "long" })} at ${formatTime(chosenTime)}`;
    const people = `${guests} ${guests === "1" ? "person" : "people"}`;
    window.location.href = mailto(
      `Table request: ${people}, ${when}`,
      `Hello ${site.name},\n\nCould I book a table for ${people} on ${when}?\n\nName:\nPhone:\nAnything we should know (allergies, occasions):\n\nThanks!\n`,
    );
    setSent(true);
  };

  /* With a booking provider configured, hand straight over to it. */
  if (site.booking.url) {
    return (
      <div className="bg-cream p-8 text-charcoal shadow-[0_32px_80px_rgb(13_11_9/0.35)] md:p-10">
        <p className="eyebrow text-taupe">Reserve a table</p>
        <h3 className="mt-2 font-display text-display-md">Book your evening</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-taupe">
          Choose a time on our booking page. Walk-ins are always welcome too.
        </p>
        <a
          href={site.booking.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary group mt-8 w-full"
        >
          Find a table <span className="arrow" aria-hidden="true">→</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    );
  }

  return (
    <div className="bg-cream p-7 text-charcoal shadow-[0_32px_80px_rgb(13_11_9/0.35)] sm:p-8 md:p-10">
      <p className="eyebrow text-taupe">Reserve a table</p>
      <h3 className="mt-2 font-display text-display-md">Book your evening</h3>

      <form onSubmit={onSubmit} className="mt-7 space-y-5">
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label htmlFor={`${uid}-date`} className="eyebrow block text-taupe">
              Date
            </label>
            <input
              id={`${uid}-date`}
              type="date"
              required
              value={chosenDate}
              min={today || undefined}
              onChange={(e) => {
                setDate(e.target.value);
                setSent(false);
              }}
              className="field text-charcoal"
            />
          </div>
          <div className="relative">
            <label htmlFor={`${uid}-guests`} className="eyebrow block text-taupe">
              Guests
            </label>
            <select
              id={`${uid}-guests`}
              value={guests}
              onChange={(e) => {
                setGuests(e.target.value);
                setSent(false);
              }}
              className="field pr-6 text-charcoal"
            >
              {Array.from({ length: MAX_GUESTS }, (_, i) => String(i + 1)).map((n) => (
                <option key={n} value={n}>
                  {n} {n === "1" ? "guest" : "guests"}
                </option>
              ))}
              <option value={GROUP}>More than {MAX_GUESTS}</option>
            </select>
            <ChevronDown />
          </div>
        </div>

        {!isGroup && (
          <div className="relative">
            <label htmlFor={`${uid}-time`} className="eyebrow block text-taupe">
              Time
            </label>
            <select
              id={`${uid}-time`}
              value={chosenTime}
              onChange={(e) => {
                setTime(e.target.value as ClockTime);
                setSent(false);
              }}
              disabled={unavailable}
              aria-describedby={unavailable ? `${uid}-closed` : undefined}
              className="field pr-6 text-charcoal disabled:text-taupe"
            >
              {unavailable ? (
                <option value="">No times available</option>
              ) : (
                slots.map((s) => (
                  <option key={s} value={s}>
                    {formatTime(s)}
                  </option>
                ))
              )}
            </select>
            <ChevronDown />
            {unavailable && (
              <p id={`${uid}-closed`} className="mt-2 text-[13px] text-burgundy">
                {closedReason}
              </p>
            )}
          </div>
        )}

        {isGroup && (
          <p className="text-[14px] leading-relaxed text-taupe">
            For groups of more than {MAX_GUESTS}, send us a note and we&apos;ll work something out.
          </p>
        )}

        <button
          type="submit"
          disabled={!isGroup && (unavailable || !chosenTime)}
          className="btn btn-primary group w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isGroup ? "Email us about a group" : "Request this table"}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </button>
      </form>

      <p role="status" className="mt-4 min-h-[2.75rem] text-[13px] leading-relaxed text-taupe">
        {sent ? (
          <>
            Your email app should open with the details. Send it and we&apos;ll confirm by reply.
            Nothing opened? Email{" "}
            <a href={`mailto:${site.email}`} className="text-burgundy underline underline-offset-2">
              {site.email}
            </a>
            .
          </>
        ) : (
          "We confirm every booking by email. Walk-ins always welcome."
        )}
      </p>
    </div>
  );
}

export default function SlideVisit() {
  const now = useNow();
  const today = now ? londonNow(now).day : null;

  return (
    <Slide id="visit" className="bg-bone text-charcoal">
      <div
        data-scroll-area
        className="no-scrollbar h-full overflow-y-auto overscroll-y-contain md:overflow-hidden"
      >
        <div className="flex min-h-full flex-col md:h-full md:flex-row">
          {/* Address and hours */}
          <div className="px-6 pb-12 pt-28 md:flex md:w-[44%] md:shrink-0 md:flex-col md:justify-center md:px-12 md:pb-28 lg:px-16">
            <h2 id="visit-title" className="reveal eyebrow text-taupe" style={delay(0)}>
              Find us
            </h2>
            <address
              className="reveal mt-5 font-display text-display-md not-italic text-charcoal"
              style={delay(100)}
            >
              {site.address.street}
              <br />
              {site.address.area}
              <br />
              {site.address.city} {site.address.postcode}
            </address>

            <div
              className="reveal mt-4 flex flex-wrap items-center gap-x-6 gap-y-2"
              style={delay(200)}
            >
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow group text-burgundy hover:text-charcoal"
              >
                Get directions <span className="arrow" aria-hidden="true">→</span>
                <span className="sr-only"> (opens Google Maps)</span>
              </a>
              <OpenStatus tone="light" />
            </div>

            <table className="reveal mt-8 w-full max-w-sm text-[15px]" style={delay(300)}>
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {HOURS.map((g) => {
                  const isToday = today !== null && g.days.includes(today);
                  return (
                    <tr
                      key={g.label}
                      className={`border-b border-charcoal/10 ${isToday ? "text-charcoal" : "text-taupe"}`}
                    >
                      <th scope="row" className="py-2.5 pr-4 text-left font-normal">
                        {g.label}
                        {isToday && (
                          <span className="eyebrow ml-2 text-[10px] text-burgundy">Today</span>
                        )}
                      </th>
                      <td className={`py-2.5 text-right ${isToday ? "font-medium" : ""}`}>
                        {g.hours ?? "Closed"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <p
              className="reveal mt-5 font-display text-lg italic text-taupe"
              style={delay(400)}
            >
              Happy hour {happyHourLabel.time}, {happyHourLabel.days}
            </p>
          </div>

          {/* Booking, over a photo */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-14 md:px-10 md:pb-24">
            <Picture
              name="pour"
              sizes="(min-width: 768px) 56vw, 100vw"
              className="settle absolute inset-0"
              imgClassName="h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 hidden w-24 bg-linear-to-r from-bone to-transparent md:block"
            />
            <div className="reveal relative z-10 w-full max-w-sm" style={delay(250)}>
              <BookingCard />
            </div>
          </div>
        </div>

        <SiteFooter className="md:absolute md:inset-x-0 md:bottom-0 md:z-20" />
      </div>
    </Slide>
  );
}
