/**
 * Course detail template (/courses/degree/<slug>, /courses/pg/<slug>). Every
 * word comes from content/courses.json (via src/content/courses.ts) or from
 * copy the site already uses (level names, "How it works" steps, FAQ and
 * WhatsApp labels). Same building blocks and surfaces as LevelPage, so the
 * pages read as one family. A field the data does not have is not rendered.
 */
import type { ReactNode } from "react";
import { localePath, type L10n, type Lang } from "@/i18n/config";
import { SITE_NAME, SITE_URL } from "@/i18n/meta";
import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { siteCopy } from "@/content/copy/site";
import { PHONE_TEL } from "@/content/contact";
import { END_TO_END, METHOD } from "@/content/programmes";
import { LEVELS } from "@/content/levels";
import { COURSE_DATA, courseBySlug, coursePath, courseWaText, siteDuration, tr, tx, uniList, type CourseDetail } from "@/content/courses";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { JsonLd, Sources, whatsappHref } from "@/components/site/ui";
import { checkedOnLabel } from "@/lib/content/publish";
import { Icon } from "@/components/v3/art";
import { Kicker, Title } from "./brand";
import { StickyWaContext } from "./StickyWaContext";
import { WaIcon } from "./sections";
import { Sec, WaBtn, surfaces } from "./LevelPage";

/** Renders text, marking an English fallback on a Malayalam page as English. */
export function T({ v, lang }: { v: L10n; lang: Lang }): ReactNode {
  const { text, fallback } = tr(v, lang);
  return fallback ? <span lang="en">{text}</span> : text;
}

export function Tick({ children }: { children: ReactNode }) {
  return (
    <li>
      <span className="x-lv-tick" aria-hidden="true">
        <Icon name="check" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function CoursePage({ lang, course }: { lang: Lang; course: CourseDetail }) {
  const D = COURSE_DATA;
  const lb = D.labels;
  const x = EXEC[lang] as ExecCopy;
  const t = x.level;
  const s = siteCopy[lang];
  const L = (p: string) => localePath(lang, p);
  const level = LEVELS[course.level];
  const name = tx(course.name, lang);
  const wa = whatsappHref(courseWaText(lang, course));
  const path = coursePath(course);

  // "How it works": the same steps and wording as the level pages.
  const mentor = METHOD[2];
  const how = END_TO_END.filter((e) => e.id !== "next-step").flatMap((e) =>
    e.id === "classes" ? [{ t: e.title[lang], b: e.body[lang] }, { t: mentor.title[lang], b: mentor.body[lang] }] : [{ t: e.title[lang], b: e.body[lang] }],
  );

  const docs = course.level === "pg" ? D.documents.pg : D.documents.degree;
  const related = course.related.map(courseBySlug).filter((c) => c !== undefined);
  const faq = course.faq.map((f) => ({ q: tx(f.q, lang), a: tx(f.a, lang), raw: f }));

  const ids = ["hero", "about", "unis", "apply", "how", "why", "faq", ...(related.length ? ["related"] : []), "talk"];
  const order = surfaces(course.level === "pg" ? "black" : "red", ids.length);
  const tone = Object.fromEntries(ids.map((id, i) => [id, order[i]])) as Record<string, (typeof order)[number]>;

  const crumbs = [
    { label: t.crumb, path: "/courses" },
    { label: level.name[lang], path: `/courses/${course.level}` },
    { label: name, path },
  ];
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description: tx(course.summary, lang),
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <div className="x-page x-lv-page x-cp-page">
      <JsonLd data={[breadcrumbJsonLd(lang, crumbs, s.breadcrumbHome), courseLd, faqJsonLd(faq)]} />
      <StickyWaContext href={wa} />

      {/* 1. Hero */}
      <section className="x-sec x-lv x-lv-hero" data-surface={tone.hero} aria-labelledby="hero-title">
        <div className="x-wrap">
          <nav aria-label="Breadcrumb" className="x-crumbs x-cp-crumbs">
            <ol>
              <li>
                <a href={L("/courses")}>{t.crumb}</a>
              </li>
              <li>
                <a href={L(`/courses/${course.level}`)}>{level.name[lang]}</a>
              </li>
              <li>
                <span aria-current="page">{name}</span>
              </li>
            </ol>
          </nav>
          <Kicker>{level.full[lang]}</Kicker>
          <Title as="h1" id="hero-title" a={name} hi={tx(lb.heroHi, lang)} className="x-lv-h1" />
          <p className="x-lead">
            <T v={course.summary} lang={lang} />
          </p>
          <ul className="x-cp-chips" aria-label={lang === "ml" ? "യൂണിവേഴ്സിറ്റികൾ" : "Universities"}>
            {course.universities.map((u) => (
              <li key={u.id}>
                <T v={u.name} lang={lang} />
              </li>
            ))}
          </ul>
          <div className="x-cta-row">
            <WaBtn href={wa}>
              <T v={lb.applyWa} lang={lang} />
            </WaBtn>
            <a className="x-btn x-btn-ghost x-btn-lg x-ripple" href={`tel:${PHONE_TEL}`}>
              <span className="x-btn-label">
                <T v={lb.callNow} lang={lang} />
              </span>
              <span className="x-btn-icon" aria-hidden="true">
                <Icon name="phone" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. About this course */}
      <Sec id="about" surface={tone.about}>
        <div className="x-head">
          <Kicker>
            <T v={lb.aboutK} lang={lang} />
          </Kicker>
          <Title id="about-title" a={tx(lb.aboutH, lang)} hi={tx(lb.aboutHi, lang)} />
          <p className="x-lead">
            <T v={course.about} lang={lang} />
          </p>
        </div>
        {course.chips.length > 0 && (
          <div className="x-cp-block">
            <h3 className="x-cp-sub">
              <T v={lb.chips[course.chipsKind]} lang={lang} />
            </h3>
            <ul className="x-cp-chips">
              {course.chips.map((c) => (
                <li key={c.en}>
                  <T v={c} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </Sec>

      {/* 3. Choose your university */}
      <Sec id="unis" surface={tone.unis}>
        <div className="x-head">
          <Kicker>
            <T v={lb.uniK} lang={lang} />
          </Kicker>
          <Title id="unis-title" a={tx(lb.uniH, lang)} hi={tx(lb.uniHi, lang)} />
        </div>
        <ul className="x-lv-courses">
          {course.universities.map((u) => {
            const d = siteDuration(course, u);
            return (
              <li key={u.id} className="x-lv-card">
                <h3>
                  <T v={u.name} lang={lang} />
                </h3>
                <p className="x-small">
                  {name}
                  {d ? ` · ${d[lang]}` : ""}
                </p>
                {u.note && (
                  <p className="x-cp-card-note">
                    <T v={u.note} lang={lang} />
                  </p>
                )}
                {u.source && (
                  <p className="x-small x-lv-src">
                    {checkedOnLabel({ lastChecked: u.checkedOn ?? null }, lang)} · <Sources urls={[u.source]} lang={lang} />
                  </p>
                )}
                <a className="x-lv-ask" href={whatsappHref(courseWaText(lang, course, u))} target="_blank" rel="noopener noreferrer">
                  <WaIcon /> {t.askCourse}
                </a>
              </li>
            );
          })}
        </ul>
      </Sec>

      {/* 4. What you need to apply */}
      <Sec id="apply" surface={tone.apply}>
        <div className="x-head">
          <Kicker>
            <T v={lb.docsK} lang={lang} />
          </Kicker>
          <Title id="apply-title" a={tx(lb.docsH, lang)} hi={tx(lb.docsHi, lang)} />
          <p className="x-lead">
            <T v={course.level === "pg" ? lb.pgNeeds : lb.degreeNeeds} lang={lang} />
          </p>
        </div>
        <ul className="x-lv-points">
          {docs.map((d) => (
            <Tick key={d.en}>
              <T v={d} lang={lang} />
            </Tick>
          ))}
        </ul>
        {course.level === "pg" ? (
          <p className="x-cp-note">
            <T v={D.documents.pgNote} lang={lang} />
          </p>
        ) : (
          <p className="x-cp-note">
            <T v={D.plusTwoLine} lang={lang} />{" "}
            <a href={L("/courses/plus-two")}>
              <T v={lb.plusTwoLink} lang={lang} /> <span aria-hidden="true">→</span>
            </a>
          </p>
        )}
      </Sec>

      {/* 5. How it works: the site's existing steps */}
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

      {/* 6. Why Live to Smile */}
      <Sec id="why" surface={tone.why}>
        <div className="x-head">
          <Kicker>
            <T v={lb.whyK} lang={lang} />
          </Kicker>
          <Title id="why-title" a={tx(lb.whyH, lang)} hi={tx(lb.whyHi, lang)} />
        </div>
        <ul className="x-lv-courses x-cp-features">
          {D.features.map((f) => (
            <li key={f.en} className="x-lv-card">
              <span className="x-lv-tick" aria-hidden="true">
                <Icon name="check" />
              </span>
              <h3>
                <T v={f} lang={lang} />
              </h3>
            </li>
          ))}
        </ul>
      </Sec>

      {/* 7. FAQ */}
      <Sec id="faq" surface={tone.faq}>
        <div className="x-faq-grid">
          <div className="x-head">
            <Kicker>{t.faqK}</Kicker>
            <Title id="faq-title" a={t.faqH} hi={name} />
          </div>
          <div>
            <div className="x-faq">
              {faq.map((f, i) => (
                <details key={f.q} className="x-faq-item" open={i === 0}>
                  <summary>
                    <span>
                      <T v={f.raw.q} lang={lang} />
                    </span>
                    <i className="x-plus" aria-hidden="true" />
                  </summary>
                  <div className="x-faq-a">
                    <p>
                      <T v={f.raw.a} lang={lang} />
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Sec>

      {/* 8. Related courses */}
      {related.length > 0 && (
        <Sec id="related" surface={tone.related}>
          <div className="x-head">
            <Kicker>
              <T v={lb.relatedK} lang={lang} />
            </Kicker>
            <Title id="related-title" a={tx(lb.relatedH, lang)} hi={tx(lb.relatedHi, lang)} />
          </div>
          <ul className="x-lv-courses">
            {related.map((r) => (
              <li key={r.slug} className="x-lv-card">
                <p className="x-small">{r.level !== course.level ? <T v={lb.nextLevel} lang={lang} /> : LEVELS[r.level].name[lang]}</p>
                <h3>
                  <a href={L(coursePath(r))} className="x-cp-link">
                    {tx(r.name, lang)}
                  </a>
                </h3>
                <p className="x-small">{uniList(r, lang)}</p>
              </li>
            ))}
          </ul>
        </Sec>
      )}

      {/* 9. Closing CTA: the site's "Free demo & guidance" button */}
      <Sec id="talk" surface={tone.talk} className="x-lv-end">
        <Title id="talk-title" a={tx(lb.endH, lang)} hi={tx(lb.endHi, lang)} />
        <p className="x-lead">
          <T v={lb.endSub} lang={lang} />
        </p>
        <div className="x-cta-row">
          <a className="x-btn x-btn-primary x-btn-lg x-ripple" href={L("/free-demo-class")}>
            <span className="x-btn-label">{x.cta}</span>
            <span className="x-btn-icon" aria-hidden="true">
              <span>→</span>
            </span>
          </a>
          <a className="x-lv-ask" href={wa} target="_blank" rel="noopener noreferrer">
            <WaIcon /> {t.askCourse}
          </a>
        </div>
      </Sec>
    </div>
  );
}
