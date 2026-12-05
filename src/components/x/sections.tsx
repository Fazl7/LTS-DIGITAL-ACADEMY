/**
 * Server sections for the Grounded & Executive UI (Home + NIOS 10th).
 * Rhythm alternates dark navy, white, sand and lavender surfaces so no two
 * sections in a row look the same. Every block works without JS.
 */
import type { ReactNode } from "react";
import { EXEC, UNIVERSITIES, type ExecCopy } from "@/content/copy/exec";
import { siteCopy } from "@/content/copy/site";
import { ADDRESS, MAP_URL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/content/contact";
import { PROGRAMME_SLUGS } from "@/content/programmes";
import { localePath, type Lang } from "@/i18n/config";
import type { SampleTestimonial } from "@/lib/content-files/types";
import type { Story } from "@/lib/trust/types";
import { Gap, whatsappHref } from "@/components/site/ui";
import { LangSwitch } from "@/components/site/LangSwitch";
import { LiteToggle } from "@/components/site/LiteToggle";
import { LeadForm } from "@/components/site/LeadForm";
import { ThemeToggle } from "@/components/v3/ThemeToggle";
import { Icon, type IconName } from "@/components/v3/art";
import { Kicker, Logo, Mark, Title } from "./brand";

const copyOf = (lang: Lang) => EXEC[lang] as ExecCopy;

export function Section({ id, tone = "white", children, labelledBy, className = "" }: { id?: string; tone?: "white" | "paper" | "navy" | "sand" | "lav"; children: ReactNode; labelledBy?: string; className?: string }) {
  return (
    <section id={id} className={`x-sec x-sec-${tone} ${className}`} aria-labelledby={labelledBy}>
      <div className="x-wrap">{children}</div>
    </section>
  );
}

export function Btn({ href, children, variant = "primary", icon, wa = false, magnetic = true, size = "md" }: { href: string; children: ReactNode; variant?: "primary" | "light" | "ghost" | "sand" | "lav"; icon?: IconName | "arrow" | "wa"; wa?: boolean; magnetic?: boolean; size?: "md" | "lg" }) {
  return (
    <a className={`x-btn x-btn-${variant} x-btn-${size} x-ripple`} href={href} rel={wa ? "noopener noreferrer" : undefined} data-magnetic={magnetic ? "" : undefined}>
      <span className="x-btn-label">{children}</span>
      {icon && (
        <span className="x-btn-icon" aria-hidden="true">
          {icon === "arrow" ? <span>→</span> : icon === "wa" ? <WaIcon /> : <Icon name={icon} />}
        </span>
      )}
    </a>
  );
}

export const WaIcon = () => (
  <svg viewBox="0 0 24 24" className="x-wa" aria-hidden="true">
    <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

/* ---------------- header ---------------- */

export function ExecHeader({ lang }: { lang: Lang }) {
  const x = copyOf(lang);
  const s = siteCopy[lang];
  const L = (p: string) => localePath(lang, p);
  const home = L("/");
  const links: [string, string][] = [
    [L("/courses"), x.nav.programmes],
    [`${home}#how`, x.nav.how],
    [`${home}#batches`, x.nav.batches],
    [`${home}#stories`, x.nav.stories],
    [`${home}#faq`, x.nav.faq],
  ];
  return (
    <header className="x-header" data-header>
      <span className="x-scrollbar" data-scrollbar aria-hidden="true" />
      <div className="x-header-in">
        <a href={home} className="x-home" aria-label={`${s.brand.name} ${s.brand.sub}`}>
          <Logo label="Live to Smile" sub="Digital Academy" />
        </a>
        <nav className="x-nav" aria-label={lang === "ml" ? "പ്രധാന മെനു" : "Main"}>
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="x-header-tools">
          <LangSwitch lang={lang} label={s.otherLang} />
          <ThemeToggle lang={lang} />
          <a className="x-btn x-btn-primary x-btn-sm x-ripple x-header-cta" href="#contact" data-magnetic="">
            <span className="x-btn-label">{x.cta}</span>
          </a>
          <details className="x-menu" data-menu>
            <summary className="x-menu-btn" aria-label={x.menu}>
              <span className="x-burger" aria-hidden="true">
                <i />
                <i />
              </span>
            </summary>
            <div className="x-menu-sheet">
              <ul>
                {links.map(([href, label], i) => (
                  <li key={href} style={{ ["--i" as string]: i }}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
                <li style={{ ["--i" as string]: links.length }}>
                  <a href="#contact">{x.nav.contact}</a>
                </li>
              </ul>
              <a className="x-btn x-btn-sand x-btn-lg" href={whatsappHref(s.whatsappText)} rel="noopener noreferrer">
                <span className="x-btn-label">{x.contact.wa}</span>
                <span className="x-btn-icon" aria-hidden="true">
                  <WaIcon />
                </span>
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

/* ---------------- hero ---------------- */

export function Hero({ lang, count, findHref }: { lang: Lang; count: { count: number; graduates?: number | null; startYear: number; asOf: string } | null; findHref: string }) {
  const x = copyOf(lang).hero;
  const s = siteCopy[lang];
  const loc = lang === "ml" ? "ml-IN" : "en-IN";
  return (
    <section className="x-hero" aria-labelledby="hero-title">
      <div className="x-aurora" aria-hidden="true">
        <i className="x-blob x-blob-1" />
        <i className="x-blob x-blob-2" />
        <i className="x-blob x-blob-3" />
        <i className="x-grid-lines" />
      </div>
      <div className="x-wrap x-hero-grid">
        <div className="x-hero-copy">
          <Kicker dark>{x.eyebrow}</Kicker>
          <Title as="h1" id="hero-title" a={x.h1a} hi={x.h1b} className="x-hero-title" />
          <p className="x-hero-sub" data-reveal style={{ ["--d" as string]: "500ms" }}>
            {x.sub}
          </p>
          <div className="x-cta-row" data-reveal style={{ ["--d" as string]: "650ms" }}>
            <Btn href={findHref} variant="sand" size="lg" icon="arrow">
              {x.primary}
            </Btn>
            <Btn href={whatsappHref(s.whatsappText)} variant="ghost" size="lg" icon="wa" wa>
              {x.secondary}
            </Btn>
          </div>
          {count ? (
            <dl className="x-hero-stats" data-reveal style={{ ["--d" as string]: "800ms" }}>
              <div>
                <dt className="x-sr">{x.learners}</dt>
                <dd>
                  <strong>
                    <span data-count={count.count} data-locale={loc}>
                      {count.count.toLocaleString(loc)}
                    </span>
                    +
                  </strong>
                  <span>{x.learners}</span>
                </dd>
              </div>
              {count.graduates ? (
                <div>
                  <dt className="x-sr">{x.graduates}</dt>
                  <dd>
                    <strong>
                      <span data-count={count.graduates} data-locale={loc}>
                        {count.graduates.toLocaleString(loc)}
                      </span>
                      +
                    </strong>
                    <span>{x.graduates}</span>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="x-sr">{x.since}</dt>
                <dd>
                  <strong>{count.startYear}</strong>
                  <span>{x.since}</span>
                </dd>
              </div>
            </dl>
          ) : (
            <Gap slot="student-count" />
          )}
        </div>

        <div className="x-hero-stage" aria-hidden="true">
          <div className="x-phone" data-tilt="10">
            <div className="x-phone-glare" />
            <div className="x-phone-top">
              <Mark className="x-phone-mark" />
              <div>
                <p className="x-phone-name">{x.chat.name}</p>
                <p className="x-phone-status">
                  <i /> {x.chat.status}
                </p>
              </div>
            </div>
            <div className="x-chat">
              <p className="x-msg x-msg-in" style={{ ["--d" as string]: "0.9s" }}>
                {x.chat.m1}
              </p>
              <p className="x-typing" style={{ ["--d" as string]: "1.7s" }}>
                <i />
                <i />
                <i />
              </p>
              <p className="x-msg x-msg-out" style={{ ["--d" as string]: "2.7s" }}>
                {x.chat.m2}
              </p>
              <p className="x-msg x-msg-in" style={{ ["--d" as string]: "3.8s" }}>
                {x.chat.m3}
              </p>
              <p className="x-msg x-msg-out" style={{ ["--d" as string]: "4.9s" }}>
                {x.chat.m4}
              </p>
            </div>
          </div>
          <div className="x-float x-float-1">
            <span className="x-live-dot" />
            <span>
              <b>{x.live}</b>
              {x.liveBody}
            </span>
          </div>
          <div className="x-float x-float-2">
            <span className="x-float-ico">
              <Icon name="ticket" />
            </span>
            <b>{x.ticket}</b>
          </div>
          <div className="x-float x-float-3">
            <span className="x-float-ico is-sand">
              <Icon name="result" />
            </span>
            <b>{x.grad}</b>
          </div>
          <div className="x-orbit">
            <i />
          </div>
        </div>
      </div>
      <a className="x-scroll-cue" href="#unis" aria-label={lang === "ml" ? "താഴേക്ക്" : "Scroll down"}>
        <i />
      </a>
    </section>
  );
}

/* ---------------- university marquee ---------------- */

export function Unis({ lang }: { lang: Lang }) {
  const x = copyOf(lang);
  const row = (hidden: boolean) => (
    <ul className="x-marquee-row" aria-hidden={hidden || undefined}>
      {UNIVERSITIES.map((u) => (
        <li key={u}>
          <span className="x-uni">
            <Mark className="x-uni-mark" />
            {u}
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <section id="unis" className="x-unis" aria-label={x.unis}>
      <p className="x-unis-label">{x.unis}</p>
      <div className="x-marquee">
        <div className="x-marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <Gap id="G05" label="logo files and permission (names are used for now)" />
    </section>
  );
}

/* ---------------- who it's for: bento with spotlight ---------------- */

export function Who({ lang }: { lang: Lang }) {
  const x = copyOf(lang).who;
  return (
    <Section id="who" tone="white" labelledBy="who-title">
      <div className="x-head">
        <Kicker>{x.kicker}</Kicker>
        <Title id="who-title" a={x.h} hi={x.hi} />
      </div>
      <ul className="x-bento" data-spotlight>
        {x.cards.map((c, i) => (
          <li key={c.t} className={`x-spot x-bento-${i + 1}`} data-reveal data-tilt="5" style={{ ["--d" as string]: `${i * 90}ms` }}>
            <span className="x-spot-glow" aria-hidden="true" />
            <span className="x-bento-n" aria-hidden="true">
              0{i + 1}
            </span>
            <span className="x-ico">
              <Icon name={c.icon as IconName} />
            </span>
            <p className="x-tag">{c.tag}</p>
            <h3>{c.t}</h3>
            <p>{c.b}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------- journey: sticky scroll story ---------------- */

export function Journey({ lang, steps, kicker, h, hi, id = "how" }: { lang: Lang; steps: { icon: string; t: string; b: string }[]; kicker: string; h: string; hi: string; id?: string }) {
  return (
    <section id={id} className="x-sec x-sec-navy x-journey-sec" aria-labelledby={`${id}-title`}>
      <div className="x-wrap">
        <div className="x-head">
          <Kicker dark>{kicker}</Kicker>
          <Title id={`${id}-title`} a={h} hi={hi} />
        </div>
        <div className="x-journey" data-journey data-active="1" style={{ ["--n" as string]: steps.length }}>
          <div className="x-journey-visual" aria-hidden="true">
            <div className="x-jv-ring">
              <svg viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="88" className="x-jv-track" />
                <circle cx="100" cy="100" r="88" className="x-jv-fill" pathLength={1} />
              </svg>
              {steps.map((s, i) => (
                <div key={s.t} className="x-jv-step" data-n={i + 1}>
                  <span className="x-jv-ico">
                    <Icon name={s.icon as IconName} />
                  </span>
                  <span className="x-jv-num">
                    {String(i + 1).padStart(2, "0")}
                    <small>/{String(steps.length).padStart(2, "0")}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <ol className="x-journey-steps" data-progress>
            <span className="x-rail" aria-hidden="true">
              <i />
            </span>
            {steps.map((s, i) => (
              <li key={s.t} className="x-jstep" data-step={i + 1} data-reveal>
                <span className="x-jstep-dot" aria-hidden="true">
                  <Icon name={s.icon as IconName} />
                </span>
                <p className="x-jstep-n">{lang === "ml" ? `ഘട്ടം ${i + 1}` : `Step ${i + 1}`}</p>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------- proof: counters ---------------- */

export function Proof({ lang, count, batches }: { lang: Lang; count: { count: number; graduates?: number | null; startYear: number; asOf: string } | null; batches: number }) {
  const x = copyOf(lang).proof;
  const loc = lang === "ml" ? "ml-IN" : "en-IN";
  const years = new Date().getUTCFullYear() - (count?.startYear ?? 2020);
  const asOf = count ? new Date(`${count.asOf}T00:00:00Z`).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
  const stats = [
    count && { n: count.count, plus: true, label: x.learners },
    count?.graduates && { n: count.graduates, plus: true, label: x.graduates },
    { n: years, plus: false, label: x.years },
    batches > 0 && { n: batches, plus: false, label: x.batches },
  ].filter(Boolean) as { n: number; plus: boolean; label: string }[];
  return (
    <Section tone="sand" labelledBy="proof-title" className="x-proof-sec">
      <div className="x-head x-head-center">
        <Kicker>{x.kicker}</Kicker>
        <h2 id="proof-title" className="x-sr">
          {x.kicker}
        </h2>
      </div>
      <ul className="x-stats">
        {stats.map((s, i) => (
          <li key={s.label} data-reveal style={{ ["--d" as string]: `${i * 110}ms` }}>
            <strong>
              <span data-count={s.n} data-locale={loc}>
                {s.n.toLocaleString(loc)}
              </span>
              {s.plus && <em>+</em>}
            </strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
      {count ? (
        <p className="x-small x-center">
          {lang === "ml" ? "കണക്ക്" : "As of"} {asOf}
        </p>
      ) : (
        <Gap slot="student-count" />
      )}
    </Section>
  );
}

/* ---------------- stories: two-row marquee ---------------- */

const initials = (n: string) =>
  n
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function Stories({ lang, stories, samples }: { lang: Lang; stories: Story[]; samples: SampleTestimonial[] }) {
  const x = copyOf(lang).stories;
  const items = [
    ...stories.filter((s) => s.quote).map((s) => ({ name: s.firstName, place: "", programme: s.programme, quote: s.quote! })),
    ...samples.map((s) => ({ name: s.name, place: s.place, programme: s.programme, quote: lang === "ml" ? s.quote_ml : s.quote_en })),
  ];
  if (!items.length) return <Gap slot="stories" />;
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  const card = (t: (typeof items)[number], k: string) => (
    <figure key={k} className="x-quote">
      <svg viewBox="0 0 32 24" className="x-quote-mark" aria-hidden="true">
        <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0Zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19Z" />
      </svg>
      <blockquote>{t.quote}</blockquote>
      <figcaption>
        <span className="x-avatar" aria-hidden="true">
          {initials(t.name)}
        </span>
        <span>
          <b>{t.name}</b>
          <small>
            {t.programme}
            {t.place ? ` · ${t.place}` : ""}
          </small>
        </span>
      </figcaption>
    </figure>
  );
  return (
    <section id="stories" className="x-sec x-sec-paper x-stories" aria-labelledby="stories-title">
      <div className="x-wrap">
        <div className="x-head x-head-center">
          <Kicker>{x.kicker}</Kicker>
          <Title id="stories-title" a={x.h} hi={x.hi} />
        </div>
      </div>
      {rows.map((r, i) => (
        <div key={i} className={`x-marquee x-marquee-quotes${i ? " is-rev" : ""}`}>
          <div className="x-marquee-track">
            <div className="x-marquee-row">{r.map((t) => card(t, t.name))}</div>
            <div className="x-marquee-row" aria-hidden="true">
              {r.map((t) => card(t, `${t.name}-dup`))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ---------------- fees: message us ---------------- */

export function Fees({ lang, slot }: { lang: Lang; slot?: string }) {
  const x = copyOf(lang).fees;
  return (
    <Section id="fees" tone="white" labelledBy="fees-title">
      <div className="x-fees" data-reveal>
        <div className="x-fees-copy">
          <Kicker>{x.kicker}</Kicker>
          <Title id="fees-title" a={x.h} hi={x.hi} />
          <p className="x-lead">{x.body}</p>
          <Btn href="#contact" variant="primary" size="lg" icon="arrow">
            {x.cta}
          </Btn>
          {slot && <Gap slot={slot} />}
        </div>
        <ul className="x-fees-points">
          {x.points.map((p, i) => (
            <li key={p} data-reveal style={{ ["--d" as string]: `${150 + i * 120}ms` }}>
              <span className="x-check" aria-hidden="true">
                <Icon name="check" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------------- FAQ ---------------- */

export function Faq({ lang, items, kicker, h, hi }: { lang: Lang; items: { q: string; a: string }[]; kicker?: string; h?: string; hi?: string }) {
  const x = copyOf(lang).faq;
  return (
    <Section id="faq" tone="lav" labelledBy="faq-title">
      <div className="x-faq-grid">
        <div className="x-head">
          <Kicker>{kicker ?? x.kicker}</Kicker>
          <Title id="faq-title" a={h ?? x.h} hi={hi ?? x.hi} />
        </div>
        <div className="x-faq">
          {items.map((f, i) => (
            <details key={f.q} className="x-faq-item" data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <i className="x-plus" aria-hidden="true" />
              </summary>
              <div className="x-faq-a">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- contact ---------------- */

export function Contact({ lang }: { lang: Lang }) {
  const x = copyOf(lang).contact;
  const s = siteCopy[lang];
  const L = (p: string) => localePath(lang, p);
  return (
    <section id="contact" className="x-sec x-sec-navy x-contact" aria-labelledby="contact-title">
      <div className="x-aurora is-soft" aria-hidden="true">
        <i className="x-blob x-blob-1" />
        <i className="x-blob x-blob-3" />
      </div>
      <div className="x-wrap x-contact-grid">
        <div>
          <Kicker dark>{x.kicker}</Kicker>
          <Title id="contact-title" a={x.h} hi={x.hi} />
          <p className="x-lead">{x.sub}</p>
          <div className="x-cta-row">
            <Btn href={whatsappHref(s.whatsappText)} variant="sand" size="lg" icon="wa" wa>
              {x.wa}
            </Btn>
          </div>
          <ul className="x-contact-list">
            <li>
              <span className="x-ico is-dark">
                <Icon name="chat" />
              </span>
              <span>
                <small>{x.call}</small>
                <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
              </span>
            </li>
            <li>
              <span className="x-ico is-dark">
                <Icon name="map" />
              </span>
              <span>
                <small>{x.visit}</small>
                <a href={MAP_URL} rel="noopener noreferrer">
                  {ADDRESS[lang]}
                </a>
              </span>
            </li>
            <li>
              <span className="x-ico is-dark">
                <Icon name="clock" />
              </span>
              <span>
                <small>{lang === "ml" ? "ഓഫീസ് സമയം" : "Office hours"}</small>
                {x.hours}
              </span>
            </li>
          </ul>
        </div>
        <div className="x-form-card" data-reveal>
          <span className="x-form-border" aria-hidden="true" />
          <h3 className="x-form-h">{x.form}</h3>
          <LeadForm lang={lang} source="callback" submitLabel={x.formBtn} whatsappText={x.formWa} privacyHref={L("/privacy-policy")} idPrefix="cb" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */

export function ExecFooter({ lang }: { lang: Lang }) {
  const x = copyOf(lang).footer;
  const s = siteCopy[lang];
  const f = s.footer;
  const L = (p: string) => localePath(lang, p);
  const col = (title: string, links: [string, string, ReactNode?][]) => (
    <nav aria-label={title} className="x-foot-col">
      <h2>{title}</h2>
      <ul>
        {links.map(([href, label, gap]) => (
          <li key={href}>
            <a href={L(href)}>{label}</a>
            {gap}
          </li>
        ))}
      </ul>
    </nav>
  );
  return (
    <footer className="x-footer">
      <div className="x-wrap">
        <div className="x-foot-cta" data-reveal>
          <p className="x-foot-cta-h">
            {lang === "ml" ? "തുടങ്ങാൻ തയ്യാറാണോ?" : "Ready when you are."} <span className="x-em">{lang === "ml" ? "ഒരു മെസേജ് മതി." : "One message is enough."}</span>
          </p>
          <Btn href={whatsappHref(s.whatsappText)} variant="sand" size="lg" icon="wa" wa>
            WhatsApp {WHATSAPP_DISPLAY}
          </Btn>
        </div>
        <div className="x-foot-grid">
          <div className="x-foot-brand">
            <Logo label="Live to Smile" sub="Digital Academy" />
            <p>{x.tag}</p>
            <address>
              <a href={MAP_URL} rel="noopener noreferrer">
                {ADDRESS[lang]}
              </a>
              <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} rel="noopener noreferrer">
                WhatsApp
              </a>
            </address>
          </div>
          {col(x.cols.learn, [...PROGRAMME_SLUGS.map((sl): [string, string] => [`/courses/${sl}`, s.programmes[sl]]), ["/eligibility-checker", f.checker]])}
          {col(x.cols.academy, [
            ["/about", f.about],
            ["/our-team", f.team],
            ["/results-reviews", f.results],
            ["/virtual-campus", f.campus],
            ["/blog", f.blog],
            ["/student-portal", f.portal, <Gap key="g08" id="G08" label="LMS or app details and the login method" />],
          ])}
          {col(x.cols.help, [
            ["/free-demo-class", f.demo],
            ["/gulf-nri-admissions", s.nav.gulf],
            ["/approvals-validity", f.approvals],
            ["/privacy-policy", f.privacy, <Gap key="g11" id="G11" label="privacy, terms and refund text" />],
            ["/terms", f.terms],
            ["/refund-policy", f.refund],
          ])}
        </div>
        <div className="x-foot-word" aria-hidden="true" data-reveal>
          <span>LTS</span>
          <Mark className="x-foot-mark" />
        </div>
        <div className="x-foot-bar">
          <p>
            © {new Date().getUTCFullYear()} {x.rights}
          </p>
          <div className="x-foot-tools">
            <span className="x-lite" title={x.liteHint}>
              <LiteToggle on={x.liteOn} off={x.lite} hint={x.liteHint} />
            </span>
            <a href="#main" className="x-top">
              {x.top} <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
