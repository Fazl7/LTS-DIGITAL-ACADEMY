/**
 * Board pages for 10th and Plus Two (/courses/10th/<board>,
 * /courses/plus-two/<board>). Same family as CoursePage. Every fact comes from
 * what the site already publishes: the programme in programmes.ts (summary,
 * who it's for, courses, durations, notes), the sourced rules in
 * rules.v1.json and the level page's FAQ. Only the name and the related links
 * live in content/courses.json. No documents section: the data has none for
 * school levels.
 */
import { localePath, type Lang } from "@/i18n/config";
import { SITE_NAME, SITE_URL } from "@/i18n/meta";
import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { siteCopy } from "@/content/copy/site";
import { PHONE_TEL } from "@/content/contact";
import { bodies } from "@/content/bodies";
import { DOCS_NOTE, END_TO_END, METHOD, programmes } from "@/content/programmes";
import { LEVELS } from "@/content/levels";
import {
  COURSE_DATA,
  boardCourses,
  boardPath,
  findBoard,
  tx,
  type BoardDetail,
} from "@/content/courses";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { JsonLd, Sources, whatsappHref } from "@/components/site/ui";
import { checkedOnLabel } from "@/lib/content/publish";
import { Icon } from "@/components/v3/art";
import { Kicker, Title } from "./brand";
import { StickyWaContext } from "./StickyWaContext";
import { WaIcon } from "./sections";
import { FactItems, Sec, WaBtn, surfaces } from "./LevelPage";
import { T } from "./CoursePage";

export function BoardPage({ lang, board }: { lang: Lang; board: BoardDetail }) {
  const D = COURSE_DATA;
  const lb = D.labels;
  const x = EXEC[lang] as ExecCopy;
  const t = x.level;
  const s = siteCopy[lang];
  const L = (p: string) => localePath(lang, p);
  const level = LEVELS[board.level];
  const prog = programmes[board.programme];
  const body = bodies[board.body];
  const name = tx(board.name, lang);
  const path = boardPath(board);
  const wa = whatsappHref(
    tx(D.whatsappTextCourse, lang).replace("{course}", name),
  );
  const courses = boardCourses(board);

  const mentor = METHOD[2];
  const how = END_TO_END.filter((e) => e.id !== "next-step").flatMap((e) =>
    e.id === "classes"
      ? [
          { t: e.title[lang], b: e.body[lang] },
          { t: mentor.title[lang], b: mentor.body[lang] },
        ]
      : [{ t: e.title[lang], b: e.body[lang] }],
  );

  // The level page's FAQ; the NIOS-certificate question only on NIOS pages.
  const faq = level.faq
    .filter((f) => board.body === "nios" || !("exec" in f && f.exec === 0))
    .map((f) =>
      "exec" in f ? x.faq.items[f.exec] : { q: f.q[lang], a: f.a[lang] },
    )
    .filter((f) => f !== undefined);

  const siblings = board.siblings
    .map((slug) => findBoard(board.level, slug))
    .filter((b) => b !== undefined);
  const next = board.nextBoard
    ? findBoard("plus-two", board.nextBoard)
    : undefined;

  // Several courses at this board (NIOS Plus Two streams) are a choice to make here.
  // One course needs no section: the hero already names it and its duration.
  const choose = courses.length > 1;
  const single = courses.length === 1 ? courses[0] : undefined;

  const ids = [
    "hero",
    "who",
    ...(choose ? ["study"] : []),
    "eligibility",
    "how",
    "why",
    "faq",
    "related",
    "talk",
  ];
  const order = surfaces(level.hero, ids.length);
  const tone = Object.fromEntries(ids.map((id, i) => [id, order[i]])) as Record<
    string,
    (typeof order)[number]
  >;

  const crumbs = [
    { label: t.crumb, path: "/courses" },
    { label: level.name[lang], path: `/courses/${board.level}` },
    { label: name, path },
  ];
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description: prog.summary[lang],
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  const duration = courses[0]?.duration[lang];

  return (
    <div className="x-page x-lv-page x-cp-page">
      <JsonLd
        data={[
          breadcrumbJsonLd(lang, crumbs, s.breadcrumbHome),
          courseLd,
          faqJsonLd(faq),
        ]}
      />
      <StickyWaContext href={wa} />

      {/* 1. Hero */}
      <section
        className="x-sec x-lv x-lv-hero"
        data-surface={tone.hero}
        aria-labelledby="hero-title"
      >
        <div className="x-wrap">
          <nav aria-label="Breadcrumb" className="x-crumbs x-cp-crumbs">
            <ol>
              <li>
                <a href={L("/courses")}>{t.crumb}</a>
              </li>
              <li>
                <a href={L(`/courses/${board.level}`)}>{level.name[lang]}</a>
              </li>
              <li>
                <span aria-current="page">{name}</span>
              </li>
            </ol>
          </nav>
          <Kicker>{level.full[lang]}</Kicker>
          <Title
            as="h1"
            id="hero-title"
            a={name}
            hi={tx(lb.heroHi, lang)}
            className="x-lv-h1"
          />
          <p className="x-lead">{prog.summary[lang]}</p>
          {single?.note && (
            <p className="x-cp-card-note x-cp-hero-note">{single.note[lang]}</p>
          )}
          <ul
            className="x-cp-chips"
            aria-label={lang === "ml" ? "ബോർഡ്" : "Board"}
          >
            <li>{body.short}</li>
            {duration && <li>{duration}</li>}
          </ul>
          <div className="x-cta-row">
            <WaBtn href={wa}>
              <T v={lb.applyWa} lang={lang} />
            </WaBtn>
            <a
              className="x-btn x-btn-ghost x-btn-lg x-ripple"
              href={`tel:${PHONE_TEL}`}
            >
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

      {/* 2. Who it's for */}
      <Sec id="who" surface={tone.who}>
        <div className="x-head">
          <Kicker>{t.whoK}</Kicker>
          <Title id="who-title" a={t.whoH} hi={t.whoHi} />
        </div>
        <ul className="x-lv-points">
          {prog.whoFor.map((w) => (
            <li key={w.en}>
              <span className="x-lv-tick" aria-hidden="true">
                <Icon name="check" />
              </span>
              {w[lang]}
            </li>
          ))}
        </ul>
      </Sec>

      {/* 3. Choose your stream: only when the board offers more than one */}
      {choose && (
        <Sec id="study" surface={tone.study}>
          <div className="x-head">
            <Kicker>
              <T v={lb.streamK} lang={lang} />
            </Kicker>
            <Title
              id="study-title"
              a={tx(lb.streamH, lang)}
              hi={tx(lb.streamHi, lang)}
            />
          </div>
          <ul className="x-lv-courses">
            {courses.map((c) => {
              const cname = c.name[lang];
              return (
                <li key={c.name.en} className="x-lv-card">
                  <h3>{cname}</h3>
                  <p className="x-small">
                    {body.short} · {c.duration[lang]}
                  </p>
                  {c.note && <p className="x-cp-card-note">{c.note[lang]}</p>}
                  <a
                    className="x-lv-ask"
                    href={whatsappHref(
                      tx(D.whatsappText, lang)
                        .replace("{course}", cname)
                        .replace("{university}", body.short),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WaIcon /> {t.askCourse}
                  </a>
                </li>
              );
            })}
          </ul>
        </Sec>
      )}

      {/* 4. Eligibility: sourced rules, each with its date */}
      <Sec id="eligibility" surface={tone.eligibility}>
        <div className="x-head">
          <Kicker>{t.eligK}</Kicker>
          <Title id="eligibility-title" a={t.eligH} hi={t.eligHi} />
          <p className="x-lead">{t.eligSub}</p>
        </div>
        <ul className="x-lv-points">
          <FactItems facts={board.facts} lang={lang} />
        </ul>
        {board.documents && (
          <div className="x-lv-card x-lv-docs">
            <h3>{t.docsH}</h3>
            <ul>
              {board.documents.value.map((d) => (
                <li key={d.en}>
                  <T v={d} lang={lang} />
                </li>
              ))}
            </ul>
            <p className="x-small x-lv-src">
              {checkedOnLabel({ lastChecked: board.documents.checkedOn }, lang)} · <Sources urls={board.documents.sources} lang={lang} />
            </p>
            <p className="x-small">{DOCS_NOTE[lang]}</p>
          </div>
        )}
        {board.level === "plus-two" && (
          <p className="x-cp-note">
            <T v={D.plusTwoLine} lang={lang} />
          </p>
        )}
      </Sec>

      {/* 5. How it works */}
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

      {/* 8. Related: the next step, other boards at this level, the full programme */}
      <Sec id="related" surface={tone.related}>
        <div className="x-head">
          <Kicker>
            <T v={lb.relatedK} lang={lang} />
          </Kicker>
          <Title
            id="related-title"
            a={tx(lb.relatedH, lang)}
            hi={tx(lb.relatedHi, lang)}
          />
        </div>
        <ul className="x-lv-courses">
          {next ? (
            <li className="x-lv-card">
              <p className="x-small">
                <T v={lb.nextLevel} lang={lang} />
              </p>
              <h3>
                <a href={L(boardPath(next))} className="x-cp-link">
                  {tx(next.name, lang)}
                </a>
              </h3>
            </li>
          ) : (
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
          )}
          {siblings.map((b) => (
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
          <li className="x-lv-card">
            <p className="x-small">{body.short}</p>
            <h3>
              <a href={L(`/courses/${board.programme}`)} className="x-cp-link">
                {s.programmes[board.programme]}
              </a>
            </h3>
            <p className="x-small">
              <T v={lb.programmeLink} lang={lang} />
            </p>
          </li>
        </ul>
      </Sec>

      {/* 9. Closing CTA */}
      <Sec id="talk" surface={tone.talk} className="x-lv-end">
        <Title id="talk-title" a={tx(lb.endH, lang)} hi={tx(lb.endHi, lang)} />
        <p className="x-lead">{t.endSub}</p>
        <div className="x-cta-row">
          <a
            className="x-btn x-btn-primary x-btn-lg x-ripple"
            href={L("/free-demo-class")}
          >
            <span className="x-btn-label">{x.cta}</span>
            <span className="x-btn-icon" aria-hidden="true">
              <span>→</span>
            </span>
          </a>
          <a
            className="x-lv-ask"
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WaIcon /> {t.askCourse}
          </a>
        </div>
      </Sec>
    </div>
  );
}
