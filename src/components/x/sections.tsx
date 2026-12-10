/**
 * Server sections for the Grounded & Executive UI (Home + NIOS 10th).
 * Rhythm alternates dark navy, white, sand and lavender surfaces so no two
 * sections in a row look the same. Every block works without JS.
 */
import type { ReactNode } from "react";
import Image from "next/image";
import { QuoteCard } from "./QuoteCard";
import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { BODY_IDS, bodies, LOGO_SIZE } from "@/content/bodies";
import { siteCopy } from "@/content/copy/site";
import { ADDRESS, EMAIL, MAP_URL, PHONE_DISPLAY, PHONE_TEL, SOCIAL, UAE_DISPLAY, UAE_TEL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/content/contact";
import { PROGRAMME_SLUGS } from "@/content/programmes";
import { LEVEL_SLUGS, LEVELS } from "@/content/levels";
import { localePath, type Lang } from "@/i18n/config";
import type { Photo, Story } from "@/lib/trust/types";
import { Gap, whatsappHref } from "@/components/site/ui";
import { LangSwitch } from "@/components/site/LangSwitch";
import { LiteToggle } from "@/components/site/LiteToggle";
import { LeadForm } from "@/components/site/LeadForm";
import { ThemeToggle } from "@/components/v3/ThemeToggle";
import { Icon, type IconName } from "@/components/v3/art";
import { Kicker, Logo, Mark, Title } from "./brand";
import { AutoMarquee } from "./AutoMarquee";
import { CoursesCarousel } from "./CoursesCarousel";
import { SunnyArt } from "./SunnyArt";
import { ConvoArt } from "./ConvoArt";
import type { StudentCount } from "@/lib/trust/types";

const copyOf = (lang: Lang) => EXEC[lang] as ExecCopy;

/** Section colour (convocation.css "section surfaces"): the home page sets one
 * per section so red, black and yellow take turns and blend at each boundary. */
export type Surface = "red" | "black" | "yellow";

export function Section({
  id,
  tone = "white",
  children,
  labelledBy,
  className = "",
  surface,
}: {
  id?: string;
  tone?: "white" | "paper" | "navy" | "sand" | "lav";
  children: ReactNode;
  labelledBy?: string;
  className?: string;
  surface?: Surface;
}) {
  return (
    <section id={id} className={`x-sec x-sec-${tone} ${className}`} aria-labelledby={labelledBy} data-surface={surface}>
      <div className="x-wrap">{children}</div>
    </section>
  );
}

export function Btn({
  href,
  children,
  variant = "primary",
  icon,
  wa = false,
  magnetic = true,
  size = "md",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "ghost" | "sand" | "lav";
  icon?: IconName | "arrow" | "wa";
  wa?: boolean;
  magnetic?: boolean;
  size?: "md" | "lg";
}) {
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
        <a href={home} className="x-home">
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
          <a className="x-btn x-btn-primary x-btn-sm x-ripple x-header-cta" href={L("/free-demo-class")} data-magnetic="">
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
                  <a href={L("/contact")}>{x.nav.contact}</a>
                </li>
                <li style={{ ["--i" as string]: links.length + 1 }}>
                  <a href={L("/free-demo-class")}>{x.cta}</a>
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

export function Hero({
  lang,
  count,
}: {
  lang: Lang;
  count: {
    count: number;
    graduates?: number | null;
    startYear: number;
    asOf: string;
  } | null;
}) {
  const x = copyOf(lang).hero;
  const loc = lang === "ml" ? "ml-IN" : "en-IN";
  return (
    <section className="x-hero" aria-labelledby="hero-title" data-surface="red">
      <div className="x-aurora" aria-hidden="true">
        <i className="x-blob x-blob-1" />
        <i className="x-blob x-blob-2" />
        <i className="x-blob x-blob-3" />
        <i className="x-grid-lines" />
        <SunnyArt />
        <ConvoArt />
      </div>
      <div className="x-wrap x-hero-grid">
        <div className="x-hero-copy">
          <Title as="h1" id="hero-title" a={x.h1a} hi={x.h1b} className="x-hero-title" />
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
      <div className="x-wrap">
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
      {/* the black courses band closes the red hero; red fades into it */}
      <CoursesCarousel lang={lang} />
    </section>
  );
}

/* ---------------- programme logo carousel ---------------- */

export function Unis({ lang, surface }: { lang: Lang; surface?: Surface }) {
  const x = copyOf(lang);
  const row = (hidden: boolean) => (
    <ul className="x-marquee-row" aria-hidden={hidden || undefined}>
      {BODY_IDS.map((id) => {
        const b = bodies[id];
        const [w, h] = LOGO_SIZE[id];
        return (
          <li key={id}>
            <span className="x-uni x-uni-logo">
              {b.logo ? <img src={b.logo} alt={hidden ? "" : b.short} width={Math.round((w * 44) / h)} height={44} loading="lazy" decoding="async" /> : <Mark className="x-uni-mark" />}
              {(!b.logo || id === "sngou") && <span className="x-uni-name">{b.short}</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
  return (
    <section id="unis" className="x-unis" aria-label={x.unis} data-surface={surface}>
      <p className="x-unis-label">{x.unis}</p>
      <div className="x-marquee" tabIndex={0} role="region" aria-label={x.unis}>
        <div className="x-marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}

/* ---------------- who it's for: bento with spotlight ---------------- */

export function Who({ lang, surface }: { lang: Lang; surface?: Surface }) {
  const x = copyOf(lang).who;
  return (
    <Section id="who" tone="white" labelledBy="who-title" surface={surface}>
      <div className="x-head">
        <Kicker>{x.kicker}</Kicker>
        <Title id="who-title" a={x.h} hi={x.hi} />
      </div>
      <ul className="x-bento" data-spotlight>
        {x.cards.map((c, i) => (
          <li key={c.t} className={`x-spot x-bento-${i + 1}`} data-reveal data-tilt="5" style={{ ["--d" as string]: `${i * 90}ms` }}>
            <span className="x-spot-glow" aria-hidden="true" />
            <span className="x-bento-n" aria-hidden="true" data-n={`0${i + 1}`} />
            <span className="x-ico">
              <Icon name={c.icon as IconName} />
            </span>
            <p className="x-tag">{c.tag}</p>
            <h3>{c.t}</h3>
            <span className="x-spot-rule" aria-hidden="true" />
            <p>{c.b}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------- journey: sticky scroll story ---------------- */

export function Journey({ lang, steps, kicker, h, hi, id = "how", surface }: { lang: Lang; steps: { icon: string; t: string; b: string }[]; kicker: string; h: string; hi: string; id?: string; surface?: Surface }) {
  return (
    <section id={id} className="x-sec x-sec-navy x-journey-sec" aria-labelledby={`${id}-title`} data-surface={surface}>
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

export function Proof({
  lang,
  count,
  batches,
  surface,
}: {
  lang: Lang;
  surface?: Surface;
  count: {
    count: number;
    graduates?: number | null;
    startYear: number;
    asOf: string;
  } | null;
  batches: number;
}) {
  const x = copyOf(lang).proof;
  const loc = lang === "ml" ? "ml-IN" : "en-IN";
  const years = new Date().getUTCFullYear() - (count?.startYear ?? 2020);
  const asOf = count
    ? new Date(`${count.asOf}T00:00:00Z`).toLocaleDateString(loc, {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";
  const stats = [
    count && { n: count.count, plus: true, label: x.learners },
    count?.graduates && { n: count.graduates, plus: true, label: x.graduates },
    { n: years, plus: false, label: x.years },
    batches > 0 && { n: batches, plus: false, label: x.batches },
  ].filter(Boolean) as { n: number; plus: boolean; label: string }[];
  return (
    <Section tone="sand" labelledBy="proof-title" className="x-proof-sec" surface={surface}>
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

/* ---------------- stories ---------------- */

export function Stories({ lang, stories, surface }: { lang: Lang; stories: Story[]; surface?: Surface }) {
  const x = copyOf(lang).stories;
  const featuredNames = ["Ummu", "Aysha", "Saleem", "Mohasin"];
  const items = featuredNames.map((name) => stories.find((story) => story.firstName === name && story.quote)).filter((story): story is Story => Boolean(story));
  if (!items.length) return <Gap slot="stories" />;
  const all = lang === "ml" ? "എല്ലാ അനുഭവങ്ങളും" : "See all stories";
  return (
    <section id="stories" className="x-sec x-sec-paper x-stories" aria-labelledby="stories-title" data-surface={surface}>
      <div className="x-wrap">
        <div className="x-head x-head-center">
          <Kicker>{x.kicker}</Kicker>
          <Title id="stories-title" a={x.h} hi={x.hi} />
        </div>
        {/* Grid on tablets and desktops; a swipeable row on phones. */}
        <div className="x-quotes-scroll" role="region" aria-labelledby="stories-title">
          <ul className="x-quotes">
            {items.map((s) => (
              <li key={s.id}>
                <QuoteCard s={s} lang={lang} />
              </li>
            ))}
          </ul>
        </div>
        <p className="x-quotes-all">
          <a href={localePath(lang, "/results-reviews#stories")}>{all} →</a>
        </p>
      </div>
    </section>
  );
}

/* ---------------- convocations: photo wall ---------------- */

/** Newest first: year folders, then file name (which carries the date). */
export const newestFirst = (photos: Photo[]) => [...photos].sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.id.localeCompare(a.id));

export function Convocations({
  lang,
  photos,
  count,
  limit = 6,
  surface,
}: {
  lang: Lang;
  photos: Photo[];
  count: StudentCount | null;
  limit?: number;
  surface?: Surface;
}) {
  const list = newestFirst(photos).slice(0, limit);
  if (!list.length) return <Gap slot="convocation-any" />;
  const copy =
    lang === "ml"
      ? {
          eyebrow: "ഞങ്ങളുടെ ബിരുദധാരികൾ",
          title: "യഥാർത്ഥ ആളുകൾ.",
          highlight: "യഥാർത്ഥ കോൺവൊക്കേഷനുകൾ.",
          label: "ബിരുദദാന ചടങ്ങുകളുടെ ചിത്രങ്ങൾ",
          trust: count?.graduates
            ? `${count.count.toLocaleString("ml-IN")}+ പഠിതാക്കൾ · ${count.graduates.toLocaleString("ml-IN")}+ ബിരുദധാരികൾ`
            : null,
        }
      : {
          eyebrow: "Our graduates",
          title: "Real people.",
          highlight: "Real convocations.",
          label: "Photos from learner convocations",
          trust: count?.graduates
            ? `${count.count.toLocaleString("en-IN")}+ learners · ${count.graduates.toLocaleString("en-IN")}+ graduates`
            : null,
        };
  const photoCard = (photo: Photo) => (
    <figure className="x-convo-card" key={photo.id}>
      <Image
        src={photo.fallback.url}
        width={photo.fallback.width}
        height={photo.fallback.height}
        alt={photo.alt[lang]}
        sizes="(min-width: 64rem) 260px, 66vw"
        loading="lazy"
      />
      <figcaption>{photo.caption[lang]}</figcaption>
    </figure>
  );
  const split = Math.ceil(list.length / 2);
  return (
    <Section id="convocations" tone="navy" labelledBy="convo-title" className="x-convocations" surface={surface}>
      <div className="x-head x-head-center">
        <Kicker>{copy.eyebrow}</Kicker>
        <Title id="convo-title" a={copy.title} hi={copy.highlight} />
      </div>
      <AutoMarquee
        className="x-auto-marquee--photos"
        label={copy.label}
        rows={[
          { id: "mobile", content: list.map(photoCard), className: "x-auto-marquee-row--mobile" },
          { id: "desktop-one", content: list.slice(0, split).map(photoCard), className: "x-auto-marquee-row--desktop" },
          { id: "desktop-two", content: list.slice(split).map(photoCard), className: "x-auto-marquee-row--desktop", reverse: true },
        ]}
      />
      {copy.trust && <p className="x-convo-trust">{copy.trust}</p>}
    </Section>
  );
}

/* ---------------- fees: message us ---------------- */

export function Fees({ lang, programme, surface }: { lang: Lang; programme?: string; surface?: Surface }) {
  const x = copyOf(lang).fees;
  const waText = programme
    ? lang === "ml"
      ? `നമസ്കാരം, ${programme}-ന്റെ ഫീസ് അറിയണം.`
      : `Hello, I'd like to know the fee for ${programme}.`
    : lang === "ml"
      ? "നമസ്കാരം, കോഴ്സ് ഫീസ് അറിയണം."
      : "Hello, I'd like to know the course fees.";
  return (
    <Section id="fees" tone="white" labelledBy="fees-title" surface={surface}>
      <div className="x-fees" data-reveal>
        <div className="x-fees-copy">
          <Kicker>{x.kicker}</Kicker>
          <Title id="fees-title" a={x.h} hi={x.hi} />
          <p className="x-lead">{x.body}</p>
          <div className="x-cta-row">
            <Btn href={whatsappHref(waText)} variant="primary" size="lg" icon="wa" wa>
              {x.cta}
            </Btn>
            <Btn href={`tel:${PHONE_TEL}`} variant="ghost" size="lg" icon="phone">
              {lang === "ml" ? `വിളിക്കാം: ${PHONE_DISPLAY}` : `Call ${PHONE_DISPLAY}`}
            </Btn>
          </div>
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

export function Faq({ lang, items, kicker, h, hi, surface }: { lang: Lang; items: { q: string; a: string }[]; kicker?: string; h?: string; hi?: string; surface?: Surface }) {
  const x = copyOf(lang).faq;
  return (
    <Section id="faq" tone="lav" labelledBy="faq-title" surface={surface}>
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

export function Contact({ lang, surface }: { lang: Lang; surface?: Surface }) {
  const x = copyOf(lang).contact;
  const s = siteCopy[lang];
  const L = (p: string) => localePath(lang, p);
  return (
    <section id="contact" className="x-sec x-sec-navy x-contact" aria-labelledby="contact-title" data-surface={surface}>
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
                <Icon name="globe" />
              </span>
              <span>
                <small>{lang === "ml" ? "UAE ഹെൽപ്‌ഡെസ്ക് (കോൾ, WhatsApp)" : "UAE helpdesk (call, WhatsApp)"}</small>
                <a href={`tel:${UAE_TEL}`}>{UAE_DISPLAY}</a>
              </span>
            </li>
            <li>
              <span className="x-ico is-dark">
                <Icon name="doc" />
              </span>
              <span>
                <small>{lang === "ml" ? "ഇമെയിൽ" : "Email"}</small>
                {/* <wbr> lets a narrow phone break the address before the @, never mid-word */}
                <a href={`mailto:${EMAIL}`}>
                  {EMAIL.split("@")[0]}
                  <wbr />@{EMAIL.split("@")[1]}
                </a>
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
    <footer className="x-footer" data-surface="yellow">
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
              <a href={`tel:${UAE_TEL}`}>
                {lang === "ml" ? "UAE ഹെൽപ്‌ഡെസ്ക്" : "UAE helpdesk"}: {UAE_DISPLAY}
              </a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </address>
            <ul className="x-social" aria-label={lang === "ml" ? "സോഷ്യൽ മീഡിയ" : "Social media"}>
              {SOCIAL.map((so) => (
                <li key={so.id}>
                  <a href={so.href} rel="noopener noreferrer">
                    {so.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {col(x.cols.learn, LEVEL_SLUGS.map((sl): [string, string] => [`/courses/${sl}`, LEVELS[sl].name[lang]]))}
          {col(x.cols.unis, PROGRAMME_SLUGS.map((sl): [string, string] => [`/courses/${sl}`, s.programmes[sl]]))}
          {col(x.cols.academy, [
            ["/about", f.about],
            ["/our-team", f.team],
            ["/results-reviews", f.results],
            ["/virtual-campus", f.campus],
            ["/blog", f.blog],
            ["/student-portal", f.portal],
          ])}
          {col(x.cols.help, [
            ["/free-demo-class", f.demo],
            ["/contact", lang === "ml" ? "ബന്ധപ്പെടാം" : "Contact us"],
            ["/fees", s.nav.fees],
            ["/resources", s.nav.resources],
            ["/gulf-nri-admissions", s.nav.gulf],
            ["/partners", lang === "ml" ? "ബോർഡുകളും യൂണിവേഴ്സിറ്റികളും" : "Boards and universities"],
            ["/approvals-validity", f.approvals],
            ["/privacy-policy", f.privacy],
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
