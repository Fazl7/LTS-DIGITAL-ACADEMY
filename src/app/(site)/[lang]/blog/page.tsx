/**
 * Study guides (spec v2 §8 content engine). Visitors see only published
 * articles (named reviewer + date); review builds also show drafts and
 * outlines, marked.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { PILLARS, isPublished, visibleArticles } from "@/content/blog";
import { Card, CardGrid, CheckedOn, Gap, JsonLd, PageHeader, Section, WhatsAppButton, CtaRow } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Study guides",
    meta: "Plain-language guides to NIOS, IGNOU and online degrees for learners in Kerala and the Gulf. Each guide is checked against official sources and dated.",
    intro: "Plain-language guides, each checked against the official source and dated. Rules change: a mentor confirms what applies to you.",
    empty: "Guides appear here once a mentor has reviewed and dated them.",
    status: { outline: "Outline", draft: "Draft (not reviewed)", published: "" },
    read: "Read",
    ask: "Ask a mentor instead",
  },
  ml: {
    title: "പഠന ഗൈഡുകൾ",
    meta: "കേരളത്തിലും ഗൾഫിലുമുള്ള പഠിതാക്കൾക്ക് NIOS, IGNOU, ഓൺലൈൻ ഡിഗ്രി എന്നിവയെക്കുറിച്ചുള്ള ലളിതമായ ഗൈഡുകൾ. ഓരോന്നും ഔദ്യോഗിക ഉറവിടവുമായി ഒത്തുനോക്കി തീയതി ചേർത്തത്.",
    intro: "ലളിതമായ ഗൈഡുകൾ, ഓരോന്നും ഔദ്യോഗിക ഉറവിടവുമായി ഒത്തുനോക്കിയത്. നിയമങ്ങൾ മാറാം: നിങ്ങൾക്ക് ബാധകമായത് ഒരു മെന്റർ ഉറപ്പാക്കും.",
    empty: "ഒരു മെന്റർ പരിശോധിച്ച് തീയതി ചേർത്താൽ ഗൈഡുകൾ ഇവിടെ കാണാം.",
    status: { outline: "രൂപരേഖ", draft: "ഡ്രാഫ്റ്റ് (പരിശോധിച്ചിട്ടില്ല)", published: "" },
    read: "വായിക്കാം",
    ask: "മെന്ററോട് ചോദിക്കാം",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/blog", C[lang].title, C[lang].meta);
}

export default async function Blog({ params }: PageProps<"/[lang]/blog">) {
  const lang = await langOf(params);
  const c = C[lang];
  const list = await visibleArticles();
  const crumbs = [{ label: c.title, path: "/blog" }];
  const pillars = Object.keys(PILLARS) as (keyof typeof PILLARS)[];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      {!list.some(isPublished) && (
        <Section>
          <Gap id="G16" label="Article review: a named mentor reviews and dates each guide before it is published">
            {c.empty}
          </Gap>
        </Section>
      )}
      {pillars.map((p) => {
        const items = list.filter((a) => a.pillar === p);
        if (!items.length) return null;
        return (
          <Section key={p} id={p} title={PILLARS[p][lang]}>
            <CardGrid>
              {items.map((a) => (
                <Card
                  key={a.slug}
                  title={a.title[lang]}
                  href={localePath(lang, `/blog/${a.slug}`)}
                  footer={isPublished(a) ? <CheckedOn date={a.lastChecked} lang={lang} /> : <span className="draft-tag">{c.status[a.status]}</span>}
                >
                  <p>{a.summary[lang]}</p>
                </Card>
              ))}
            </CardGrid>
          </Section>
        );
      })}
      <Section>
        <CtaRow>
          <WhatsAppButton lang={lang} label={c.ask} />
        </CtaRow>
      </Section>
    </>
  );
}
