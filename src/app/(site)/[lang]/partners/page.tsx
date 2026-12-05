/**
 * Partners (spec v2 §3 trust, §8): the boards and universities whose
 * programmes we teach, each with the official source. Status wording lives
 * only on /approvals-validity; logos only with written permission (G05).
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { PROGRAMME_SLUGS, programmes } from "@/content/programmes";
import { Card, CardGrid, Gap, JsonLd, PageHeader, Section, Sources } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Boards and universities we work with",
    meta: "The boards and universities whose programmes Live to Smile Digital Academy teaches, with links to their official websites.",
    intro: "We prepare learners for programmes run by these boards and universities. The certificate comes from them, not from us.",
    official: "Official website",
    officialGap: "Official website link",
    programmes: "Programmes",
    approvalsH: "What each approval covers",
    approvals: "Read the approval and validity page, worded exactly as the official documents say.",
    approvalsLink: "Approvals and validity",
    logoGap: "Logos (only with written permission from each board or university)",
  },
  ml: {
    title: "ഞങ്ങൾ പ്രവർത്തിക്കുന്ന ബോർഡുകളും യൂണിവേഴ്സിറ്റികളും",
    meta: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി പഠിപ്പിക്കുന്ന കോഴ്സുകൾ നടത്തുന്ന ബോർഡുകളും യൂണിവേഴ്സിറ്റികളും, ഔദ്യോഗിക വെബ്സൈറ്റ് ലിങ്കുകളോടെ.",
    intro: "ഈ ബോർഡുകളും യൂണിവേഴ്സിറ്റികളും നടത്തുന്ന കോഴ്സുകൾക്കാണ് ഞങ്ങൾ പഠിതാക്കളെ തയ്യാറാക്കുന്നത്. സർട്ടിഫിക്കറ്റ് നൽകുന്നത് അവരാണ്, ഞങ്ങളല്ല.",
    official: "ഔദ്യോഗിക വെബ്സൈറ്റ്",
    officialGap: "Official website link",
    programmes: "കോഴ്സുകൾ",
    approvalsH: "ഓരോ അംഗീകാരവും എന്തിനൊക്കെ",
    approvals: "ഔദ്യോഗിക രേഖകളിലെ അതേ വാക്കുകളിൽ, അംഗീകാരവും സാധുതയും എന്ന പേജ് വായിക്കുക.",
    approvalsLink: "അംഗീകാരവും സാധുതയും",
    logoGap: "Logos (only with written permission from each board or university)",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/partners">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/partners", C[lang].title, C[lang].meta);
}

export default async function Partners({ params }: PageProps<"/[lang]/partners">) {
  const lang = await langOf(params);
  const c = C[lang];
  const L = (p: string) => localePath(lang, p);
  const crumbs = [{ label: c.title, path: "/partners" }];

  // Group programmes by provider (NIOS has two programmes).
  const groups = new Map<string, (typeof programmes)[keyof typeof programmes][]>();
  for (const slug of PROGRAMME_SLUGS) {
    const p = programmes[slug];
    const key = p.provider.en;
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section>
        <p className="small">
          <Gap id="G05" label={c.logoGap} />
        </p>
        <CardGrid>
          {[...groups.values()].map((ps) => {
            const first = ps[0];
            const official = [...new Set(ps.flatMap((p) => p.official))];
            return (
              <Card
                key={first.provider.en}
                title={first.provider[lang]}
                footer={
                  <>
                    {c.official}: {official.length ? <Sources urls={official} lang={lang} /> : <Gap id="G05" label={c.officialGap} />}
                  </>
                }
              >
                <p className="small muted">{c.programmes}</p>
                <ul>
                  {ps.map((p) => (
                    <li key={p.slug}>
                      <a href={L(`/courses/${p.slug}`)}>{p.name[lang]}</a>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </CardGrid>
      </Section>
      <Section id="approvals" title={c.approvalsH}>
        <p>
          {c.approvals} <a href={L("/approvals-validity")}>{c.approvalsLink}</a>
        </p>
      </Section>
    </>
  );
}
