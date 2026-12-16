/**
 * Kerala Government Plus One + Plus Two (/courses/plus-two/kerala-state): a
 * 2-year programme. Text supplied by the academy (keralaState in
 * content/courses.json); "How it works", FAQ and labels reuse the site's
 * existing copy. Same family as BoardPage and CoursePage.
 */
import { localePath, type Lang } from "@/i18n/config";
import { SITE_NAME, SITE_URL } from "@/i18n/meta";
import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { siteCopy } from "@/content/copy/site";
import { PHONE_TEL } from "@/content/contact";
import { bodies } from "@/content/bodies";
import { END_TO_END, METHOD } from "@/content/programmes";
import { LEVELS } from "@/content/levels";
import { BOARDS, COURSE_DATA, KERALA_PATH, boardPath, tx } from "@/content/courses";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { JsonLd, whatsappHref } from "@/components/site/ui";
import { Icon } from "@/components/v3/art";
import { Kicker, Title } from "./brand";
import { StickyWaContext } from "./StickyWaContext";
import { WaIcon } from "./sections";
import { Sec, WaBtn, surfaces } from "./LevelPage";
import { T, Tick } from "./CoursePage";

/** exec.ts faq.items used here: 1 left school years ago, 2 Gulf timings, 3 language, 4 how to pay.
 * (0 is about NIOS; the level page's exam-centre answer does not fit an exam at a Government school.) */
const FAQ_ITEMS = [1, 2, 3, 4];

export function KeralaPage({ lang }: { lang: Lang }) {
  const D = COURSE_DATA;
  const k = D.keralaState;
  const lb = D.labels;
  const x = EXEC[lang] as ExecCopy;
  const t = x.level;
  const s = siteCopy[lang];
  const L = (p: string) => localePath(lang, p);
  const level = LEVELS["plus-two"];
  const name = tx(k.name, lang);
  const wa = whatsappHref(tx(k.whatsapp, lang));

  const mentor = METHOD[2];
  const how = END_TO_END.filter((e) => e.id !== "next-step").flatMap((e) =>
    e.id === "classes" ? [{ t: e.title[lang], b: e.body[lang] }, { t: mentor.title[lang], b: mentor.body[lang] }] : [{ t: e.title[lang], b: e.body[lang] }],
  );
  const faq = FAQ_ITEMS.map((i) => x.faq.items[i]).filter((f) => f !== undefined);
  const others = BOARDS.filter((b) => b.level === "plus-two");

  const ids = ["hero", "years", "features", "how", "faq", "related", "talk"];
  const order = surfaces(level.hero, ids.length);
  const tone = Object.fromEntries(ids.map((id, i) => [id, order[i]])) as Record<string, (typeof order)[number]>;

  const crumbs = [
    { label: t.crumb, path: "/courses" },
    { label: level.name[lang], path: "/courses/plus-two" },
    { label: name, path: KERALA_PATH },
  ];
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description: tx(k.lead, lang),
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
                <a href={L("/courses/plus-two")}>{level.name[lang]}</a>
              </li>
              <li>
                <span aria-current="page">{name}</span>
              </li>
            </ol>
          </nav>
          <Kicker>{level.full[lang]}</Kicker>
          <Title as="h1" id="hero-title" a={name} hi={tx(lb.heroHi, lang)} className="x-lv-h1" />
          <p className="x-lead">
            <T v={k.lead} lang={lang} />
          </p>
          <ul className="x-cp-chips" aria-label={lang === "ml" ? "കോഴ്സ്" : "Course"}>
            <li>
              <T v={k.kicker} lang={lang} />
            </li>
            <li>{k.duration[lang]}</li>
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

      {/* 2. The two years */}
      <Sec id="years" surface={tone.years}>
        <div className="x-head">
          <Kicker>
            <T v={k.yearsK} lang={lang} />
          </Kicker>
          <Title id="years-title" a={tx(k.yearsH, lang)} hi={tx(k.yearsHi, lang)} />
        </div>
        <ol className="x-lv-courses">
          {k.years.map((y) => (
            <li key={y.name.en} className="x-lv-card">
              <p className="x-small">
                <T v={y.tag} lang={lang} />
              </p>
              <h3>
                <T v={y.name} lang={lang} />
              </h3>
              <p className="x-cp-card-note">
                <T v={y.body} lang={lang} />
              </p>
            </li>
          ))}
        </ol>
      </Sec>

      {/* 3. Features */}
      <Sec id="features" surface={tone.features}>
        <div className="x-head">
          <Kicker>
            <T v={k.featuresK} lang={lang} />
          </Kicker>
          <Title id="features-title" a={tx(k.featuresH, lang)} hi={tx(k.featuresHi, lang)} />
        </div>
        <ul className="x-lv-points">
          {k.features.map((f) => (
            <Tick key={f.en}>
              <T v={f} lang={lang} />
            </Tick>
          ))}
        </ul>
      </Sec>

      {/* 4. How it works */}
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

      {/* 5. FAQ */}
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

      {/* 6. Related: degree next, other Plus Two routes */}
      <Sec id="related" surface={tone.related}>
        <div className="x-head">
          <Kicker>
            <T v={lb.relatedK} lang={lang} />
          </Kicker>
          <Title id="related-title" a={tx(lb.relatedH, lang)} hi={tx(lb.relatedHi, lang)} />
        </div>
        <ul className="x-lv-courses">
          <li className="x-lv-card">
            <p className="x-small">
              <T v={lb.nextLevel} lang={lang} />
            </p>
            <h3>
              <a href={L("/courses/degree")} className="x-cp-link">
                <T v={lb.degreeNext} lang={lang} />
              </a>
            </h3>
          </li>
          {others.map((b) => (
            <li key={b.slug} className="x-lv-card">
              <p className="x-small">{level.name[lang]}</p>
              <h3>
                <a href={L(boardPath(b))} className="x-cp-link">
                  {tx(b.name, lang)}
                </a>
              </h3>
              <p className="x-small">{bodies[b.body].short}</p>
            </li>
          ))}
        </ul>
      </Sec>

      {/* 7. Closing CTA */}
      <Sec id="talk" surface={tone.talk} className="x-lv-end">
        <Title id="talk-title" a={tx(lb.endH, lang)} hi={tx(lb.endHi, lang)} />
        <p className="x-lead">{t.endSub}</p>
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
