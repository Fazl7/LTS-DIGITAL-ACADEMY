import { Fragment } from "react";
/**
 * The LTS mark, redrawn as SVG from public/images/Digital Academy new logo.png
 * (navy tile, white chevron, lavender dot, sand bar) so it stays crisp at any
 * size and can draw itself in. Colours come from the logo file itself.
 */
export function Mark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`x-mark ${className}`} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <rect width="64" height="64" rx="16" className="x-mark-tile" />
      <path d="M17 39 L32 19 L47 39" className="x-mark-chev" pathLength={1} />
      <rect x="20" y="46" width="24" height="4" rx="2" className="x-mark-bar" />
      <circle cx="32" cy="19" r="4.6" className="x-mark-dot" />
    </svg>
  );
}

export function Logo({ label, sub }: { label: string; sub: string }) {
  return (
    <span className="x-logo">
      <Mark />
      <span className="x-logo-text">
        <span className="x-logo-name">{label}</span>{" "}
        <span className="x-logo-sub">{sub}</span>
      </span>
    </span>
  );
}

/** Headline helper: words rise in one by one; the "hi" part is set in the serif italic accent. */
export function Title({ as: Tag = "h2", id, a, hi, className = "" }: { as?: "h1" | "h2"; id?: string; a: string; hi?: string; className?: string }) {
  const words = [...a.split(" ").map((w) => ({ w, em: false })), ...(hi ? hi.split(" ").map((w) => ({ w, em: true })) : [])];
  return (
    <Tag id={id} className={`x-title ${className}`} data-reveal>
      {words.map(({ w, em }, i) => (
        <Fragment key={i}>
          <span className="x-word" style={{ ["--i" as string]: i }}>
            <span className={em ? "x-em" : undefined}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

export function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`x-kicker${dark ? " is-dark" : ""}`} data-reveal>
      <span className="x-kicker-dot" aria-hidden="true" />
      {children}
    </p>
  );
}
