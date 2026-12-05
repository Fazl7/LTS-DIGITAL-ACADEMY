/**
 * Colour Lab, rebuilt for the UI overhaul (spec "UI overhaul": "rebuild the
 * Colour Lab with these, verify AA contrast, lock one"). Prototype only:
 * removed before launch.
 *
 * The real Home hero, a learner card, the course finder's first step, a fee
 * card, counters and a footer strip, with one-tap palette, theme and
 * language switches (plain links, so it works with JS off). Prints every
 * token and the measured contrast of every pair the site uses.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { homeCopy } from "@/content/copy/home";
import { HOME_V3, LEARNERS } from "@/content/copy/v3";
import { WHATSAPP_NUMBER } from "@/content/contact";
import { v3Fonts } from "@/design/fonts";
import { V3_PAIRS, V3_PALETTES, V3_SITE_PALETTE, contrast, v3Css, v3Palettes, type V3PaletteId, type V3Tokens } from "@/design/v3/palettes";
import type { Lang } from "@/lib/checker/engine";
import { HeroScene, IconChip, LearnerArt } from "@/components/v3/art";
import { Counter } from "@/components/v3/blocks";
import { CourseFinder } from "@/components/v3/CourseFinder";
import { CopyTokens } from "./CopyTokens";

export const metadata: Metadata = { title: "Colour Lab" };

type Sp = Promise<Record<string, string | string[] | undefined>>;

const tokensCss = (t: V3Tokens) =>
  Object.entries(t)
    .map(([k, v]) => `  --${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${k === "shadow" ? v : v};`)
    .join("\n");

export default async function ColourLab({ searchParams }: { searchParams: Sp }) {
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const palette: V3PaletteId = (V3_PALETTES as readonly string[]).includes(one("palette") ?? "") ? (one("palette") as V3PaletteId) : V3_SITE_PALETTE;
  const theme = one("theme") === "dark" ? "dark" : "light";
  const lang: Lang = one("lang") === "ml" ? "ml" : "en";
  const c = homeCopy[lang];
  const v = HOME_V3[lang];
  const p = v3Palettes[palette];

  const link = (o: Partial<{ palette: string; theme: string; lang: string }>) => {
    const q = new URLSearchParams({ palette, theme, lang, ...o });
    if (q.get("lang") === "en") q.delete("lang");
    if (q.get("theme") === "light") q.delete("theme");
    return `/prototypes/colour-lab?${q}`;
  };
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(c.hero.whatsappText)}`;

  return (
    <div className="lab">
      <style>{V3_PALETTES.map((id) => v3Css(id, `.lab [data-ui="v3"][data-v3-palette="${id}"]`)).join("\n")}</style>

      <header className="lab-bar" lang="en">
        <h1 className="lab-title">Colour Lab · UI overhaul</h1>
        <nav aria-label="Palette" className="lab-group">
          {V3_PALETTES.map((id) => (
            <Link key={id} href={link({ palette: id })} className="lab-chip" aria-current={id === palette ? "true" : undefined}>
              <span className="lab-dot" style={{ background: v3Palettes[id].seed.primary }} aria-hidden="true" />
              <span className="lab-dot" style={{ background: v3Palettes[id].seed.accent }} aria-hidden="true" />
              <span className="lab-dot" style={{ background: v3Palettes[id].seed.highlight }} aria-hidden="true" />
              <span className="lab-dot" style={{ background: v3Palettes[id].seed.fresh }} aria-hidden="true" />
              {v3Palettes[id].seed.name}
              {id === V3_SITE_PALETTE ? " (locked)" : ""}
            </Link>
          ))}
        </nav>
        <nav aria-label="Mode and language" className="lab-group">
          <Link className="lab-chip" href={link({ theme: theme === "dark" ? "light" : "dark" })}>
            {theme === "dark" ? "Light" : "Dark"} mode
          </Link>
          <Link className="lab-chip" href={link({ lang: lang === "ml" ? "en" : "ml" })}>
            {lang === "ml" ? "English" : "മലയാളം"}
          </Link>
          <a className="lab-chip" href={`/?palette=${palette}`}>
            See Home in {p.seed.name}
          </a>
          <a className="lab-chip" href={`/courses/nios-10th-secondary?palette=${palette}`}>
            See NIOS 10th in {p.seed.name}
          </a>
        </nav>
        <p className="lab-feel">
          {p.seed.name}: {p.seed.feel}
        </p>
      </header>

      {/* ------------------------- live preview ------------------------- */}
      <div
        className={`proto v3 ${v3Fonts.className}`}
        data-ui="v3"
        data-v3-palette={palette}
        data-theme={theme === "dark" ? "dark" : undefined}
        lang={lang}
        style={{ ["--font-display" as string]: v3Fonts.display, ["--font-text" as string]: v3Fonts.text, background: "var(--bg)", color: "var(--ink)", paddingBottom: 0 }}
      >
        <section className="v3-hero" aria-labelledby="lab-hero">
          <div className="v3-wrap v3-hero-grid">
            <div className="v3-hero-copy">
              <p className="v3-eyebrow">
                <span className="v3-eyebrow-dot" aria-hidden="true" />
                {c.hero.eyebrow}
              </p>
              <h2 id="lab-hero" className="v3-lab-h1">
                {c.hero.title}
              </h2>
              <p className="v3-subline">{c.hero.subline}</p>
              <ul className="v3-hero-chips" style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {c.hero.chips.map((chip, i) => (
                  <li key={chip.value}>
                    <span className="v3-pill" aria-pressed={i === 1 ? "true" : "false"}>
                      {chip.label}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="v3-cta-row">
                <a className="v3-btn v3-btn-primary v3-btn-lg" href="#lab-finder">
                  {c.hero.primary}
                </a>
                <a className="v3-btn v3-btn-wa v3-btn-lg" href={wa} rel="noopener noreferrer">
                  {c.hero.whatsapp}
                </a>
              </div>
            </div>
            <div className="v3-hero-art">
              <HeroScene labels={v.stops} />
            </div>
          </div>
        </section>

        <section className="v3-band v3-band-highlight v3-wave" aria-label={v.learnersH}>
          <div className="v3-wrap">
            <ul className="v3-grid v3-grid-4 v3-learners">
              {LEARNERS.map((l) => (
                <li key={l.kind} className="v3-card">
                  <LearnerArt kind={l.kind} />
                  <h3>{l.title[lang]}</h3>
                  <p>{l.body[lang]}</p>
                  <a className="v3-arrow-link" href="#lab-finder">
                    {l.cta[lang]} →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="lab-finder" className="v3-band v3-band-surface" aria-label={v.finderH}>
          <div className="v3-wrap v3-split">
            <div className="v3-card v3-fee-card" style={{ marginTop: 0 }}>
              <IconChip name="money" tone="highlight" />
              <p className="v3-kicker">{lang === "ml" ? "ഫീസ്" : "Fees"}</p>
              <h3>NIOS Plus Two</h3>
              <p className="v3-fee-total">{lang === "ml" ? "മെന്ററോട് ചോദിക്കാം" : "Ask a mentor"}</p>
              <p className="v3-small">{lang === "ml" ? "ഫീസ് ഫയൽ ചേർക്കുമ്പോൾ തീയതിയോടെ ഇവിടെ കാണാം." : "Shows here, with its date, once the fee file is added."}</p>
              <p style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                <span className="v3-count-pill" style={{ marginTop: 0 }}>
                  ★ {lang === "ml" ? "ഹൈലൈറ്റ്" : "Highlight fill"}
                </span>
                <span className="status status-success" style={{ color: "var(--success)" }}>
                  ✓ {lang === "ml" ? "ശരി" : "Saved"}
                </span>
                <span className="status status-warning" style={{ color: "var(--warning)" }}>
                  ! {lang === "ml" ? "ശ്രദ്ധിക്കുക" : "Check this"}
                </span>
                <span className="status status-error" style={{ color: "var(--error)" }}>
                  ✕ {lang === "ml" ? "പിശക്" : "Error"}
                </span>
              </p>
            </div>
            <CourseFinder lang={lang} action="/eligibility-checker" whatsappNumber={WHATSAPP_NUMBER} />
          </div>
        </section>

        <section className="v3-band v3-band-primary" aria-label={v.proofH}>
          <div className="v3-wrap v3-stats" style={{ marginTop: 0 }}>
            <Counter value={new Date().getUTCFullYear() - 2020} label={v.years} sub={v.yearsSub} lang={lang} tone="fresh" suffix="+" />
            <div className="v3-stat v3-tone-accent">
              <p className="v3-stat-n">—</p>
              <p className="v3-stat-l">{lang === "ml" ? "പഠിതാക്കളുടെ എണ്ണം" : "Student count"}</p>
              <p className="v3-stat-sub">{lang === "ml" ? "content/student-count.json ചേർക്കുമ്പോൾ" : "once content/student-count.json is filled in"}</p>
            </div>
          </div>
        </section>

        <footer className="site-footer" style={{ padding: "2rem var(--gap)" }}>
          <nav aria-label="Footer">
            <ul>
              <li>
                <a href="/our-team">{lang === "ml" ? "ഞങ്ങളുടെ ടീം" : "Our Team"}</a>
              </li>
              <li>
                <a href="/virtual-campus">{lang === "ml" ? "വെർച്വൽ ക്യാമ്പസ്" : "Virtual Campus"}</a>
              </li>
              <li>
                <a href="/approvals-validity">{lang === "ml" ? "അംഗീകാരങ്ങൾ" : "Approvals"}</a>
              </li>
              <li>
                <a href="/privacy-policy">{lang === "ml" ? "സ്വകാര്യതാ നയം" : "Privacy"}</a>
              </li>
            </ul>
          </nav>
          <p>Live to Smile Digital Academy · Udma, Kasaragod</p>
        </footer>
      </div>

      {/* ------------------------- measurements ------------------------- */}
      <section className="lab-data" lang="en" aria-labelledby="lab-data-h">
        <h2 id="lab-data-h">{p.seed.name}: tokens and measured contrast</h2>
        <p>
          WCAG AA: 4.5:1 for text, 3:1 for edges and focus rings. Accent, highlight and fresh are fills with dark ink on them; as text, only their <code>-text</code> versions are used.
          Brief hexes: primary {p.seed.primary}, accent {p.seed.accent}, highlight {p.seed.highlight}, fresh {p.seed.fresh}, background {p.seed.bg}, ink {p.seed.ink}.
        </p>
        <CopyTokens css={`/* ${p.seed.name} */\n:root {\n${tokensCss(p.light)}\n}\n[data-theme="dark"] {\n${tokensCss(p.dark)}\n}\n`} />
        <div className="lab-tables">
          {(["light", "dark"] as const).map((mode) => (
            <ModeTables key={mode} mode={mode} t={p[mode]} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ModeTables({ mode, t }: { mode: "light" | "dark"; t: V3Tokens }) {
  const below = V3_PAIRS.filter((pr) => contrast(t[pr.fg], t[pr.bg]) < pr.min).length;
  return (
    <div>
      <h3>
        {mode === "light" ? "Light" : "Dark"} · {below === 0 ? `✓ all ${V3_PAIRS.length} pairs pass AA` : `✕ ${below} pair(s) below AA`}
      </h3>
      <table className="lab-table">
        <caption className="sr-only">{mode} tokens</caption>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Hex</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(t)
            .filter(([k]) => k !== "shadow")
            .map(([k, val]) => (
              <tr key={k}>
                <th scope="row">
                  <span className="swatch" style={{ background: val }} aria-hidden="true" />
                  {k}
                </th>
                <td>
                  <code>{val}</code>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <table className="lab-table">
        <caption className="sr-only">{mode} contrast</caption>
        <thead>
          <tr>
            <th scope="col">Pair</th>
            <th scope="col">Sample</th>
            <th scope="col">Ratio</th>
            <th scope="col">Needs</th>
          </tr>
        </thead>
        <tbody>
          {V3_PAIRS.map((pr) => {
            const r = contrast(t[pr.fg], t[pr.bg]);
            const ok = r >= pr.min;
            return (
              <tr key={`${pr.fg}-${pr.bg}-${pr.min}`} data-ok={ok}>
                <th scope="row">
                  {pr.what}
                  <br />
                  <small>
                    {pr.fg} on {pr.bg}
                  </small>
                </th>
                <td>
                  <span className="sample" style={{ color: t[pr.fg], background: t[pr.bg], borderColor: t[pr.fg] }}>
                    Aa അ
                  </span>
                </td>
                <td>{r.toFixed(2)}:1</td>
                <td>
                  {ok ? "✓" : "✕ FAIL"} {pr.min}:1
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
