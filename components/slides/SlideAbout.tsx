import Picture from "@/components/Picture";
import { Slide } from "@/components/deck/Deck";
import { delay } from "@/lib/reveal";

const VALUES = ["Natural wine", "Charcoal & flame", "Parisian ease", "Brixton-rooted"];

export default function SlideAbout() {
  return (
    <Slide id="about" className="grain bg-charcoal">
      <div data-scroll-area className="no-scrollbar h-full overflow-y-auto overscroll-y-contain">
        <div className="mx-auto grid min-h-full max-w-6xl items-center gap-14 px-6 pb-16 pt-28 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:px-12 md:pb-20 lg:gap-20">
          <div>
            <h2
              id="about-title"
              className="reveal font-display text-display-lg italic text-cream"
              style={delay(0)}
            >
              &ldquo;A neighbourhood place, for neighbours.&rdquo;
            </h2>

            <div className="reveal-rule my-8 h-px w-16 bg-ochre md:my-10" style={delay(150)} />

            <p
              className="reveal max-w-lg text-[15px] leading-[1.75] text-smoke md:text-base"
              style={delay(250)}
            >
              Born from a love of natural wine and the conviction that good food should feel
              effortless. We opened our doors in Brixton Village because here, more than anywhere,
              the neighbourhood is the point.
            </p>

            <ul
              className="reveal mt-10 flex flex-wrap gap-x-6 gap-y-3 text-bone/80"
              style={delay(400)}
              aria-label="What we're about"
            >
              {VALUES.map((value) => (
                <li key={value} className="eyebrow flex items-center gap-2.5">
                  <span className="size-1 rounded-full bg-ochre" aria-hidden="true" />
                  {value}
                </li>
              ))}
            </ul>
          </div>

          {/* Two photos of the bar, mounted like prints */}
          <div className="relative mx-auto aspect-square w-full max-w-[min(440px,88vw)]">
            <figure
              className="reveal print absolute left-[2%] top-0 z-10 w-[46%] -rotate-3"
              style={delay(300)}
            >
              <Picture name="team" sizes="(min-width: 768px) 205px, 41vw" />
              <figcaption className="pt-1.5 text-center font-chalk text-lg leading-tight text-charcoal">
                Come and say hello
              </figcaption>
            </figure>
            <figure
              className="reveal print absolute bottom-[2%] right-0 w-[60%] rotate-2"
              style={delay(500)}
            >
              <Picture name="shopfront" sizes="(min-width: 768px) 265px, 53vw" />
              <figcaption className="pt-1.5 text-center font-chalk text-lg leading-tight text-charcoal">
                Look for the sign on Market Row
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </Slide>
  );
}
