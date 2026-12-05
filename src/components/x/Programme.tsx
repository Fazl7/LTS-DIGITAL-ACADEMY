/**
 * Programme page — Grounded & Executive (NIOS 10th first; other programmes
 * after approval). Rules keep their source and checked-on date; fees go to
 * the contact section; batch times come from content/batches.json.
 */
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { EXEC, PROG_HERO, type ExecCopy } from "@/content/copy/exec";
import { siteCopy } from "@/content/copy/site";
import { END_TO_END, programmes, type ProgrammeSlug } from "@/content/programmes";
import { rules } from "@/lib/checker/engine";
import { checkedOnLabel } from "@/lib/content/publish";
import { getBatches, getSamples, getStories, getStudentCount } from "@/lib/trust";
import { breadcrumbJsonLd, courseJsonLd } from "@/lib/seo";
import { Draft, Gap, JsonLd, Sources, whatsappHref } from "@/components/site/ui";
import { Icon, type IconName } from "@/components/v3/art";
import { Kicker, Mark, Title } from "./brand";
import { Batches } from "./interactive";
import { Btn, Contact, Faq, Fees, Journey, Section, Stories } from "./sections";

const WHO_ICON: IconName[] = ["book", "users", "globe", "money"];
const RULE_ICON: IconName[] = ["users", "book", "clock", "doc"];

export function ExecProgramme({ lang, slug, checkerHref }: { lang: Lang; slug: ProgrammeSlug; checkerHref: string }) {
  const p = programmes[slug];
  const x = EXEC[lang] as ExecCopy;
  const hero = PROG_HERO[lang][slug] ?? PROG_HERO[lang]["nios-10th-secondary"];
  const n = { ...x.nios, ...hero };
  const isNios = slug.startsWith("nios");
  const s = siteCopy[lang];
  const L = (path: string) => localePath(lang, path);
  const count = getStudentCount();
  const loc = lang === "ml" ? "ml-IN" : "en-IN";
  const seen = new Set<string>();
  const slots = getBatches(slug)
    .filter((b) => (seen.has(b.start) ? false : (seen.add(b.start), true)))
    .map((b) => ({ label: b.label[lang] ?? b.label.en, start: b.start, end: b.end }));
  const askWa = whatsappHref(lang === "ml" ? `നമസ്കാരം, ${p.name.ml}-നെക്കുറിച്ച് അറിയണം.` : `Hello, I'd like to know about ${p.name.en}.`);
  const crumbs = [
    { label: s.nav.courses, path: "/courses" },
    { label: p.name[lang], path: `/courses/${slug}` },
  ];
  const exam = END_TO_END.filter((e) => ["exam-forms", "hall-ticket", "result"].includes(e.id));
  const examSteps = [
    { icon: "form", t: exam[0]?.title[lang] ?? "", b: exam[0]?.body[lang] ?? "" },
    { icon: "ticket", t: exam[1]?.title[lang] ?? "", b: exam[1]?.body[lang] ?? "" },
    { icon: "result", t: exam[2]?.title[lang] ?? "", b: exam[2]?.body[lang] ?? "" },
  ].filter((e) => e.t);
  const steps = [
    ["who", n.steps.who],
    ["eligibility", n.steps.eligibility],
    ["exams", n.steps.journey],
    ["batches", n.steps.batches],
    ["fees", n.steps.fees],
    ["faq", n.steps.faq],
  ] as const;

  return (
    <div className="x-page">
      <JsonLd data={[breadcrumbJsonLd(lang, crumbs, s.breadcrumbHome), courseJsonLd(lang, { slug, name: p.name[lang], description: p.summary[lang], provider: p.provider.en })]} />

      {/* Hero */}
      <section className="x-hero x-hero-prog" aria-labelledby="prog-title">
        <div className="x-aurora" aria-hidden="true">
          <i className="x-blob x-blob-1" />
          <i className="x-blob x-blob-2" />
          <i className="x-grid-lines" />
        </div>
        <div className="x-wrap x-hero-grid">
          <div className="x-hero-copy">
            <nav aria-label="Breadcrumb" className="x-crumbs" data-reveal>
              <ol>
                <li>
                  <a href={L("/")}>{s.breadcrumbHome}</a>
                </li>
                <li>
                  <a href={L("/courses")}>{n.crumbsCourses}</a>
                </li>
                <li>
                  <span aria-current="page">{p.name[lang]}</span>
                </li>
              </ol>
            </nav>
            <Kicker dark>{n.eyebrow}</Kicker>
            <Title as="h1" id="prog-title" a={n.h1a} hi={n.h1b} className="x-hero-title" />
            <p className="x-hero-sub" data-reveal style={{ ["--d" as string]: "450ms" }}>
              {n.sub}
            </p>
            <div className="x-cta-row" data-reveal style={{ ["--d" as string]: "600ms" }}>
              <Btn href={checkerHref} variant="sand" size="lg" icon="arrow">
                {n.primary}
              </Btn>
              <Btn href={askWa} variant="ghost" size="lg" icon="wa" wa>
                {n.secondary}
              </Btn>
            </div>
          </div>
          <div className="x-hero-stage x-prog-stage" aria-hidden="true">
            <div className="x-cert" data-tilt="12">
              <div className="x-phone-glare" />
              <div className="x-cert-top">
                <Mark className="x-cert-mark" />
                <span>{n.certLabel}</span>
              </div>
              <p className={`x-cert-big${n.cert.length > 2 ? " is-long" : ""}`}>{n.cert}</p>
              <p className="x-cert-line">
                <i />
                <i />
                <i />
              </p>
              <div className="x-cert-seal">
                <Icon name="check" />
              </div>
            </div>
            <div className="x-float x-float-1">
              <span className="x-live-dot" />
              <span>
                <b>{x.hero.live}</b>
                {x.hero.liveBody}
              </span>
            </div>
            <div className="x-float x-float-3">
              <span className="x-float-ico is-sand">
                <Icon name="clock" />
              </span>
              <b>{n.facts[0].v}</b>
            </div>
          </div>
        </div>
        <dl className="x-wrap x-facts" data-reveal style={{ ["--d" as string]: "750ms" }}>
          {n.facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
          {count && (
            <div>
              <dt>{x.hero.learners}</dt>
              <dd>
                <span data-count={count.count} data-locale={loc}>
                  {count.count.toLocaleString(loc)}
                </span>
                +
              </dd>
            </div>
          )}
        </dl>
      </section>

      {/* Sticky stepper */}
      <nav className="x-stepper" aria-label={n.stepsLabel} data-stepper>
        <ol>
          {steps.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span className="x-stepper-n" aria-hidden="true">
                  {i + 1}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Who */}
      <Section id="who" tone="white" labelledBy="who-title">
        <div className="x-head">
          <Kicker>{n.steps.who}</Kicker>
          <Title id="who-title" a={n.whoH} hi={n.whoHi} />
        </div>
        <ul className="x-bento x-bento-trio" data-spotlight>
          {p.whoFor.slice(0, 3).map((w, i) => (
            <li key={w.en} className={`x-spot x-bento-${i + 1}`} data-reveal data-tilt="5" style={{ ["--d" as string]: `${i * 90}ms` }}>
              <span className="x-spot-glow" aria-hidden="true" />
              <span className="x-bento-n" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="x-ico">
                <Icon name={WHO_ICON[i % WHO_ICON.length]} />
              </span>
              <h3>{w[lang]}</h3>
            </li>
          ))}
        </ul>
      </Section>

      {/* Eligibility: tap to reveal each rule with its source */}
      <Section id="eligibility" tone="sand" labelledBy="elig-title">
        <div className="x-head">
          <Kicker>{n.steps.eligibility}</Kicker>
          <Title id="elig-title" a={n.eligH} hi={n.eligHi} />
          <p className="x-lead" data-reveal>
            {n.eligSub}
          </p>
        </div>
        <ul className="x-rules">
          {p.eligibility.map((e, i) => {
            const f = rules.facts[e.fact];
            const text = lang === "ml" ? (f.textMl ?? f.text) : f.text;
            return (
              <li key={e.fact} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <details className="x-rule">
                  <summary>
                    <span className="x-ico">
                      <Icon name={RULE_ICON[i % RULE_ICON.length]} />
                    </span>
                    <span className="x-rule-h">{e.label[lang]}</span>
                    <span className="x-rule-cta">
                      {n.rule} <i className="x-plus" aria-hidden="true" />
                    </span>
                  </summary>
                  <div className="x-rule-body">
                    <p lang={lang === "ml" && !f.textMl ? "en" : undefined}>{text}</p>
                    <p className="x-small">
                      {checkedOnLabel({ lastChecked: rules.lastChecked }, lang)} · <Sources urls={f.sources} lang={lang} />
                    </p>
                    {f.conflict && (
                      <Draft lang={lang} note={lang === "ml" ? "ഉറവിടങ്ങളിൽ വ്യത്യാസമുണ്ട്" : "Sources differ"}>
                        <p>{f.conflict}</p>
                      </Draft>
                    )}
                  </div>
                </details>
              </li>
            );
          })}
          <li data-reveal>
            <div className="x-rule x-rule-ask">
              <span className="x-ico is-dark">
                <Icon name="chat" />
              </span>
              <div>
                <h3 className="x-rule-h">{isNios ? n.boardsH : x.nios.secondary}</h3>
                <p>{isNios ? n.boardsBody : lang === "ml" ? "യോഗ്യത, വിഷയങ്ങൾ, കാലാവധി: നിങ്ങളുടെ സാഹചര്യം പറയൂ, മെന്റർ കൃത്യമായ മറുപടി തരും." : "Eligibility, subjects and duration depend on your past studies. Tell a mentor where you are and get a clear answer."}</p>
              </div>
              <Btn href={askWa} variant="primary" icon="wa" wa>
                {n.secondary}
              </Btn>
            </div>
          </li>
        </ul>
        {rules.status === "draft" && <Gap id="G16" label="a mentor's sign-off on the eligibility rules" />}
      </Section>

      <Journey lang={lang} id="exams" steps={examSteps} kicker={n.steps.journey} h={n.examsH} hi={n.examsHi} />

      <Section id="batches" tone="white" labelledBy="batches-title">
        <div className="x-split">
          <div className="x-head">
            <Kicker>{x.batches.kicker}</Kicker>
            <Title id="batches-title" a={x.batches.h} hi={x.batches.hi} />
            <p className="x-lead" data-reveal>
              {x.batches.sub}
            </p>
          </div>
          {slots.length ? <Batches slots={slots} copy={x.batches} lang={lang} /> : <Gap slot="batches-nios-10th" />}
        </div>
      </Section>

      <Stories lang={lang} stories={getStories().filter((st) => st.programme === slug)} samples={getSamples().filter((sm) => n.sample.test(sm.programme)).concat(getSamples().filter((sm) => !n.sample.test(sm.programme))).slice(0, 8)} />
      <Fees lang={lang} slot={`fee-${slug}`} />
      <Faq lang={lang} items={x.faq.items.slice(0, 4)} />
      <Contact lang={lang} />
    </div>
  );
}
