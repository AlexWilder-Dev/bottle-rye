"use client";

import Picture from "@/components/Picture";
import { Slide } from "@/components/deck/Deck";
import { upcomingEvents } from "@/lib/content";
import { formatDate, happyHourLabel, isHappyHour, londonNow } from "@/lib/hours";
import { delay } from "@/lib/reveal";
import { formatPrice, mailto, site } from "@/lib/site";
import { useNow } from "@/lib/use-now";

const BUILD_DATE = process.env.NEXT_PUBLIC_BUILD_DATE!;

export default function SlideEvents() {
  const now = useNow();
  const london = now ? londonNow(now) : null;
  // Until the browser knows today's date, use the build date (no hydration flash).
  const events = upcomingEvents(london?.isoDate ?? BUILD_DATE);
  const hasDated = events.some((e) => e.date);
  const happyNow = london ? isHappyHour(london) : false;

  return (
    <Slide id="events" className="grain bg-charcoal">
      <div data-scroll-area className="no-scrollbar h-full overflow-y-auto overscroll-y-contain">
        <div className="mx-auto grid min-h-full max-w-6xl content-center gap-14 px-6 pb-16 pt-28 md:grid-cols-[0.85fr_1.15fr] md:gap-14 md:px-12 lg:gap-24">
          <h2 id="events-title" className="sr-only">
            What&apos;s on
          </h2>

          {/* Happy hour */}
          <section aria-labelledby="happy-hour-title" className="relative">
            <p className="reveal font-chalk text-xl text-ochre md:text-2xl" style={delay(0)}>
              Every week
            </p>
            <h3
              id="happy-hour-title"
              className="reveal mt-2 font-display text-display-lg text-cream"
              style={delay(100)}
            >
              Happy Hour
            </h3>
            <p className="reveal mt-4 flex flex-wrap items-center gap-3 text-bone/80" style={delay(200)}>
              <span className="eyebrow">
                {happyHourLabel.days} · {happyHourLabel.time}
              </span>
              {happyNow && (
                <span className="eyebrow rounded-full bg-ochre px-2.5 py-1 text-ink">On now</span>
              )}
            </p>

            <ul className="reveal mt-8 space-y-3" style={delay(300)}>
              {site.happyHour.offers.map((offer) => (
                <li key={offer.name} className="flex items-baseline gap-4">
                  <span className="w-14 shrink-0 font-display text-3xl text-ochre tabular-nums">
                    {formatPrice(offer.price)}
                  </span>
                  <span className="font-display text-xl text-bone/90">{offer.name}</span>
                </li>
              ))}
            </ul>

            <figure
              className="reveal print mt-12 hidden w-40 rotate-[-4deg] lg:block"
              style={delay(450)}
            >
              <Picture name="martini" sizes="160px" />
            </figure>
          </section>

          {/* Coming up */}
          <section aria-labelledby="coming-up-title" className="flex flex-col">
            <h3 id="coming-up-title" className="reveal eyebrow text-smoke" style={delay(150)}>
              Coming up
            </h3>

            <ul className="mt-4">
              {events.map((event, i) => (
                <li
                  key={event.title}
                  className="reveal grid gap-x-8 gap-y-1 border-t border-bone/10 py-6 sm:grid-cols-[8.5rem_1fr]"
                  style={delay(250 + i * 100)}
                >
                  <p className="eyebrow pt-1.5 text-ochre">
                    {event.date ? (
                      <time dateTime={event.date}>{formatDate(event.date)}</time>
                    ) : (
                      event.recurring
                    )}
                  </p>
                  <div>
                    <h4 className="font-display text-2xl leading-snug text-cream">
                      {event.url ? (
                        <a
                          href={event.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline-offset-4 hover:underline"
                        >
                          {event.title}
                        </a>
                      ) : (
                        event.title
                      )}
                    </h4>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-smoke">{event.description}</p>
                    {event.status && (
                      <p className="mt-2 text-[13px] tracking-wide text-bone/70">{event.status}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {!hasDated && (
              <p
                className="reveal border-t border-bone/10 pt-6 text-[15px] leading-relaxed text-smoke"
                style={delay(400)}
              >
                New supper clubs and tastings go to the newsletter first.{" "}
                <a href="#newsletter" className="text-bone underline underline-offset-4 hover:text-ochre">
                  Join the list
                </a>{" "}
                or follow{" "}
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone underline underline-offset-4 hover:text-ochre"
                >
                  @{site.instagram.handle}
                </a>
                .
              </p>
            )}

            <div
              className="reveal mt-10 flex flex-col gap-4 border border-bone/15 p-6 sm:flex-row sm:items-center sm:justify-between md:mt-auto"
              style={delay(500)}
            >
              <p className="font-display text-xl italic text-cream">Want the whole place?</p>
              <a
                href={mailto("Private hire enquiry", "Hello Bottle + Rye,\n\nI'd love to talk about hiring the bar.\n\nDate:\nNumber of guests:\nWhat we have in mind:\n\nThanks,\n")}
                className="btn btn-light group shrink-0"
              >
                Ask about private hire <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </Slide>
  );
}
