import Logo from "@/components/brand/Logo";
import { site } from "@/lib/site";

/**
 * A short brand moment on the first visit of a session. Pure CSS (see
 * globals.css): it never blocks the page, needs no JavaScript to finish, and
 * is skipped on repeat visits, deep links and for reduced motion.
 */
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <Logo title="" className="preloader__logo h-[clamp(1.5rem,3.4vw,2.6rem)] w-auto text-bone" />
      <div className="preloader__rule mt-7 h-px w-[clamp(120px,18vw,220px)] origin-left bg-ochre/70" />
      <p className="preloader__tagline eyebrow mt-5 text-smoke">{site.tagline}</p>
    </div>
  );
}
