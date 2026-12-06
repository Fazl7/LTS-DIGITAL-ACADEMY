/**
 * Programme page (Grounded & Executive). Rules keep their source and
 * checked-on date; courses and semester subjects come from the academy's
 * brochure; our relationship with each board or university is stated in
 * the words of src/content/bodies.ts; fees go to a counsellor (no amounts);
 * batch times come from content/batches.json.
 */
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { EXEC, PROG_HERO, type ExecCopy } from "@/content/copy/exec";
import { siteCopy } from "@/content/copy/site";
import { DOCS_NOTE, END_TO_END, programmes, type ProgrammeSlug } from "@/content/programmes";
import { bodies, RELATIONSHIP } from "@/content/bodies";
import { rules } from "@/lib/checker/engine";
import { checkedOnLabel } from "@/lib/content/publish";
import { getBatches, getStories, getStudentCount } from "@/lib/trust";
import { breadcrumbJsonLd, courseJsonLd } from "@/lib/seo";
import { Draft, Gap, JsonLd, Sources, whatsappHref } from "@/components/site/ui";
import { Icon, type IconName } from "@/components/v3/art";
import { Kicker, Mark, Title } from "./brand";
import { SunnyArt } from "./SunnyArt";
import { Batches } from "./interactive";
import { Btn, Contact, Faq, Fees, Journey, Section, Stories } from "./sections";

const WHO_ICON: IconName[] = ["book", "users", "globe", "money"];
const RULE_ICON: IconName[] = ["users", "book", "clock", "doc"];

/** Stories from this programme first, then the rest, so every page has some. */
function programmeStories(slug: ProgrammeSlug) {
  const all = getStories();
  return [...all.filter((st) => st.programme === slug), ...all.filter((st) => st.programme !== slug)].slice(0, 6);
}

export function ExecProgramme({ lang, slug, demoHref }: { lang: Lang; slug: ProgrammeSlug; demoHref: string }) {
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
    ["courses", lang === "ml" ? "കോഴ്സുകൾ" : "Courses"],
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
          <SunnyArt />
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
              <Btn href={demoHref} variant="sand" size="lg" icon="arrow">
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
              <span className="x-bento-n" aria-hidden="true" data-n={`0${i + 1}`} />
              <span className="x-ico">
                <Icon name={WHO_ICON[i % WHO_ICON.length]} />
              </span>
              <h3>{w[lang]}</h3>
            </li>
          ))}
        </ul>
      </Section>

      {/* Courses, semester subjects, documents, and who awards the certificate */}
      <Section id="courses" tone="paper" labelledBy="courses-title">
        <div className="x-head">
          <Kicker>{lang === "ml" ? "കോഴ്സുകൾ" : "Courses"}</Kicker>
          <Title id="courses-title" a={lang === "ml" ? "എന്തൊക്കെ" : "What you"} hi={lang === "ml" ? "പഠിക്കാം." : "can study."} />
        </div>
        <ul className="x-courses">
          {p.courses.map((c) => (
            <li key={`${c.body}-${c.name.en}`} className="x-course" data-reveal>
              <div className="x-course-top">
                <h3>{c.name[lang]}</h3>
                <p className="x-small">
                  {bodies[c.body].short} · {c.duration[lang]}
                </p>
              </div>
              {c.note && <p>{c.note[lang]}</p>}
              {c.semesters && (
                <details className="x-sems">
                  <summary>{lang === "ml" ? "സെമസ്റ്റർ തിരിച്ചുള്ള വിഷയങ്ങൾ" : "Subjects, semester by semester"}</summary>
                  <div className="x-sems-grid" lang="en">
                    {c.semesters.map((sem) => (
                      <div key={sem.label}>
                        <h4>{sem.label}</h4>
                        <ul>
                          {sem.subjects.map((sub) => (
                            <li key={sub}>{sub}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <p className="x-small">{lang === "ml" ? "ഉറവിടം: അക്കാദമിയുടെ ONLINE DEGREE ബ്രോഷർ. സർവകലാശാല സിലബസ് പുതുക്കിയാൽ വിഷയങ്ങൾ മാറാം." : "Source: the academy's ONLINE DEGREE brochure. Subjects can change when the university revises its syllabus."}</p>
                </details>
              )}
            </li>
          ))}
        </ul>
        {p.documents && (
          <div className="x-docs" data-reveal>
            <h3>{lang === "ml" ? "അഡ്മിഷന് വേണ്ട രേഖകൾ" : "Documents for admission"}</h3>
            <ul>
              {p.documents.map((d) => (
                <li key={d.en}>{d[lang]}</li>
              ))}
            </ul>
            <p className="x-small">{DOCS_NOTE[lang]}</p>
          </div>
        )}
        <div className="x-rel">
          {p.bodies.map((id) => {
            const b = bodies[id];
            const r = RELATIONSHIP[b.relationship];
            return (
              <div key={id} className="x-rel-card" data-reveal>
                {b.logo && <img src={b.logo} alt="" width={56} height={56} loading="lazy" decoding="async" />}
                <div>
                  <p className="x-tag">{r.label[lang]}</p>
                  <p>{r.body(b.short, lang)}</p>
                  <p className="x-small">
                    <a href={b.official} rel="noopener noreferrer">
                      {lang === "ml" ? `${b.short} ഔദ്യോഗിക വെബ്സൈറ്റ്` : `${b.short} official website`}
                    </a>
                    {" · "}
                    <a href={L("/approvals-validity")}>{lang === "ml" ? "അംഗീകാരവും സാധുതയും" : "Approvals and validity"}</a>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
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

      <Stories lang={lang} stories={programmeStories(slug)} />
      <Fees lang={lang} programme={p.name[lang]} />
      <Faq lang={lang} items={x.faq.items.slice(0, 4)} />
      <Contact lang={lang} />
    </div>
  );
}
