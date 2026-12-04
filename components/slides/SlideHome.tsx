import OpenStatus from "@/components/OpenStatus";
import Picture from "@/components/Picture";
import { Slide } from "@/components/deck/Deck";
import { groupedHours } from "@/lib/hours";
import { delay } from "@/lib/reveal";
import { site } from "@/lib/site";

export default function SlideHome() {
  const hours = groupedHours();

  return (
    <Slide id="home" className="bg-ink">
      <div className="relative h-full md:flex">
        {/* Photo */}
        <div className="absolute inset-0 overflow-hidden md:relative md:flex-1">
          <Picture
            name="hero"
            priority
            sizes="(min-width: 768px) 70vw, 100vw"
            className="settle absolute inset-0"
            imgClassName="h-full w-full object-cover object-[30%_50%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 45% 45%, transparent 30%, rgb(13 11 9 / 0.55) 100%), linear-gradient(to top, rgb(13 11 9 / 0.85), rgb(13 11 9 / 0) 55%)",
            }}
          />
          <div className="absolute inset-x-10 bottom-8 hidden items-center justify-between gap-6 md:flex">
            <p className="reveal-fade eyebrow text-bone/80" style={delay(700)}>
              {site.tagline}
            </p>
            <a
              href="#about"
              className="reveal-fade link-arrow group text-bone/80 hover:text-cream"
              style={delay(1000)}
            >
              Scroll to explore <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Text: over the photo on mobile, a side panel on larger screens */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col px-6 pb-[max(3.5rem,calc(env(safe-area-inset-bottom)_+_2.5rem))] md:relative md:inset-auto md:w-[clamp(340px,32vw,480px)] md:shrink-0 md:bg-ink md:px-12 md:pb-10 md:pt-28 lg:px-14">
          <div className="flex flex-col items-center text-center md:my-auto md:items-start md:text-left">
            <div className="reveal-rule mb-9 hidden h-px w-10 bg-ochre md:block" style={delay(300)} />

            <h1
              id="home-title"
              className="reveal font-display text-[clamp(2.4rem,9vw,3rem)] italic leading-[1.05] text-cream md:text-[clamp(2.25rem,3.3vw,3.4rem)]"
              style={delay(150)}
            >
              <span className="sr-only">{site.name}: </span>A little corner
              <br />
              of Brixton
            </h1>

            <p className="reveal eyebrow mt-4 text-bone/80 md:hidden" style={delay(300)}>
              Natural wine · Chef residencies
            </p>
            <p
              className="reveal mt-6 hidden max-w-xs text-[15px] leading-relaxed text-smoke md:block"
              style={delay(300)}
            >
              Natural wine, charcoal cooking, and the kind of evening you didn&apos;t know you
              needed.
            </p>

            <div
              className="reveal mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:mt-10 md:justify-start"
              style={delay(450)}
            >
              <a href="#visit" className="btn btn-light group">
                Book a table <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href="#menus" className="link-arrow group text-bone/85 hover:text-ochre">
                See the menus
              </a>
            </div>

            <OpenStatus className="reveal mt-7 md:mt-10" />
          </div>

          {/* Hours, larger screens */}
          <div className="reveal-fade hidden border-t border-bone/10 pt-7 md:block" style={delay(800)}>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[13px]">
              {hours.map((g) => (
                <div key={g.label} className="contents">
                  <dt className="text-smoke">{g.shortLabel}</dt>
                  <dd className={g.hours ? "text-bone/85" : "text-smoke"}>{g.hours ?? "Closed"}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px] text-smoke">
              {site.address.street}, {site.address.area}
            </p>
          </div>
        </div>
      </div>
    </Slide>
  );
}
