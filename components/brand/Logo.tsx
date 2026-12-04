interface LogoProps {
  className?: string;
  /** Accessible name. Pass "" when the logo is decorative. */
  title?: string;
}

/** The wordmark in the current text colour. Needs <LogoSymbol /> on the page. */
export default function Logo({ className, title = "Bottle + Rye" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 588 70"
      className={className}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <use href="#br-logo" />
    </svg>
  );
}
