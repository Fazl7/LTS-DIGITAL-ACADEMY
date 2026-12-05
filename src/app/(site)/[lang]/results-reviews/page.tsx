/**
 * Results & reviews (spec v2 §2, §3 "Credibility"): batch-wise results,
 * each dated and sourced, never a bare percentage; verified public ratings;
 * consented stories, filterable by learner type; convocation gallery.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getPhotos, getResults, getReviewSources, getStories } from "@/lib/trust";
import { LEARNER_TYPES, LEARNER_TYPE_LABEL, type LearnerType } from "@/lib/trust/types";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { Gallery, StoryGrid } from "@/components/site/proof";
import { CheckedOn, Gap, JsonLd, PageHeader, Section } from "@/components/site/ui";

const C = {
  en: {
    title: "Results and reviews",
    meta: "Batch-wise exam results with dates and sources, public reviews, and stories our learners agreed to share.",
    intro: "Only numbers we can show you the source for, and only stories people agreed to share.",
    resultsH: "Exam results by batch",
    resultsEmpty: "Batch-wise pass figures with exam session and source",
    th: ["Exam session", "Programme", "Batch", "Passed", "Checked"],
    passedOf: (p: number, a: number) => `${p} of ${a} who sat the exam`,
    reviewsH: "Public reviews",
    reviewsEmpty: "Google review link, rating and count",
    rating: (r: number, c: number, p: string) => `${r.toFixed(1)} out of 5, from ${c} reviews on ${p}`,
    storiesH: "Stories",
    all: "All",
    storiesEmpty: "Stories appear here once each learner has given written consent.",
    convocationH: "Convocation and graduation",
    convocationEmpty: "Convocation and graduation photos with consent",
  },
  ml: {
    title: "റിസൾട്ടുകളും അഭിപ്രായങ്ങളും",
    meta: "തീയതിയും ഉറവിടവും സഹിതം ബാച്ച് തിരിച്ചുള്ള റിസൾട്ടുകൾ, പൊതു അഭിപ്രായങ്ങൾ, പഠിതാക്കൾ പങ്കുവെക്കാൻ സമ്മതിച്ച അനുഭവങ്ങൾ.",
    intro: "ഉറവിടം കാണിക്കാൻ കഴിയുന്ന സംഖ്യകൾ മാത്രം, പങ്കുവെക്കാൻ സമ്മതിച്ച അനുഭവങ്ങൾ മാത്രം.",
    resultsH: "ബാച്ച് തിരിച്ചുള്ള റിസൾട്ടുകൾ",
    resultsEmpty: "Batch-wise pass figures with exam session and source",
    th: ["പരീക്ഷ", "കോഴ്സ്", "ബാച്ച്", "ജയിച്ചവർ", "പരിശോധിച്ചത്"],
    passedOf: (p: number, a: number) => `പരീക്ഷ എഴുതിയ ${a} പേരിൽ ${p} പേർ`,
    reviewsH: "പൊതു അഭിപ്രായങ്ങൾ",
    reviewsEmpty: "Google review link, rating and count",
    rating: (r: number, c: number, p: string) => `${p}-ൽ ${c} അഭിപ്രായങ്ങളിൽ നിന്ന് 5-ൽ ${r.toFixed(1)}`,
    storiesH: "അനുഭവങ്ങൾ",
    all: "എല്ലാം",
    storiesEmpty: "ഓരോ പഠിതാവും രേഖാമൂലം സമ്മതം നൽകിയാൽ അനുഭവങ്ങൾ ഇവിടെ കാണാം.",
    convocationH: "കോൺവൊക്കേഷനും ബിരുദദാനവും",
    convocationEmpty: "Convocation and graduation photos with consent",
  },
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
  const type = (LEARNER_TYPES as readonly string[]).includes(String(sp.type)) ? (sp.type as LearnerType) : null;
  const results = getResults().sort((a, b) => b.asOf.localeCompare(a.asOf));
  const reviews = getReviewSources();
  const stories = getStories();
  const shown = type ? stories.filter((x) => x.learnerType === type) : stories;
  const photos = getPhotos("convocation").concat(getPhotos("graduation")).sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  const years = [...new Set(photos.map((p) => p.year))];
  const prog = (slug: string) => (s.programmes as Record<string, string>)[slug] ?? slug;
  const crumbs = [{ label: c.title, path: "/results-reviews" }];
  const base = localePath(lang, "/results-reviews");

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, s.breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      <Section id="results" title={c.resultsH}>
        {results.length ? (
          <div className="table-wrap">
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
        ) : (
          <Gap id="G03" label={c.resultsEmpty} />
        )}
      </Section>

      <Section id="reviews" title={c.reviewsH}>
        {reviews.length ? (
          <ul className="stack">
            {reviews.map((r) => (
              <li key={r.url}>
                <a href={r.url} rel="noopener noreferrer">
                  {c.rating(r.rating, r.count, r.platform)}
                </a>{" "}
                · <CheckedOn date={r.asOf} lang={lang} />
              </li>
            ))}
          </ul>
        ) : (
          <Gap id="G03" label={c.reviewsEmpty} />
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
        {stories.length === 0 && <Gap id="G04" label="Student stories with written consent">{c.storiesEmpty}</Gap>}
        <StoryGrid stories={shown} lang={lang} />
      </Section>

      <Section id="convocation" title={c.convocationH}>
        {photos.length ? (
          years.map((y) => (
            <div key={String(y)}>
              {y && <h3 style={{ marginTop: "1.25rem" }}>{y}</h3>}
              <Gallery photos={photos.filter((p) => p.year === y)} lang={lang} />
            </div>
          ))
        ) : (
          <Gap id="G04" label={c.convocationEmpty} />
        )}
      </Section>
    </>
  );
}
