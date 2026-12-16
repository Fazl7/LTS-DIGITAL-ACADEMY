/**
 * Level page template (10th, Plus Two, Degree, PG). Data from
 * src/content/levels.ts, which only references existing facts. Every path
 * ends in WhatsApp (a message naming the level or course), a board or
 * university detail page, or another level page. One yellow WhatsApp
 * button near the top, one after the details (fees) and one at the bottom. Sections take turns on red, black and yellow surfaces
 * (convocation.css blends each boundary); no colour repeats back to back,
 * and the last one is never yellow because the footer is.
 */
import type { ReactNode } from "react";
import { localePath, type Lang } from "@/i18n/config";
import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { siteCopy } from "@/content/copy/site";
import { bodies } from "@/content/bodies";
import { DEGREE_DOCUMENTS, DOCS_NOTE, END_TO_END, METHOD, programmes } from "@/content/programmes";
import { LEVEL_SLUGS, LEVELS, levelCourses, levelWaText, type LevelSlug } from "@/content/levels";
import { COURSE_DATA, boardForCard, boardPath, courseForCard, coursePath, courseWaText, newOfferings, tx } from "@/content/courses";
import { T } from "./CoursePage";
import { rules } from "@/lib/checker/engine";
import { checkedOnLabel } from "@/lib/content/publish";
import { getBatches, getStories } from "@/lib/trust";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd } from "@/lib/seo";
import { Draft, Gap, JsonLd, Sources, whatsappHref } from "@/components/site/ui";
import { Icon } from "@/components/v3/art";
import { Kicker, Title } from "./brand";
import { Batches } from "./interactive";
import { QuoteCard } from "./QuoteCard";
import { StickyWaContext } from "./StickyWaContext";
import { WaIcon, type Surface } from "./sections";

const CYCLE: Surface[] = ["yellow", "black", "red"];

/** Hero colour first, then the three colours in turn; the last is never yellow (the footer is). */
export function surfaces(hero: Surface, count: number): Surface[] {
  const start = CYCLE.indexOf(hero);
  const out = Array.from({ length: count }, (_, i) => CYCLE[(start + i) % 3]);
  if (out[count - 1] === "yellow") out[count - 1] = out[count - 2] === "black" ? "red" : "black";
  return out;
}

export function WaBtn({ href, children, size = "lg" }: { href: string; children: ReactNode; size?: "md" | "lg" }) {
  return (
    <a className={`x-btn x-btn-primary x-btn-${size} x-ripple`} href={href} target="_blank" rel="noopener noreferrer">
      <span className="x-btn-label">{children}</span>
      <span className="x-btn-icon" aria-hidden="true">
        <WaIcon />
      </span>
    </a>
  );
}

export function Sec({ id, surface, children, className = "" }: { id: string; surface: Surface; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`x-sec x-lv ${className}`} data-surface={surface} aria-labelledby={`${id}-title`}>
      <div className="x-wrap">{children}</div>
    </section>
  );
}

/** Eligibility rules from rules.v1.json, each with its checked-on date and sources. */
export function FactItems({ facts, lang }: { facts: (keyof typeof rules.facts)[]; lang: Lang }) {
  return facts.map((key) => {
    const f = rules.facts[key];
    const text = lang === "ml" ? (f.textMl ?? f.text) : f.text;
    return (
      <li key={key}>
        <span className="x-lv-tick" aria-hidden="true">
          <Icon name="check" />
        </span>
        <span>
          <span lang={lang === "ml" && !f.textMl ? "en" : undefined}>{text}</span>
          <span className="x-small x-lv-src">
            {checkedOnLabel({ lastChecked: rules.lastChecked }, lang)} · <Sources urls={f.sources} lang={lang} />
          </span>
          {f.conflict && (
            <Draft lang={lang} note={lang === "ml" ? "ഉറവിടങ്ങളിൽ വ്യത്യാസമുണ്ട്" : "Sources differ"}>
              <p>{f.conflict}</p>
            </Draft>
          )}
        </span>
      </li>
    );
  });
}

export function LevelPage({ lang, level }: { lang: Lang; level: LevelSlug }) {
  const info = LEVELS[level];
  const x = EXEC[lang] as ExecCopy;
  const t = x.level;
  const s = siteCopy[lang];
  const L = (p: string) => localePath(lang, p);
  const name = info.full[lang];
  const wa = whatsappHref(levelWaText(lang, name));
  const courses = levelCourses(level);
  const uniLevel = level === "degree" || level === "pg" ? level : null;
  const extra = uniLevel ? newOfferings(uniLevel) : [];
  const schoolLevel = level === "10th" || level === "plus-two" ? level : null;

  const seen = new Set<string>();
  const slots = [...new Set(courses.map((c) => c.programme))]
    .flatMap((p) => getBatches(p))
    .filter((b) => (seen.has(b.start) ? false : (seen.add(b.start), true)))
    .map((b) => ({ label: b.label[lang] ?? b.label.en, start: b.start, end: b.end }));

  const allStories = getStories();
  const stories = info.stories.map((id) => allStories.find((st) => st.id === id && st.quote)).filter((st) => st !== undefined);

  const faq = info.faq.map((f) => ("exec" in f ? x.faq.items[f.exec] : { q: f.q[lang], a: f.a[lang] })).filter((f) => f !== undefined);

  const mentor = METHOD[2];
  const how = END_TO_END.filter((e) => e.id !== "next-step").flatMap((e) =>
    e.id === "classes" ? [{ t: e.title[lang], b: e.body[lang] }, { t: mentor.title[lang], b: mentor.body[lang] }] : [{ t: e.title[lang], b: e.body[lang] }],
  );

  const offered = [...new Set(courses.map((c) => c.programme))];
  const kerala = level === "plus-two" ? COURSE_DATA.keralaState : null;
  const ids = ["hero", "who", "study", "boards", "eligibility", "how", "batches", "fees", ...(stories.length ? ["stories"] : []), "faq", "path", "talk"];
  const order = surfaces(info.hero, ids.length);
  const tone = Object.fromEntries(ids.map((id, i) => [id, order[i]])) as Record<string, Surface>;

  const crumbs = [
    { label: t.crumb, path: "/courses" },
    { label: name, path: `/courses/${level}` },
  ];
  const providers = [
    ...new Set([...courses.map((c) => bodies[c.course.body].short), ...extra.map((e) => (e.university.body ? bodies[e.university.body].short : e.university.name.en))]),
  ].join(", ");

  return (
    <div className="x-page x-lv-page">
      <JsonLd
        data={[
          breadcrumbJsonLd(lang, crumbs, s.breadcrumbHome),
          courseJsonLd(lang, { slug: level, name, description: info.promise[lang], provider: providers }),
          faqJsonLd(faq),
        ]}
      />
      <StickyWaContext href={wa} />

      {/* 1. Hero: one promise, one button */}
      <section className="x-sec x-lv x-lv-hero" data-surface={tone.hero} aria-labelledby="hero-title">
        <div className="x-wrap">
          <Kicker>{t.kicker}</Kicker>
          <Title as="h1" id="hero-title" a={info.name[lang]} hi={lang === "ml" ? "ഓൺലൈനായി." : "online."} className="x-lv-h1" />
          <p className="x-lead">{info.promise[lang]}</p>
          <div className="x-cta-row">
            <WaBtn href={wa}>{t.wa}</WaBtn>
          </div>
        </div>
      </section>

      {/* 2. Who it's for */}
      <Sec id="who" surface={tone.who}>
        <div className="x-head">
          <Kicker>{t.whoK}</Kicker>
          <Title id="who-title" a={t.whoH} hi={t.whoHi} />
        </div>
        <ul className="x-lv-points">
          {info.whoFor.map((w) => (
            <li key={w.en}>
              <span className="x-lv-tick" aria-hidden="true">
                <Icon name="check" />
              </span>
              {w[lang]}
            </li>
          ))}
        </ul>
      </Sec>

      {/* 3. What you can study */}
      <Sec id="study" surface={tone.study}>
        <div className="x-head">
          <Kicker>{t.studyK}</Kicker>
          <Title id="study-title" a={t.studyH} hi={t.studyHi} />
        </div>
        {courses.length ? (
          <ul className="x-lv-courses">
            {courses.map(({ programme, course }) => {
              const cname = course.name[lang];
              const detail = uniLevel ? courseForCard(uniLevel, course.body, course.name.en) : undefined;
              const board = schoolLevel ? boardForCard(schoolLevel, course.body, course.name.en) : undefined;
              // No course page yet (e.g. BCA, MCA, SNGOU groups): the university's programme page.
              const href = detail ? L(coursePath(detail)) : board ? L(boardPath(board)) : L(`/courses/${programme}`);
              return (
                <li key={`${programme}-${course.name.en}`} className="x-lv-card">
                  <h3>
                    <a href={href} className="x-cp-link">
                      {cname}
                    </a>
                  </h3>
                  <p className="x-small">
                    {bodies[course.body].short} · {course.duration[lang]}
                  </p>
                  <a className="x-lv-ask" href={whatsappHref(levelWaText(lang, `${cname} (${bodies[course.body].short})`))} target="_blank" rel="noopener noreferrer">
                    <WaIcon /> {t.askCourse}
                  </a>
                </li>
              );
            })}
            {/* Offerings from the admission brochure that had no card yet; no duration until one is supplied. */}
            {extra.map(({ course: c, university: u }) => {

              return (
                <li key={`${c.slug}-${u.id}`} className="x-lv-card">
                  <h3>
                    <a href={L(coursePath(c))} className="x-cp-link">
                      <T v={c.name} lang={lang} />
                    </a>
                  </h3>
                  <p className="x-small">
                    <T v={u.name} lang={lang} />
                  </p>
                  <a className="x-lv-ask" href={whatsappHref(courseWaText(lang, c, u))} target="_blank" rel="noopener noreferrer">
                    <WaIcon /> {t.askCourse}
                  </a>
                </li>
              );
            })}
            {/* Plus Two only: the Kerala Government Plus One + Plus Two programme, a 2-year course, highlighted */}
            {kerala && (
              <li className="x-lv-card x-cp-hl">
                <p className="x-cp-badge">
                  <T v={kerala.badge} lang={lang} />
                </p>
                <h3>
                  <T v={kerala.name} lang={lang} />
                </h3>
                <p className="x-small">
                  <T v={kerala.kicker} lang={lang} /> · {kerala.duration[lang]}
                </p>
                <p className="x-cp-card-note">
                  <T v={kerala.lead} lang={lang} />
                </p>
                <ul className="x-cp-years">
                  {kerala.years.map((y) => (
                    <li key={y.name.en}>
                      <b>
                        <T v={y.tag} lang={lang} />: <T v={y.name} lang={lang} />
                      </b>{" "}
                      <T v={y.body} lang={lang} />
                    </li>
                  ))}
                </ul>
                <ul className="x-cp-chips x-cp-chips-sm">
                  {kerala.features.map((f) => (
                    <li key={f.en}>
                      <T v={f} lang={lang} />
                    </li>
                  ))}
                </ul>
                <a className="x-lv-ask" href={whatsappHref(tx(kerala.whatsapp, lang))} target="_blank" rel="noopener noreferrer">
                  <WaIcon /> {t.askCourse}
                </a>
              </li>
            )}
          </ul>
        ) : (
          <p className="x-lead">{t.studyNone}</p>
        )}
      </Sec>

      {/* 3b. Which boards and universities offer it: links to the existing detail pages */}
      <Sec id="boards" surface={tone.boards}>
        <div className="x-head">
          <Kicker>{t.boardsK}</Kicker>
          <Title id="boards-title" a={t.boardsH} hi={t.boardsHi} />
        </div>
        <ul className="x-lv-courses">
          {offered.map((slug) => {
            const p = programmes[slug];
            return (
              <li key={slug} className="x-lv-card">
                <h3>{s.programmes[slug]}</h3>
                <p className="x-small">{p.provider[lang]}</p>
                <a className="x-lv-ask" href={L(`/courses/${slug}`)}>
                  {t.boardsMore} <span aria-hidden="true">→</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Sec>

      {/* 4. Eligibility and documents */}
      <Sec id="eligibility" surface={tone.eligibility}>
        <div className="x-head">
          <Kicker>{t.eligK}</Kicker>
          <Title id="eligibility-title" a={t.eligH} hi={t.eligHi} />
          <p className="x-lead">{t.eligSub}</p>
        </div>
        <ul className="x-lv-points">
          <FactItems facts={info.facts} lang={lang} />
          {info.askRules?.map((id) => (
            <li key={id}>
              <span className="x-lv-tick" aria-hidden="true">
                <WaIcon />
              </span>
              <span>
                <b>{bodies[id].short}</b>:{" "}
                <a href={whatsappHref(levelWaText(lang, `${bodies[id].short} ${name}`))} target="_blank" rel="noopener noreferrer">
                  {t.askRule}
                </a>
              </span>
            </li>
          ))}
        </ul>
        <div className="x-lv-card x-lv-docs">
          <h3>{t.docsH}</h3>
          {info.documents ? (
            <>
              <ul>
                {DEGREE_DOCUMENTS.map((d) => (
                  <li key={d.en}>{d[lang]}</li>
                ))}
              </ul>
              {level === "pg" && <p className="x-small">{t.docsPg}</p>}
              <p className="x-small">{DOCS_NOTE[lang]}</p>
            </>
          ) : (
            <p>
              <a href={wa} target="_blank" rel="noopener noreferrer">
                {t.missing}
              </a>
            </p>
          )}
        </div>
        {rules.status === "draft" && <Gap id="G16" label="a mentor's sign-off on the eligibility rules" />}
      </Sec>

      {/* 5. How it works with us */}
      <Sec id="how" surface={tone.how}>
        <div className="x-head">
          <Kicker>{t.howK}</Kicker>
          <Title id="how-title" a={t.howH} hi={t.howHi} />
        </div>
        <ol className="x-lv-steps">
          {how.map((step, i) => (
            <li key={step.t}>
              <span className="x-lv-n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{step.t}</h3>
              <p>{step.b}</p>
            </li>
          ))}
        </ol>
      </Sec>

      {/* 6. Batch timing, India and Gulf */}
      <Sec id="batches" surface={tone.batches}>
        <div className="x-split">
          <div className="x-head">
            <Kicker>{t.timeK}</Kicker>
            <Title id="batches-title" a={x.batches.h} hi={x.batches.hi} />
            <p className="x-lead">{x.batches.sub}</p>
          </div>
          {slots.length ? (
            <Batches slots={slots} copy={x.batches} lang={lang} />
          ) : (
            <p className="x-lead">
              <a href={wa} target="_blank" rel="noopener noreferrer">
                {t.missing}
              </a>
            </p>
          )}
        </div>
      </Sec>

      {/* 7. Fees and support: no amounts in the data, so a counsellor explains on WhatsApp */}
      <Sec id="fees" surface={tone.fees}>
        <div className="x-head">
          <Kicker>{t.feesK}</Kicker>
          <Title id="fees-title" a={x.fees.h} hi={x.fees.hi} />
          <p className="x-lead">{x.fees.body}</p>
        </div>
        <ul className="x-lv-points">
          {x.fees.points.map((p) => (
            <li key={p}>
              <span className="x-lv-tick" aria-hidden="true">
                <Icon name="check" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <div className="x-cta-row x-lv-cta">
          <WaBtn href={wa}>{t.wa}</WaBtn>
          <a className="x-lv-ask" href={whatsappHref(lang === "ml" ? `നമസ്കാരം, ${name}-ന്റെ ഫീസ് അറിയണം.` : `Hi, I want to know the fee for ${name}.`)} target="_blank" rel="noopener noreferrer">
            {t.feeAsk}
          </a>
        </div>
      </Sec>

      {/* 8. Learner stories at this level */}
      {stories.length > 0 && (
        <Sec id="stories" surface={tone.stories}>
          <div className="x-head">
            <Kicker>{t.storiesK}</Kicker>
            <Title id="stories-title" a={t.storiesH} hi={t.storiesHi} />
          </div>
          <ul className="x-quotes x-lv-quotes">
            {stories.map((st) => (
              <li key={st.id}>
                <QuoteCard s={st} lang={lang} />
              </li>
            ))}
          </ul>
        </Sec>
      )}

      {/* 9. FAQ */}
      <Sec id="faq" surface={tone.faq}>
        <div className="x-faq-grid">
          <div className="x-head">
            <Kicker>{t.faqK}</Kicker>
            <Title id="faq-title" a={t.faqH} hi={info.name[lang]} />
          </div>
          <div>
            <div className="x-faq">
              {faq.map((f, i) => (
                <details key={f.q} className="x-faq-item" open={i === 0}>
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
        </div>
      </Sec>

      {/* 10. Next step path */}
      <Sec id="path" surface={tone.path}>
        <div className="x-head">
          <Kicker>{t.pathK}</Kicker>
          <Title id="path-title" a={t.pathH} hi={t.pathHi} />
          <p className="x-lead">{t.pathSub}</p>
        </div>
        <ol className="x-lv-path">
          {LEVEL_SLUGS.map((slug) => {
            const lv = LEVELS[slug];
            return (
              <li key={slug} className={slug === level ? "is-here" : undefined}>
                {slug === level ? (
                  <span aria-current="page">
                    <b>{lv.name[lang]}</b>
                    <small>{t.here}</small>
                  </span>
                ) : (
                  <a href={L(`/courses/${slug}`)}>
                    <b>{lv.name[lang]}</b>
                    <small aria-hidden="true">→</small>
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </Sec>

      {/* 11. Final band */}
      <Sec id="talk" surface={tone.talk} className="x-lv-end">
        <Title id="talk-title" a={t.endH} hi={t.endHi} />
        <p className="x-lead">{t.endSub}</p>
        <div className="x-cta-row">
          <WaBtn href={wa}>{t.wa}</WaBtn>
        </div>
      </Sec>
    </div>
  );
}
