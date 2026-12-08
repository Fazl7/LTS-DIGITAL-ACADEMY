import { Fragment } from "react";
import Image from "next/image";
/**
 * The Live to Smile badge (public/images/logo.jpg — the round black/yellow
 * "LIVE TO Smile" logo). Clipped to a circle so the JPEG's white corners
 * never show on dark backgrounds.
 */
export function Mark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <Image
      src="/images/logo.jpg"
      width={120}
      height={120}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      className={`x-mark ${className}`}
      style={{ borderRadius: "50%", objectFit: "cover" }}
    />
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
