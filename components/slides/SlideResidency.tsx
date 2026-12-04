import Picture from "@/components/Picture";
import { Slide } from "@/components/deck/Deck";
import { residency } from "@/lib/content";
import { delay } from "@/lib/reveal";

export default function SlideResidency() {
  return (
    <Slide id="residency" className="bg-bone text-charcoal">
      <div className="flex h-full flex-col md:flex-row">
        {/* Photo: top on mobile, right on larger screens */}
        <div className="relative h-[40%] shrink-0 overflow-hidden md:order-2 md:h-full md:w-[46%]">
          <Picture
            name="residency"
            sizes="(min-width: 768px) 46vw, 100vw"
            className="settle absolute inset-0"
            imgClassName="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-bone to-transparent md:inset-y-0 md:right-auto md:left-0 md:h-auto md:w-24 md:bg-linear-to-r"
          />
        </div>

        <div
          data-scroll-area
          className="no-scrollbar flex flex-1 overflow-y-auto overscroll-y-contain md:items-center"
        >
          <div className="w-full max-w-xl px-6 pb-14 pt-2 md:px-14 md:py-28 lg:px-20 xl:px-24">
            <p className="reveal font-chalk text-xl text-burgundy md:text-2xl" style={delay(0)}>
              Now in residence
            </p>

            <h2
              id="residency-title"
              className="reveal mt-3 font-display text-display-xl text-charcoal"
              style={delay(100)}
            >
              {residency.name.split(" ").map((word) => (
                <span key={word} className="block">
                  {word}
                </span>
              ))}
            </h2>

            <p
              className="reveal mt-3 font-display text-display-sm italic text-taupe"
              style={delay(200)}
            >
              with {residency.chef}
            </p>

            <p
              className="reveal mt-6 max-w-sm text-[15px] leading-[1.75] text-charcoal/80 md:mt-8 md:text-base"
              style={delay(300)}
            >
              {residency.strapline} {residency.bio}
            </p>

            <p className="reveal eyebrow mt-5 text-taupe" style={delay(400)}>
              Formerly: {residency.formerly.join(" · ")}
            </p>

            <div
              className="reveal mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 md:mt-12"
              style={delay(500)}
            >
              <a href="#menus" className="btn btn-primary group">
                See the menu <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href="#visit" className="link-arrow group text-burgundy hover:text-charcoal">
                Book a table
              </a>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
