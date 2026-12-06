/**
 * One study guide. Shows sources, reviewer and last-checked date (spec v2
 * §8). Drafts and outlines exist only in review builds; visitors get 404.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { localePath, type Lang } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { ARTICLES } from "@/content/articles";
import { findArticle, isPublished } from "@/content/blog";
import { CheckedOn, CtaRow, Draft, JsonLd, PageHeader, Section, Sources, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    guides: "Study guides",
    reviewed: "Reviewed by",
    sources: "Sources",
    outline: "Planned sections",
    noteMl: "",
    check: "Rules change. Before you act, a mentor checks what applies to you, free.",
    ask: "Check with a mentor",
    checker: "Book a free demo and guidance",
  },
  ml: {
    guides: "പഠന ഗൈഡുകൾ",
    reviewed: "പരിശോധിച്ചത്",
    sources: "ഉറവിടങ്ങൾ",
    outline: "ഉൾപ്പെടുത്തുന്ന ഭാഗങ്ങൾ",
    noteMl: "ഈ ഗൈഡിന്റെ മലയാളം പതിപ്പ് തയ്യാറാകുന്നു; ഇപ്പോൾ ഇംഗ്ലീഷിൽ.",
    check: "നിയമങ്ങൾ മാറാം. പ്രവർത്തിക്കും മുമ്പ് നിങ്ങൾക്ക് ബാധകമായത് ഒരു മെന്റർ സൗജന്യമായി പരിശോധിക്കും.",
    ask: "മെന്ററോട് ഉറപ്പാക്കാം",
    checker: "സൗജന്യ ഡെമോയും മാർഗനിർദേശവും",
  },
};

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const lang = await langOf(params);
  const { slug } = await params;
  const a = await findArticle(slug);
  if (!a) return {};
  const meta = pageMeta(lang, `/blog/${a.slug}`, a.title[lang], a.summary[lang]);
  return isPublished(a) ? meta : { ...meta, robots: { index: false, follow: false } };
}

function articleJsonLd(lang: Lang, a: NonNullable<Awaited<ReturnType<typeof findArticle>>>) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title[lang],
    description: a.summary[lang],
    inLanguage: lang === "ml" ? "ml-IN" : "en-IN",
    dateModified: a.lastChecked ?? undefined,
    author: a.reviewer ? { "@type": "Person", name: a.reviewer } : undefined,
    citation: a.sources,
  };
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const lang = await langOf(params);
  const { slug } = await params;
  const a = await findArticle(slug);
  if (!a) notFound();
  const c = C[lang];
  const crumbs = [
    { label: c.guides, path: "/blog" },
    { label: a.title[lang], path: `/blog/${a.slug}` },
  ];
  const published = isPublished(a);

  const content = (
    <>
      {lang === "ml" && a.body.length > 0 && <p className="muted">{c.noteMl}</p>}
      {a.body.length > 0 ? (
        <div className="prose" lang="en">
          {a.body.filter((b) => b.p).map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <h2>{c.outline}</h2>
          <ul lang="en">
            {a.outline.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </>
      )}
    </>
  );

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome), ...(published ? [articleJsonLd(lang, a)] : [])]} />
      <PageHeader lang={lang} title={a.title[lang]} intro={<p>{a.summary[lang]}</p>} crumbs={crumbs} />
      <Section>
        {published ? content : <Draft lang={lang} note={`${a.status} · needs a named reviewer and date (G16)`}>{content}</Draft>}
        <p className="small muted" style={{ marginTop: "1.5rem" }}>
          {a.reviewer && (
            <>
              {c.reviewed} {a.reviewer} ·{" "}
            </>
          )}
          <CheckedOn date={a.lastChecked} lang={lang} />
        </p>
        {a.sources.length > 0 && (
          <p className="small">
            {c.sources}: <Sources urls={a.sources} lang={lang} />
          </p>
        )}
      </Section>
      <Section>
        <p>{c.check}</p>
        <CtaRow>
          <a className="btn btn-primary" href={localePath(lang, "/free-demo-class")}>
            {c.checker}
          </a>
          <WhatsAppButton lang={lang} text={`Hello, I read "${a.title.en}" and have a question.`} label={c.ask} />
        </CtaRow>
      </Section>
    </>
  );
}
