/**
 * Partners (spec v2 §3 trust, §8): the boards and universities whose
 * programmes we guide learners through, grouped by our relationship
 * (confirmed by the academy, 2026-12-06): authorised study centre for BOSSE
 * and Jamia Urdu, Aligarh; independent learner support for the rest.
 * Status wording is on /approvals-validity.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { BODY_IDS, bodies, type Relationship } from "@/content/bodies";
import { BodyCard } from "@/components/site/BodyCard";
import { JsonLd, PageHeader, Section } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Boards and universities we work with",
    meta: "Live to Smile Digital Academy is an authorised study centre for BOSSE and Jamia Urdu, Aligarh, and an independent learner-support provider for NIOS, IGNOU, Jain Online, Subharti University, SNGOU and the University of Calicut.",
    intro: "We are an authorised study centre for two boards, and an independent support provider for the others. Either way, the exam and the certificate always come from the board or university itself.",
    groups: { "study-centre": "Authorised study centre", support: "Independent learner support" } as Record<Relationship, string>,
    approvalsH: "What each approval covers",
    approvals: "Each board's and university's status, in its own words and with the official source:",
    approvalsLink: "Approvals and validity",
  },
  ml: {
    title: "ഞങ്ങൾ പ്രവർത്തിക്കുന്ന ബോർഡുകളും യൂണിവേഴ്സിറ്റികളും",
    meta: "BOSSE-യുടെയും ജാമിഅ ഉർദു, അലിഗഢിന്റെയും അംഗീകൃത പഠന കേന്ദ്രവും NIOS, IGNOU, ജെയിൻ ഓൺലൈൻ, സുഭാർതി യൂണിവേഴ്സിറ്റി, SNGOU, കാലിക്കറ്റ് സർവകലാശാല എന്നിവയ്ക്ക് സ്വതന്ത്ര പഠന സഹായ സ്ഥാപനവുമാണ് ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി.",
    intro: "രണ്ടു ബോർഡുകളുടെ അംഗീകൃത പഠന കേന്ദ്രവും മറ്റുള്ളവയ്ക്ക് സ്വതന്ത്ര പഠന സഹായ സ്ഥാപനവുമാണ് ഞങ്ങൾ. ഏതായാലും പരീക്ഷയും സർട്ടിഫിക്കറ്റും ബോർഡിൽ നിന്നോ യൂണിവേഴ്സിറ്റിയിൽ നിന്നോ ആണ്.",
    groups: { "study-centre": "അംഗീകൃത പഠന കേന്ദ്രം", support: "സ്വതന്ത്ര പഠന സഹായം" } as Record<Relationship, string>,
    approvalsH: "ഓരോ അംഗീകാരവും എന്തിനൊക്കെ",
    approvals: "ഓരോ ബോർഡിന്റെയും യൂണിവേഴ്സിറ്റിയുടെയും നില, അവരുടെ സ്വന്തം വാക്കുകളിൽ, ഔദ്യോഗിക ഉറവിടത്തോടെ:",
    approvalsLink: "അംഗീകാരവും സാധുതയും",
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
  const kinds: Relationship[] = ["study-centre", "support"];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      {kinds.map((k) => (
        <Section key={k} id={k} title={c.groups[k]}>
          <div className="x-body-grid">
            {BODY_IDS.filter((id) => bodies[id].relationship === k).map((id) => (
              <BodyCard key={id} id={id} lang={lang} showStatus={false} />
            ))}
          </div>
        </Section>
      ))}
      <Section id="approvals" title={c.approvalsH}>
        <p>
          {c.approvals} <a href={L("/approvals-validity")}>{c.approvalsLink}</a>
        </p>
      </Section>
    </>
  );
}
