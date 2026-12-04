"use client";

import { useId, useState, type FormEvent } from "react";
import { useYear } from "@/components/SiteFooter";
import { Slide } from "@/components/deck/Deck";
import { delay } from "@/lib/reveal";
import { fullAddress, mailto, site } from "@/lib/site";

const PROMISES = [
  "New menus when they change",
  "Special evenings before they sell out",
  "The occasional wine we can't stop thinking about",
];

export default function SlideNewsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sent">("idle");
  const uid = useId();
  const year = useYear();
  const { formAction, emailField } = site.newsletter;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (formAction) {
      // Let the browser post to the mailing list provider (opens in a new tab).
      setState("sent");
      return;
    }
    // No provider yet: send the sign-up by email instead of pretending.
    e.preventDefault();
    window.location.href = mailto(
      "Newsletter sign-up",
      `Hello ${site.name},\n\nPlease add ${email} to your newsletter.\n\nThanks!\n`,
    );
    setState("sent");
  };

  return (
    <Slide id="newsletter" className="grain bg-[#1c1a17]">
      <div
        data-scroll-area
        className="no-scrollbar flex h-full flex-col overflow-y-auto overscroll-y-contain"
      >
        <div className="m-auto w-full max-w-lg px-6 pb-10 pt-28 text-center">
          <div className="reveal-rule mx-auto h-px w-10 bg-ochre" style={delay(0)} />

          <h2
            id="newsletter-title"
            className="reveal mt-8 font-display text-display-lg italic text-cream"
            style={delay(100)}
          >
            Join our table
          </h2>
          <p className="reveal mt-4 text-base leading-relaxed text-smoke" style={delay(200)}>
            No noise. Just the things worth knowing.
          </p>

          <ul className="reveal mt-9 space-y-1.5" style={delay(300)}>
            {PROMISES.map((p) => (
              <li key={p} className="font-chalk text-xl leading-snug text-bone/85">
                <span className="mr-2 text-ochre" aria-hidden="true">
                  —
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="reveal mt-10" style={delay(400)}>
            {state === "sent" && !formAction ? (
              <div role="status" className="py-4">
                <p className="font-display text-2xl italic text-cream">Nearly there.</p>
                <p className="mt-2 text-sm leading-relaxed text-smoke">
                  Your email app should have opened. Send that message and you&apos;re on the
                  list. Nothing opened? Email{" "}
                  <a href={`mailto:${site.email}`} className="text-bone underline underline-offset-2">
                    {site.email}
                  </a>
                  .
                </p>
              </div>
            ) : state === "sent" ? (
              <div role="status" className="py-4">
                <p className="font-display text-2xl italic text-cream">You&apos;re on the list.</p>
                <p className="mt-2 text-sm text-smoke">We&apos;ll be in touch, not too often.</p>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                action={formAction || undefined}
                method="post"
                target={formAction ? "_blank" : undefined}
                className="flex items-end gap-4 border-b border-bone/25 text-left transition-colors focus-within:border-ochre"
              >
                <div className="flex-1">
                  <label htmlFor={`${uid}-email`} className="sr-only">
                    Email address
                  </label>
                  <input
                    id={`${uid}-email`}
                    name={emailField}
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="min-h-12 w-full bg-transparent py-3 text-base text-bone placeholder:text-smoke/70 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="link-arrow group shrink-0 pb-0.5 text-ochre hover:text-cream"
                >
                  Subscribe <span className="arrow" aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>

          <p className="reveal mt-5 text-[13px] text-smoke" style={delay(500)}>
            No spam. Unsubscribe any time. Or follow along on{" "}
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bone underline underline-offset-2 hover:text-ochre"
            >
              Instagram
            </a>
            .
          </p>
        </div>

        <footer
          className="flex flex-col items-center gap-2 px-6 pt-6 text-center text-smoke"
          style={{ paddingBottom: "max(1.75rem, env(safe-area-inset-bottom))" }}
        >
          <p className="eyebrow">
            © {year} {site.name}
          </p>
          <p className="text-[13px]">{fullAddress}</p>
          <a href="#home" className="link-arrow group text-bone/80 hover:text-ochre">
            <span aria-hidden="true">↺</span> Back to the start
          </a>
        </footer>
      </div>
    </Slide>
  );
}
