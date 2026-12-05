/**
 * Programme page in the UI overhaul (shown for NIOS 10th until the feel is
 * approved; then every programme). Same content, routes and rules as the
 * current page: every rule and fee shows its checked-on date and source,
 * approval wording stays on /approvals-validity (rule 4).
 */
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { NIOS_V3 } from "@/content/copy/v3";
import { siteCopy } from "@/content/copy/site";
import { END_TO_END, programmes, type ProgrammeSlug } from "@/content/programmes";
import { rules } from "@/lib/checker/engine";
import { checkedOnLabel } from "@/lib/content/publish";
import { getBatches, getFees, getPhotos, getStories, getStudentCount, getTeam } from "@/lib/trust";
import { breadcrumbJsonLd, courseJsonLd } from "@/lib/seo";
import { Draft, Gap, JsonLd, Sources, whatsappHref } from "@/components/site/ui";
import { Icon, IconChip, LearnerArt, type IconName, type LearnerKind } from "./art";
import { Band, Gallery, Head, LearningPath, MentorCards, Slots, StoryWall, fmtDate } from "./blocks";
import { FeeSlider } from "./FeeSlider";
import { FlipCard } from "./FlipCard";
import { TimeSwitch } from "./TimeSwitch";

const WHO_ART: LearnerKind[] = ["returning", "homemaker", "gulf", "working"];
const RULE_ICON: IconName[] = ["users", "book", "clock", "doc"];
const TONES = ["primary", "accent", "fresh", "highlight"] as const;
const DAYS = { en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ml: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"] };

export function ProgrammeV3({ lang, slug, checkerHref }: { lang: Lang; slug: ProgrammeSlug; checkerHref: string }) {
  const p = programmes[slug];
  const c = NIOS_V3[lang];
  const s = siteCopy[lang];
  const L = (path: string) => localePath(lang, path);
  const fees = getFees(slug);
  const batches = getBatches(slug);
  const stories = getStories().filter((x) => x.programme === slug).slice(0, 4);
  const team = getTeam().filter((m) => !m.leadership).slice(0, 3);
  const photos = getPhotos("live-class").concat(getPhotos("convocation")).slice(0, 5);
  const count = getStudentCount();
  const crumbs = [
    { label: s.nav.courses, path: "/courses" },
    { label: p.name[lang], path: `/courses/${slug}` },
  ];
  const examSteps = END_TO_END.filter((x) => ["exam-forms", "hall-ticket", "result"].includes(x.id));
  const askWa = whatsappHref(lang === "ml" ? `നമസ്കാരം, ${p.name.ml}-നെക്കുറിച്ച് അറിയണം.` : `Hello, I'd like to know about ${p.name.en}.`);
  const steps = [
    ["who", c.steps.who],
    ["eligibility", c.steps.eligibility],
    ["exams", c.steps.exams],
    ["fees", c.steps.fees],
    ["timings", c.steps.timings],
    ["start", c.steps.start],
  ] as const;

  return (
    <div className="v3-page">
      <JsonLd
        data={[
          breadcrumbJsonLd(lang, crumbs, s.breadcrumbHome),
          courseJsonLd(lang, { slug, name: p.name[lang], description: p.summary[lang], provider: p.provider.en }),
        ]}
      />

      {/* Hero */}
      <section className="v3-hero v3-hero-programme" aria-labelledby="programme-title">
        <div className="v3-wrap v3-hero-grid">
          <div className="v3-hero-copy">
            <nav aria-label="Breadcrumb" className="v3-crumbs">
              <ol>
                <li>
                  <a href={L("/")}>{s.breadcrumbHome}</a>
                </li>
                <li>
                  <a href={L("/courses")}>{s.nav.courses}</a>
                </li>
                <li>
                  <span aria-current="page">{p.name[lang]}</span>
                </li>
              </ol>
            </nav>
            <p className="v3-eyebrow">
              <span className="v3-eyebrow-dot" aria-hidden="true" />
              {p.provider[lang]}
            </p>
            <h1 id="programme-title">{p.name[lang]}</h1>
            <p className="v3-subline">{p.summary[lang]}</p>
            <ul className="v3-quick">
              {c.quick.map((q, i) => (
                <li key={q} className={`v3-tone-${TONES[i]}`}>
                  <Icon name={(["live", "replay", "users"] as const)[i]} />
                  {q}
                </li>
              ))}
            </ul>
            <div className="v3-cta-row">
              <a className="v3-btn v3-btn-primary v3-btn-lg v3-ripple" href={checkerHref}>
                {lang === "ml" ? "ഈ വഴി എനിക്ക് യോജിക്കുമോ എന്ന് നോക്കാം" : "Check if this route fits me"}
              </a>
              <a className="v3-btn v3-btn-wa v3-btn-lg v3-ripple" href={askWa} rel="noopener noreferrer">
                {lang === "ml" ? "WhatsApp-ൽ ചോദിക്കാം" : "Ask on WhatsApp"}
              </a>
            </div>
            {count ? (
              <p className="v3-count-pill">
                <strong>
                  <span data-count={count.count}>{count.count.toLocaleString(lang === "ml" ? "ml-IN" : "en-IN")}</span>
                </strong>{" "}
                {lang === "ml" ? `പഠിതാക്കൾ, ${count.startYear} മുതൽ` : `learners since ${count.startYear}`} · {lang === "ml" ? "കണക്ക്" : "as of"} {fmtDate(count.asOf, lang)}
              </p>
            ) : (
              <Gap slot="student-count" />
            )}
          </div>
          <div className="v3-hero-art v3-hero-learner">
            <LearnerArt kind="returning" className="v3-learner-xl" />
            <span className="v3-float-badge v3-tone-accent" aria-hidden="true">
              10
            </span>
            <span className="v3-float-badge v3-float-badge-2 v3-tone-fresh" aria-hidden="true">
              ✓
            </span>
          </div>
        </div>
      </section>

      {/* Sticky progress stepper (anchor links: works with JS off) */}
      <nav className="v3-stepper" aria-label={c.stepsLabel} data-stepper>
        <ol className="v3-wrap">
          {steps.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span className="v3-stepper-n" aria-hidden="true">
                  {i + 1}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Who it is for: illustrated cards */}
      <Band id="who" tone="highlight" labelledBy="who-title" wave>
        <Head id="who-title" title={c.whoH} center />
        <ul className="v3-grid v3-grid-3 v3-learners">
          {p.whoFor.map((w, i) => (
            <li key={w.en} className="v3-card v3-tilt" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <LearnerArt kind={WHO_ART[i % WHO_ART.length]} />
              <p className="v3-lead">{w[lang]}</p>
            </li>
          ))}
        </ul>
      </Band>

      {/* Eligibility: flip cards, each rule dated and sourced */}
      <Band id="eligibility" tone="plain" labelledBy="elig-title">
        <Head id="elig-title" title={c.eligH} intro={c.eligIntro} icon="shield" tone="primary" />
        <ul className="v3-grid v3-grid-3">
          {p.eligibility.map((e, i) => {
            const f = rules.facts[e.fact];
            const text = lang === "ml" ? (f.textMl ?? f.text) : f.text;
            return (
              <li key={e.fact} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <FlipCard
                  tone={TONES[i % 4]}
                  flipLabel={c.flip}
                  backLabel={c.flipBack}
                  front={
                    <>
                      <IconChip name={RULE_ICON[i % RULE_ICON.length]} tone={TONES[i % 4]} />
                      <h3>{e.label[lang]}</h3>
                    </>
                  }
                  back={
                    <>
                      <p lang={lang === "ml" && !f.textMl ? "en" : undefined}>{text}</p>
                      <p className="v3-small">
                        {checkedOnLabel({ lastChecked: rules.lastChecked }, lang)} · <Sources urls={f.sources} lang={lang} />
                      </p>
                      {f.conflict && (
                        <Draft lang={lang} note={lang === "ml" ? "ഉറവിടങ്ങളിൽ വ്യത്യാസമുണ്ട്" : "Sources differ"}>
                          <p>{f.conflict}</p>
                        </Draft>
                      )}
                    </>
                  }
                />
              </li>
            );
          })}
          <li data-reveal>
            <div className="v3-card v3-ask v3-tone-accent">
              <IconChip name="chat" tone="accent" />
              <h3>{c.askH}</h3>
              <p>{c.askBody}</p>
              <a className="v3-btn v3-btn-soft v3-ripple" href={askWa} rel="noopener noreferrer">
                {c.askBtn}
              </a>
              <Gap id="G17" label="course duration and subject combinations" />
            </div>
          </li>
        </ul>
        {rules.status === "draft" && <Gap id="G16" label="checker rules need a mentor's sign-off" />}
      </Band>

      {/* Exams: the path draws as you scroll */}
      <Band id="exams" tone="fresh" labelledBy="exams-title">
        <Head id="exams-title" title={c.examsH} intro={c.examsIntro} icon="exam" tone="fresh" center />
        <LearningPath steps={examSteps.map((x) => ({ id: x.id, title: x.title[lang], body: x.body[lang] }))} icons={["form", "ticket", "result"]} />
        <Gallery photos={photos} lang={lang} limit={3} />
        {photos.length === 0 && <Slots slots={[{ slot: "live-class-photos", shape: "wide" }]} />}
      </Band>

      {/* Fees */}
      <Band id="fees" tone="surface" labelledBy="fees-title">
        <div className="v3-two">
          <div>
            <Head id="fees-title" title={c.feesH} icon="money" tone="highlight" />
            {fees.length ? (
              fees.map((f) => (
                <div key={f.label.en} className="v3-card v3-fee-card" data-reveal>
                  <p className="v3-kicker">{f.label[lang]}</p>
                  <p className="v3-fee-total">₹{f.total.toLocaleString("en-IN")}</p>
                  <p className="v3-small">
                    {checkedOnLabel({ lastChecked: f.lastChecked }, lang)} · {f.source}
                  </p>
                  {f.includes.length > 0 && (
                    <ul className="v3-ticks">
                      {f.includes.map((x) => (
                        <li key={x.en}>{x[lang]}</li>
                      ))}
                    </ul>
                  )}
                  <FeeSlider id={`fee-${slug}`} lang={lang} fee={{ total: f.total, instalments: f.instalments.map((it) => ({ label: it.label[lang], amount: it.amount, due: it.due?.[lang] ?? null })) }} />
                </div>
              ))
            ) : (
              <div className="v3-card v3-ask v3-tone-highlight" data-reveal>
                <p className="v3-lead">{c.feeAsk}</p>
                <a className="v3-btn v3-btn-wa v3-ripple" href={askWa} rel="noopener noreferrer">
                  {lang === "ml" ? "ഫീസ് ചോദിക്കാം" : "Ask for the fee"}
                </a>
                <Gap slot={`fee-${slug}`} />
              </div>
            )}
            <p>
              <a className="v3-arrow-link" href={`${L("/fees")}?programme=${slug}#calculator`}>
                {c.feeCalc} →
              </a>
            </p>
          </div>

          {/* Timings: India / Gulf switch; week preview from the real batch days */}
          <div id="timings" className="v3-card v3-time-card" data-reveal>
            <h2 className="v3-h3">{c.timeH}</h2>
            <p className="v3-muted">{c.timeIntro}</p>
            <TimeSwitch lang={lang} hours={[]} batches={batches.map((b) => ({ label: b.label[lang], start: b.start, end: b.end, days: b.days }))} />
            {batches.length > 0 ? (
              <>
                <h3 className="v3-h4">{c.weekH}</h3>
                <ol className="v3-week">
                  {DAYS[lang].map((d, i) => {
                    const on = batches.filter((b) => b.days.includes(i));
                    return (
                      <li key={d} className={on.length ? "is-on" : ""}>
                        <span className="v3-week-day">{d}</span>
                        {on.map((b) => (
                          <span key={b.id} className="v3-week-slot">
                            {b.start}
                          </span>
                        ))}
                      </li>
                    );
                  })}
                </ol>
              </>
            ) : (
              <p className="v3-muted">
                <a href={askWa} rel="noopener noreferrer">
                  {s.askMentor}
                </a>{" "}
                <Gap slot="batches-nios-10th" />
              </p>
            )}
          </div>
        </div>
      </Band>

      {/* People (only real, consented ones) */}
      {(team.length > 0 || stories.length > 0) && (
        <Band id="people" tone="accent" labelledBy="people-title">
          <Head id="people-title" title={stories.length ? c.storiesH : c.mentorsH} icon="users" tone="accent" />
          <StoryWall stories={stories} lang={lang} />
          <MentorCards team={team} lang={lang} />
        </Band>
      )}
      <div className="v3-wrap">
        <Slots slots={[...(stories.length ? [] : [{ slot: "stories-nios-10th" }]), ...(team.length ? [] : [{ slot: "team" }])]} />
      </div>

      {/* Approvals */}
      <Band id="approvals" tone="primary" labelledBy="approvals-title">
        <div className="v3-card v3-approvals" data-reveal>
          <IconChip name="shield" tone="primary" />
          <div>
            <h2 id="approvals-title" className="v3-h3">
              {c.approvalsH}
            </h2>
            <p>{c.approvals}</p>
            <p>
              <a className="v3-arrow-link" href={`${L("/approvals-validity")}#${slug}`}>
                {c.approvalsLink} →
              </a>
            </p>
            {p.official.length > 0 && (
              <p className="v3-small">
                {c.official}: <Sources urls={p.official} lang={lang} />
              </p>
            )}
          </div>
        </div>
      </Band>

      {/* Start */}
      <Band id="start" tone="accent" labelledBy="start-title" wave>
        <div className="v3-two v3-start">
          <div>
            <Head id="start-title" title={c.startH} intro={c.startIntro} icon="path" tone="accent" />
            <div className="v3-cta-row">
              <a className="v3-btn v3-btn-primary v3-btn-lg v3-ripple" href={checkerHref}>
                {lang === "ml" ? "എന്റെ വഴി നോക്കാം" : "Check my route"}
              </a>
              <a className="v3-btn v3-btn-soft v3-btn-lg v3-ripple" href={`${L("/free-demo-class")}?programme=${slug}`}>
                {lang === "ml" ? "സൗജന്യ ഡെമോ ക്ലാസ്" : "Book a free demo class"}
              </a>
            </div>
          </div>
          <LearnerArt kind="gulf" className="v3-start-art" />
        </div>
      </Band>
    </div>
  );
}
