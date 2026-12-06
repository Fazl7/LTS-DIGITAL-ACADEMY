/**
 * One prototype = Home hero + checker steps 1–2 (spec §6), identical content
 * across directions; only tokens, type and the path's line style differ.
 * Server-rendered from URL params so every state works with JS off.
 */
import Link from "next/link";
import { homeCopy, ML_REVIEWED } from "@/content/copy/home";
import { prototypeNotes } from "@/content/prototype-notes";
import { WHATSAPP_NUMBER } from "@/content/seed";
import { directionFonts } from "@/design/fonts";
import { DIRECTIONS, DIRECTION_NAMES, type Direction } from "@/design/tokens";
import { PALETTES, SITE_PALETTE, palettes, paletteCss, type PaletteId } from "@/design/palettes";
import { needsPendingStep, routeView, type Answers, type Lang } from "@/lib/checker/engine";
import { Checker } from "@/components/checker/Checker";
import { SmilePath, type PathStop } from "@/components/smile-path/SmilePath";

export interface PrototypeState {
  lang: Lang;
  theme?: "light" | "dark";
  palette?: PaletteId;
  start?: "8" | "10" | "12" | "degree";
  answers: Answers;
}

/** Chip -> what the checker can safely pre-fill (10/12 are ambiguous: passed or pending). */
const START_TO_LAST: Record<NonNullable<PrototypeState["start"]>, Answers["last"]> = {
  "8": "8",
  "10": undefined,
  "12": undefined,
  degree: "degree",
};

function href(direction: Direction, s: Partial<PrototypeState> & { answers?: Answers }, hash = "") {
  const q = new URLSearchParams();
  if (s.lang && s.lang !== "en") q.set("lang", s.lang);
  if (s.theme) q.set("theme", s.theme);
  if (s.palette && s.palette !== SITE_PALETTE) q.set("palette", s.palette);
  if (s.start) q.set("start", s.start);
  for (const [k, v] of Object.entries(s.answers ?? {})) if (v) q.set(k, v);
  const qs = q.toString();
  return `/prototypes/${direction}${qs ? `?${qs}` : ""}${hash}`;
}

/** Spec §12 header: six items, one primary button. */
function NavLinks({ c }: { c: (typeof homeCopy)[Lang] }) {
  return (
    <ul className="nav-list">
      <li>
        <details className="nav-sub">
          <summary>{c.nav.courses}</summary>
          <ul>
            <li><a href="/courses/nios-10th-secondary">NIOS 10th</a></li>
            <li><a href="/courses/nios-plus-two">NIOS Plus Two</a></li>
            <li><a href="/courses/ignou-programs">IGNOU</a></li>
            <li><a href="/courses/jain-university-online">Jain University Online</a></li>
            <li><a href="/courses/subharti-university-online">Subharti University (SVSU)</a></li>
          </ul>
        </details>
      </li>
      <li><a href="/how-we-teach">{c.nav.howWeTeach}</a></li>
      <li><a href="/fees">{c.nav.fees}</a></li>
      <li><a href="/gulf-nri-admissions">{c.nav.gulf}</a></li>
      <li><a href="/resources">{c.nav.resources}</a></li>
      <li><a className="btn btn-primary btn-sm" href="/free-demo-class">{c.nav.cta}</a></li>
    </ul>
  );
}

export function PrototypePage({ direction, state }: { direction: Direction; state: PrototypeState }) {
  const { lang, theme, start } = state;
  const palette = state.palette ?? SITE_PALETTE;
  const c = homeCopy[lang];
  const fonts = directionFonts[direction];
  const note = prototypeNotes[direction];
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(c.hero.whatsappText)}`;

  const answers: Answers = { ...state.answers };
  if (!answers.last && start && START_TO_LAST[start]) answers.last = START_TO_LAST[start];

  const startChip = c.hero.chips.find((x) => x.value === start);
  // The six spec §4 milestones, labels from the rules file (single source).
  const generic = routeView("nios-secondary", lang).milestones;
  const heroStops: PathStop[] = [
    { id: "start", label: startChip?.label ?? c.hero.pathStart, kind: "start" },
    ...generic.map((m, i): PathStop =>
      i === generic.length - 1
        ? { id: m.id, label: m.label, kind: "goal", hint: c.hero.pathGoal }
        : { id: m.id, label: m.label, kind: "step" },
    ),
  ];

  const keep: Record<string, string> = {};
  if (lang !== "en") keep.lang = lang;
  if (theme) keep.theme = theme;
  if (state.palette && state.palette !== SITE_PALETTE) keep.palette = state.palette;
  if (start) keep.start = start;

  const otherLang: Lang = lang === "en" ? "ml" : "en";
  const otherTheme = theme === "dark" ? "light" : "dark";
  // Step-2 answers are only meaningful for "pending" starts; drop them otherwise.
  const linkAnswers: Answers = needsPendingStep(answers.last) ? answers : { last: answers.last };

  return (
    <div
      data-direction={direction}
      data-palette={palette}
      data-theme={theme}
      lang={lang}
      className={`proto ${fonts.className}`}
      style={{ ["--font-display" as string]: fonts.display, ["--font-text" as string]: fonts.text }}
    >
      <style>{paletteCss(palette)}</style>
      <a href="#main" className="skip-link">
        {c.skip}
      </a>

      {/* Review bar: prototype-only, not part of the design being compared. */}
      <div className="review-bar" lang="en">
        <span>
          Prototype <strong>{DIRECTION_NAMES[direction]}</strong>
        </span>
        <nav aria-label="Compare directions">
          {DIRECTIONS.map((d) => (
            <Link key={d} href={href(d, { ...state, answers: linkAnswers })} aria-current={d === direction ? "page" : undefined}>
              {DIRECTION_NAMES[d]}
            </Link>
          ))}
        </nav>
        <nav aria-label="Compare palettes">
          {PALETTES.map((p) => (
            <Link key={p} href={href(direction, { ...state, palette: p, answers: linkAnswers })} aria-current={p === palette ? "page" : undefined}>
              {palettes[p].name}
            </Link>
          ))}
        </nav>
        <Link href={href(direction, { ...state, theme: otherTheme, answers: linkAnswers })}>
          {otherTheme === "dark" ? "Dark" : "Light"} mode
        </Link>
        <Link href={`/prototypes/colour-lab?direction=${direction}&palette=${palette}`}>Colour Lab</Link>
        <a href="#prototype-note">Notes</a>
      </div>

      <header className="site-header">
        <a href={href(direction, { lang, theme, palette: state.palette })} className="brand">
          <svg viewBox="0 0 32 32" aria-hidden="true" className="brand-mark">
            <path d="M4 24 C 10 8, 20 30, 28 8" className="brand-path" />
            <circle cx="4" cy="24" r="3.4" className="brand-dot" />
          </svg>
          <span>
            Live to Smile <span className="brand-sub">Digital Academy</span>
          </span>
        </a>
        <Link className="lang-switch" href={href(direction, { ...state, lang: otherLang, answers: linkAnswers })} hrefLang={otherLang} lang={otherLang}>
          {c.langSwitch.label}
        </Link>
        <nav aria-label="Main" className="nav-desktop">
          <NavLinks c={c} />
        </nav>
        <details className="nav-mobile">
          <summary>{c.nav.menu}</summary>
          <nav aria-label="Main (mobile)">
            <NavLinks c={c} />
          </nav>
        </details>
      </header>

      {lang === "ml" && !ML_REVIEWED && (
        <p className="draft-banner" role="note">
          {c.draftBanner}
        </p>
      )}

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1 id="hero-title">{c.hero.title}</h1>
            <p className="subline">{c.hero.subline}</p>
            <p className="lede">{c.hero.lede}</p>

            <nav className="chips" aria-labelledby="chips-label">
              <p id="chips-label" className="chips-label">
                {c.hero.chipsLabel}
              </p>
              <ul>
                {c.hero.chips.map((chip) => (
                  <li key={chip.value}>
                    <Link
                      scroll={false}
                      className="chip"
                      aria-current={start === chip.value ? "true" : undefined}
                      href={href(direction, { lang, theme, palette: state.palette, start: chip.value as PrototypeState["start"] })}
                    >
                      {chip.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="actions">
              <a className="btn btn-primary" href="#checker">
                {c.hero.primary}
              </a>
              <a className="btn btn-whatsapp" href={wa} rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
                  <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
                </svg>
                {c.hero.whatsapp}
              </a>
            </div>

            <ul className="trust">
              {c.hero.trust.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="hero-path">
            <SmilePath stops={heroStops} variant={direction} title={c.hero.pathTitle} youAreHere={c.hero.youAreHere} titleId="hero-path-title" />
            <p className="honesty">{c.hero.honesty}</p>
          </div>
        </section>

        <section id="checker" className="checker-section" aria-labelledby="checker-title">
          <h2 id="checker-title">{c.checker.title}</h2>
          <p className="section-intro">{c.checker.intro}</p>
          <Checker
            key={`${lang}-${start ?? ""}`}
            lang={lang}
            variant={direction}
            initial={answers}
            keep={keep}
            action={`/prototypes/${direction}`}
          />
        </section>
      </main>

      <aside id="prototype-note" className="proto-note" lang="en" aria-labelledby="note-title">
        <h2 id="note-title">Prototype note: {DIRECTION_NAMES[direction]}</h2>
        <dl>
          <dt>Gets right</dt>
          <dd>{note.right}</dd>
          <dt>Gets wrong</dt>
          <dd>{note.wrong}</dd>
          <dt>Recommendation</dt>
          <dd>{note.recommendation}</dd>
          <dt>Type</dt>
          <dd>{fonts.credit}. All SIL OFL, self-hosted and subsetted by next/font.</dd>
        </dl>
      </aside>

      <a className="sticky-wa" href={wa} rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
          <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
        </svg>
        {c.hero.whatsapp}
      </a>
    </div>
  );
}
