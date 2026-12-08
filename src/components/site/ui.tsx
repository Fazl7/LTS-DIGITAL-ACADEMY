/**
 * Shared building blocks for public pages. Pages compose these instead of
 * inventing markup, so the house rules (dates, sources, drafts, gaps,
 * one h1, tokens only) hold everywhere.
 */
import type { ReactNode } from "react";
import { siteCopy } from "@/content/copy/site";
import { WHATSAPP_NUMBER } from "@/content/contact";
import { localePath, type Lang } from "@/i18n/config";
import { showGaps } from "@/lib/gaps";
import { Kicker, Title } from "@/components/x/brand";
import { SunnyArt } from "@/components/x/SunnyArt";

export { Gap, GapBlock } from "@/components/ui/Gap";

/* ---------------- page frame ---------------- */

export interface Crumb {
  label: string;
  path: string; // language-neutral path, e.g. "/courses"
}

/** Last word set in the serif italic accent, like the Home titles (Latin only; Malayalam stays upright). */
function splitTitle(title: string): { a: string; hi?: string } {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return { a: title };
  return { a: words.slice(0, -1).join(" "), hi: words[words.length - 1] };
}

export function PageHeader({
  lang,
  title,
  intro,
  eyebrow,
  crumbs = [],
  children,
}: {
  lang: Lang;
  title: string;
  intro?: ReactNode;
  eyebrow?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  const c = siteCopy[lang];
  const t = splitTitle(title);
  return (
    <header className="x-hero x-page-hero page-header">
      <div className="x-aurora" aria-hidden="true">
        <i className="x-blob x-blob-1" />
        <i className="x-blob x-blob-2" />
        <i className="x-grid-lines" />
        <SunnyArt />
      </div>
      <div className="x-wrap x-page-hero-in">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="x-crumbs crumbs" data-reveal>
            <ol>
              <li>
                <a href={localePath(lang, "/")}>{c.breadcrumbHome}</a>
              </li>
              {crumbs.map((cr, i) => (
                <li key={cr.path}>
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page">{cr.label}</span>
                  ) : (
                    <a href={localePath(lang, cr.path)}>{cr.label}</a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <Kicker dark>{eyebrow}</Kicker>}
        <Title as="h1" a={t.a} hi={t.hi} className="x-hero-title x-page-title" />
        {intro && (
          <div className="x-hero-sub page-intro" data-reveal style={{ ["--d" as string]: "350ms" }}>
            {intro}
          </div>
        )}
        {children && (
          <div className="x-page-hero-extra" data-reveal style={{ ["--d" as string]: "500ms" }}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}

export function Section({
  id,
  title,
  intro,
  children,
  tone = "plain",
  className = "",
}: {
  id?: string;
  title?: string;
  intro?: ReactNode;
  children: ReactNode;
  tone?: "plain" | "soft" | "rule";
  className?: string;
}) {
  const hid = id ? `${id}-title` : undefined;
  const t = title ? splitTitle(title) : null;
  return (
    <section id={id} className={`x-sec x-auto section section-${tone} ${className}`} aria-labelledby={title ? hid : undefined}>
      <div className="x-wrap">
        {(t || intro) && (
          <div className="x-head x-auto-head">
            {t && <Title id={hid} a={t.a} hi={t.hi} className="x-title-md" />}
            {intro && (
              <div className="x-lead section-intro" data-reveal>
                {intro}
              </div>
            )}
          </div>
        )}
        <div className="x-flow" data-reveal>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Firm box for rules, fees and approvals (Quiet Morning mitigation, D-011). */
export function RuleBox({ title, children, checkedOn, source, lang }: { title?: string; children: ReactNode; checkedOn?: string | null; source?: string | string[]; lang: Lang }) {
  return (
    <div className="rule-box x-rulebox">
      {title && <h3>{title}</h3>}
      <div className="rule-body">{children}</div>
      {(checkedOn !== undefined || source) && (
        <p className="rule-meta">
          {checkedOn !== undefined && <CheckedOn date={checkedOn} lang={lang} />}
          {source && <Sources urls={Array.isArray(source) ? source : [source]} lang={lang} />}
        </p>
      )}
    </div>
  );
}

/* ---------------- provenance ---------------- */

export function CheckedOn({ date, lang }: { date: string | null | undefined; lang: Lang }) {
  const c = siteCopy[lang];
  if (!date) return <span className="checked-on">{c.checkedOn}: —</span>;
  const d = new Date(`${date}T00:00:00Z`).toLocaleDateString(lang === "ml" ? "ml-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <span className="checked-on">
      {c.checkedOn} <time dateTime={date}>{d}</time>
    </span>
  );
}

export function Sources({ urls, lang }: { urls: string[]; lang: Lang }) {
  if (urls.length === 0) return null;
  return (
    <span className="sources">
      {siteCopy[lang].source}:{" "}
      {urls.map((u, i) => (
        <span key={u}>
          {i > 0 && ", "}
          {/^https?:/.test(u) ? (
            <a href={u} rel="noopener noreferrer" target="_blank">
              {new URL(u).hostname.replace(/^www\./, "")}
            </a>
          ) : (
            u
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * Agent-drafted wording (never learner content). Shown, clearly marked, only
 * where gaps show (dev, preview, ?gaps=1); hidden from visitors.
 */
export async function Draft({ children, note, lang }: { children: ReactNode; note?: string; lang: Lang }) {
  if (!(await showGaps())) return null;
  return (
    <div className="draft" data-draft>
      <p className="draft-tag">
        {siteCopy[lang].draft}
        {note ? ` · ${note}` : ""}
      </p>
      {children}
    </div>
  );
}

/** Malayalam-draft notice for a page whose Malayalam is not yet reviewed (G18). */
export function MlDraftNotice({ lang }: { lang: Lang }) {
  if (lang !== "ml") return null;
  return (
    <p className="draft-banner" role="note">
      {siteCopy.ml.draftMl}
    </p>
  );
}

/* ---------------- actions ---------------- */

export function whatsappHref(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function WhatsAppButton({ lang, text, label, variant = "secondary" }: { lang: Lang; text?: string; label?: string; variant?: "primary" | "secondary" }) {
  const c = siteCopy[lang];
  return (
    <a className={`x-btn ${variant === "primary" ? "x-btn-primary" : "x-btn-sand"} x-ripple`} href={whatsappHref(text ?? c.whatsappText)} rel="noopener noreferrer" data-magnetic="">
      <span className="x-btn-label">{label ?? c.whatsapp}</span>
      <span className="x-btn-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="x-wa">
          <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
        </svg>
      </span>
    </a>
  );
}

export function CtaRow({ children }: { children: ReactNode }) {
  return <div className="actions x-cta-row">{children}</div>;
}

/* ---------------- structured data ---------------- */

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/* ---------------- lists ---------------- */

export function Steps({ items }: { items: { title: string; body?: ReactNode }[] }) {
  return (
    <ol className="steps x-steps" data-progress>
      <span className="x-steps-rail" aria-hidden="true">
        <i />
      </span>
      {items.map((s, i) => (
        <li key={s.title} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
          <span className="steps-n" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3>{s.title}</h3>
            {s.body && <div className="steps-body">{s.body}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function CardGrid({ children, variant }: { children: ReactNode; variant?: "course" }) {
  return (
    <div className={`card-grid x-card-grid${variant === "course" ? " is-course-grid" : ""}`} data-spotlight>
      {children}
    </div>
  );
}

export function Card({
  title,
  children,
  href,
  footer,
  variant,
  linkLabel,
}: {
  title: string;
  children?: ReactNode;
  href?: string;
  footer?: ReactNode;
  variant?: "course";
  linkLabel?: string;
}) {
  const isCourseCard = variant === "course";
  return (
    <article className={`card x-spot x-card${href ? " is-link" : ""}${isCourseCard ? " is-course-card" : ""}`} data-tilt="4">
      <span className="x-spot-glow" aria-hidden="true" />
      <h3>{href ? <a href={href}>{title}</a> : title}</h3>
      {children && <div className="card-body">{children}</div>}
      {footer && (
        <div className={`card-footer${isCourseCard ? " course-card-footer" : ""}`}>
          {footer}
          {isCourseCard && href && linkLabel && (
            <a className="course-card-cta" href={href}>
              {linkLabel} <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      )}
      {href &&
        (isCourseCard ? (
          <a className="x-card-arrow course-card-arrow" href={href} aria-label={`${linkLabel ?? title}: ${title}`}>
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <span className="x-card-arrow" aria-hidden="true">
            →
          </span>
        ))}
    </article>
  );
}

/** Honest empty state for proof that has not been added yet. */
export function EmptyProof({ children }: { children: ReactNode }) {
  return <p className="empty-proof">{children}</p>;
}
