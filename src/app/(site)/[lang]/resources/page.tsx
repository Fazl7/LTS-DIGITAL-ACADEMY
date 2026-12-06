/**
 * Resources (spec v2 §5 "Library", §6): papers, TMA guides, templates,
 * brochures. Dated and sourced, from content/resources.json. The brochure is
 * a direct download with a page-by-page preview (academy decision,
 * 2026-12-06); preview images are in public/images/brochure/.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getResources } from "@/lib/trust";
import type { Resource } from "@/lib/trust/types";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { Card, CardGrid, CheckedOn, Gap, JsonLd, PageHeader, Section, Sources } from "@/components/site/ui";

export const revalidate = 3600;

const KINDS: Resource["kind"][] = ["brochure", "tma-guide", "previous-paper", "template", "guide"];
const BROCHURE_PAGES = [1, 2, 3, 4, 5, 6, 7, 8];
const C = {
  en: {
    title: "Resources",
    meta: "NIOS TMA guides, previous papers, templates and study guides, each dated and linked to its official source.",
    intro: "Free study material. Every file shows where it comes from and when we last checked it.",
    kinds: { "tma-guide": "TMA guides", "previous-paper": "Previous papers", template: "Templates", guide: "Study guides", brochure: "Brochure" } as Record<Resource["kind"], string>,
    open: "Open",
    download: "Download the brochure (PDF)",
    openPdf: "Open in a new tab",
    size: "PDF, about 18 MB. On mobile data? Look through the pages below first.",
    preview: "Preview, page by page",
    page: (n: number) => `Page ${n}`,
    pageAlt: (n: number) => `Online degree brochure, page ${n} of 8`,
    empty: "Resources appear here once the team adds and checks them.",
    articles: "Study guides and articles",
    articlesLink: "Read the study guides",
    dates: "Exam dates and notices",
    datesLink: "See notices",
  },
  ml: {
    title: "പഠന സഹായികൾ",
    meta: "NIOS TMA ഗൈഡുകൾ, മുൻ ചോദ്യപേപ്പറുകൾ, ടെംപ്ലേറ്റുകൾ, പഠന ഗൈഡുകൾ; തീയതിയും ഔദ്യോഗിക ഉറവിടവും സഹിതം.",
    intro: "സൗജന്യ പഠന സാമഗ്രികൾ. ഓരോ ഫയലും എവിടെ നിന്ന്, അവസാനം എപ്പോൾ പരിശോധിച്ചു എന്നതോടെ.",
    kinds: { "tma-guide": "TMA ഗൈഡുകൾ", "previous-paper": "മുൻ ചോദ്യപേപ്പറുകൾ", template: "ടെംപ്ലേറ്റുകൾ", guide: "പഠന ഗൈഡുകൾ", brochure: "ബ്രോഷർ" } as Record<Resource["kind"], string>,
    open: "തുറക്കാം",
    download: "ബ്രോഷർ ഡൗൺലോഡ് ചെയ്യാം (PDF)",
    openPdf: "പുതിയ ടാബിൽ തുറക്കാം",
    size: "PDF, ഏകദേശം 18 MB. മൊബൈൽ ഡാറ്റയിലാണോ? താഴെയുള്ള പേജുകൾ ആദ്യം നോക്കൂ.",
    preview: "ഓരോ പേജായി കാണാം",
    page: (n: number) => `പേജ് ${n}`,
    pageAlt: (n: number) => `ഓൺലൈൻ ഡിഗ്രി ബ്രോഷർ, 8-ൽ ${n}-ാം പേജ്`,
    empty: "ടീം ചേർത്ത് പരിശോധിച്ചാൽ സാമഗ്രികൾ ഇവിടെ കാണാം.",
    articles: "പഠന ഗൈഡുകളും ലേഖനങ്ങളും",
    articlesLink: "പഠന ഗൈഡുകൾ വായിക്കാം",
    dates: "പരീക്ഷാ തീയതികളും അറിയിപ്പുകളും",
    datesLink: "അറിയിപ്പുകൾ കാണാം",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/resources">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/resources", C[lang].title, C[lang].meta);
}

export default async function Resources({ params }: PageProps<"/[lang]/resources">) {
  const lang = await langOf(params);
  const c = C[lang];
  const L = (p: string) => localePath(lang, p);
  const all = getResources();
  const crumbs = [{ label: c.title, path: "/resources" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      {all.length === 0 && (
        <Section>
          <Gap slot="resources">
            {c.empty}
          </Gap>
        </Section>
      )}
      {KINDS.map((k) => {
        const items = all.filter((r) => r.kind === k);
        if (!items.length) return null;
        return (
          <Section key={k} id={k} title={c.kinds[k]}>
            {k === "brochure" ? (
              items.map((r) => (
                <div key={r.id} style={{ marginTop: "1rem" }}>
                  <h3>{r.title[lang]}</h3>
                  <p className="actions">
                    <a className="x-btn x-btn-primary" href={r.url} download>
                      <span className="x-btn-label">{c.download}</span>
                    </a>
                    <a className="x-btn x-btn-ghost" href={r.url} target="_blank" rel="noopener">
                      <span className="x-btn-label">{c.openPdf}</span>
                    </a>
                  </p>
                  <p className="small muted">{c.size}</p>
                  <h4 style={{ marginTop: "1.25rem" }}>{c.preview}</h4>
                  <ol className="x-brochure" aria-label={c.preview}>
                    {BROCHURE_PAGES.map((n) => (
                      <li key={n}>
                        <a href={`/images/brochure/page-${n}.webp`} target="_blank" rel="noopener">
                          <img src={`/images/brochure/page-${n}-thumb.webp`} width={360} height={509} alt={c.pageAlt(n)} loading="lazy" decoding="async" />
                          <span>{c.page(n)}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              ))
            ) : (
              <CardGrid>
                {items.map((r) => (
                  <Card
                    key={r.id}
                    title={r.title[lang]}
                    footer={
                      <>
                        <CheckedOn date={r.checkedOn} lang={lang} /> · <Sources urls={[r.source]} lang={lang} />
                      </>
                    }
                  >
                    <p>
                      <a href={r.url} rel="noopener noreferrer">
                        {c.open}
                      </a>
                    </p>
                  </Card>
                ))}
              </CardGrid>
            )}
          </Section>
        );
      })}
      <Section id="more" title={c.articles}>
        <p>
          <a href={L("/blog")}>{c.articlesLink}</a> · <a href={L("/notifications")}>{c.datesLink}</a>
        </p>
      </Section>
    </>
  );
}
