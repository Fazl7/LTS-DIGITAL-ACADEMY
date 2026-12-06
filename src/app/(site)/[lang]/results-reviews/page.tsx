/**
 * Results and stories (spec v2 §2, §3 "Credibility"). Totals with their
 * source and date; results posters by exam session; convocation photos by
 * year; learner stories. Public reviews stay hidden until the academy has a
 * Google Business profile (academy decision, 2026-12-06). Batch-wise pass
 * figures appear only when content/results.json has sourced rows.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getPhotos, getResults, getStories, getStudentCount } from "@/lib/trust";
import { LEARNER_TYPES, LEARNER_TYPE_LABEL, type LearnerType, type Photo } from "@/lib/trust/types";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { Gallery, StoryGrid } from "@/components/site/proof";
import { CheckedOn, Gap, JsonLd, PageHeader, Section } from "@/components/site/ui";
import { newestFirst } from "@/components/x/sections";
import { ACADEMY_FACTS } from "@/content/academy";

const C = {
  en: {
    title: "Results and stories",
    meta: "Live to Smile Digital Academy results: learners and graduates since 2020, results posters by exam session, convocation photos and learner stories.",
    intro: "Numbers with their source and date, results as we announced them to our learners, and the people behind them.",
    totalsH: "Since 2020",
    learners: "learners have studied with us",
    graduates: "have graduated",
    convocations: "convocations held, in Kerala and the UAE",
    passRate: "pass rate across batches",
    source: "Source: academy admission and result records",
    resultsH: "Results, by exam session",
    resultsIntro: "Results posters we shared with our learners after each exam session. Every learner on them passed that session.",
    batchH: "Pass figures by batch",
    th: ["Exam session", "Programme", "Batch", "Passed", "Checked"],
    passedOf: (p: number, a: number) => `${p} of ${a} who sat the exam`,
    storiesH: "Stories",
    all: "All",
    convocationH: "Convocations",
  },
  ml: {
    title: "റിസൾട്ടുകളും അനുഭവങ്ങളും",
    meta: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമിയുടെ റിസൾട്ടുകൾ: 2020 മുതലുള്ള പഠിതാക്കളും ബിരുദധാരികളും, പരീക്ഷ തിരിച്ചുള്ള റിസൾട്ട് പോസ്റ്ററുകൾ, കോൺവൊക്കേഷൻ ഫോട്ടോകൾ, അനുഭവങ്ങൾ.",
    intro: "ഉറവിടവും തീയതിയും സഹിതമുള്ള സംഖ്യകൾ, പഠിതാക്കളെ അറിയിച്ച അതേ രൂപത്തിൽ റിസൾട്ടുകൾ, അവയ്ക്കു പിന്നിലെ മനുഷ്യർ.",
    totalsH: "2020 മുതൽ",
    learners: "പേർ ഞങ്ങളോടൊപ്പം പഠിച്ചു",
    graduates: "പേർ പഠനം പൂർത്തിയാക്കി",
    convocations: "കോൺവൊക്കേഷനുകൾ, കേരളത്തിലും UAE-യിലുമായി",
    passRate: "ബാച്ചുകളിലുടനീളം വിജയശതമാനം",
    source: "ഉറവിടം: അക്കാദമിയുടെ അഡ്മിഷൻ, റിസൾട്ട് രേഖകൾ",
    resultsH: "പരീക്ഷ തിരിച്ചുള്ള റിസൾട്ടുകൾ",
    resultsIntro: "ഓരോ പരീക്ഷയ്ക്കും ശേഷം പഠിതാക്കളുമായി പങ്കുവെച്ച റിസൾട്ട് പോസ്റ്ററുകൾ. അവയിലുള്ള എല്ലാവരും ആ പരീക്ഷ ജയിച്ചവരാണ്.",
    batchH: "ബാച്ച് തിരിച്ചുള്ള വിജയം",
    th: ["പരീക്ഷ", "കോഴ്സ്", "ബാച്ച്", "ജയിച്ചവർ", "പരിശോധിച്ചത്"],
    passedOf: (p: number, a: number) => `പരീക്ഷ എഴുതിയ ${a} പേരിൽ ${p} പേർ`,
    storiesH: "അനുഭവങ്ങൾ",
    all: "എല്ലാം",
    convocationH: "കോൺവൊക്കേഷനുകൾ",
  },
};

const byYear = (photos: Photo[]) => {
  const sorted = newestFirst(photos);
  const years = [...new Set(sorted.map((p) => p.year))];
  return years.map((y) => ({ year: y, photos: sorted.filter((p) => p.year === y) }));
};

export async function generateMetadata({ params }: PageProps<"/[lang]/results-reviews">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/results-reviews", C[lang].title, C[lang].meta);
}

export default async function ResultsReviews({ params, searchParams }: PageProps<"/[lang]/results-reviews">) {
  const lang = await langOf(params);
  const sp = await searchParams;
  const c = C[lang];
  const s = siteCopy[lang];
  const loc = lang === "ml" ? "ml-IN" : "en-IN";
  const type = (LEARNER_TYPES as readonly string[]).includes(String(sp.type)) ? (sp.type as LearnerType) : null;
  const count = getStudentCount();
  const results = getResults().sort((a, b) => b.asOf.localeCompare(a.asOf));
  const stories = getStories();
  const shown = type ? stories.filter((x) => x.learnerType === type) : stories;
  const convo = getPhotos("convocation").concat(getPhotos("graduation"));
  const posters = byYear(getPhotos("result"));
  const prog = (slug: string) => (s.programmes as Record<string, string>)[slug] ?? slug;
  const crumbs = [{ label: c.title, path: "/results-reviews" }];
  const base = localePath(lang, "/results-reviews");

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, s.breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      {count && (
        <Section id="totals" title={c.totalsH}>
          <ul className="x-totals">
            <li>
              <b>{count.count.toLocaleString(loc)}+</b> {c.learners}
            </li>
            {count.graduates ? (
              <li>
                <b>{count.graduates.toLocaleString(loc)}+</b> {c.graduates}
              </li>
            ) : null}
            <li>
              <b>{ACADEMY_FACTS.convocations}</b> {c.convocations}
            </li>
            <li>
              <b>~{ACADEMY_FACTS.passRatePercent}%</b> {c.passRate}
            </li>
          </ul>
          <p className="small muted">
            {c.source} · <CheckedOn date={count.asOf} lang={lang} />
          </p>
        </Section>
      )}

      <Section id="results" title={c.resultsH} intro={<p>{c.resultsIntro}</p>}>
        {posters.length ? (
          posters.map(({ year, photos }) => (
            <div key={String(year)}>
              {year && <h3 style={{ marginTop: "1.25rem" }}>{year}</h3>}
              <Gallery photos={photos} lang={lang} />
            </div>
          ))
        ) : (
          <Gap id="G03" label="Results posters" />
        )}
      </Section>

      {results.length ? (
        <Section id="batches" title={c.batchH}>
          <div className="table-wrap" tabIndex={0} role="region" aria-label={c.batchH}>
            <table className="table">
              <thead>
                <tr>
                  {c.th.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.id}>
                    <td>{r.examSession}</td>
                    <td>{prog(r.programme)}</td>
                    <td>{r.batch}</td>
                    <td>{c.passedOf(r.passed, r.appeared)}</td>
                    <td>
                      <CheckedOn date={r.asOf} lang={lang} />
                      <br />
                      <span className="muted small">{r.source}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : (
        <Gap slot="results" />
      )}

      <Section id="convocation" title={c.convocationH}>
        {convo.length ? (
          byYear(convo).map(({ year, photos }) => (
            <div key={String(year)}>
              {year && <h3 style={{ marginTop: "1.25rem" }}>{year}</h3>}
              <Gallery photos={photos} lang={lang} />
            </div>
          ))
        ) : (
          <Gap slot="convocation-any" />
        )}
      </Section>

      <Section id="stories" title={c.storiesH}>
        {stories.length > 0 && (
          <nav className="filter-row" aria-label={c.storiesH}>
            <a className="chip-link" href={`${base}#stories`} aria-current={type === null ? "true" : undefined}>
              {c.all}
            </a>
            {LEARNER_TYPES.filter((t) => stories.some((x) => x.learnerType === t)).map((t) => (
              <a key={t} className="chip-link" href={`${base}?type=${t}#stories`} aria-current={type === t ? "true" : undefined}>
                {LEARNER_TYPE_LABEL[t][lang]}
              </a>
            ))}
          </nav>
        )}
        {stories.length === 0 && <Gap slot="stories" />}
        <StoryGrid stories={shown} lang={lang} />
      </Section>
    </>
  );
}
