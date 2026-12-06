/**
 * Approvals and validity (spec v2 rule 4, §3 "University", "Authority").
 * The page that states each body's status: in the body's own words, with
 * the official source and the date checked, plus our exact relationship
 * (authorised study centre for BOSSE and Jamia Urdu; independent support
 * for the rest). Data: src/content/bodies.ts.
 */
import type { Metadata } from "next";
import { BODY_IDS } from "@/content/bodies";
import { BodyCard } from "@/components/site/BodyCard";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { JsonLd, PageHeader, Section, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Approvals and validity",
    meta: "What each board and university's approval covers, worded exactly as the official documents say, with links to check it yourself.",
    intro: "Before you join any course, check that it is recognised for what you need it for. This page shows each board and university's status exactly as their official documents word it, with a link so you can check it yourself.",
    status: "Each board and university, and how we work with it",
    official: "Official website",
    askWa: "Hello, can you show me the official approval document for my course?",
    ask: "Ask for the document",
    checkH: "Check it yourself",
    check: [
      "Open the board or university's own website (links above), not a copy.",
      "For online and distance degrees, check the university and the exact programme on the regulator's list for the year you join.",
      "If you need the certificate for a job, a government exam or a Gulf attestation, ask that office what they accept before you join. We will help you ask.",
    ],
    regulators: "Regulators",
    reviewH: "How this page is kept accurate",
    review: "Every status line is copied from the board's or university's own website or prospectus, with the link and the date we checked it. We re-check them each admission season. If you see a difference, the official website is right: tell us and we will correct this page.",
  },
  ml: {
    title: "അംഗീകാരങ്ങളും സാധുതയും",
    meta: "ഓരോ ബോർഡിന്റെയും യൂണിവേഴ്സിറ്റിയുടെയും അംഗീകാരം എന്തിനൊക്കെ ബാധകമാണ്, ഔദ്യോഗിക രേഖകളിലുള്ളതുപോലെ, സ്വയം പരിശോധിക്കാനുള്ള ലിങ്കുകളോടെ.",
    intro: "ഏത് കോഴ്സിൽ ചേരുന്നതിനു മുമ്പും, നിങ്ങളുടെ ആവശ്യത്തിന് അത് അംഗീകരിക്കപ്പെട്ടതാണോ എന്ന് ഉറപ്പാക്കുക. ഓരോ ബോർഡിന്റെയും യൂണിവേഴ്സിറ്റിയുടെയും നില ഔദ്യോഗിക രേഖകളിലുള്ള അതേ വാക്കുകളിൽ ഈ പേജിൽ, സ്വയം പരിശോധിക്കാനുള്ള ലിങ്കോടെ.",
    status: "ഓരോ ബോർഡും യൂണിവേഴ്സിറ്റിയും, ഞങ്ങളുടെ ബന്ധവും",
    official: "ഔദ്യോഗിക വെബ്സൈറ്റ്",
    askWa: "നമസ്കാരം, എന്റെ കോഴ്സിന്റെ ഔദ്യോഗിക അംഗീകാര രേഖ കാണിക്കാമോ?",
    ask: "രേഖ ചോദിക്കാം",
    checkH: "സ്വയം പരിശോധിക്കാം",
    check: [
      "ബോർഡിന്റെയോ യൂണിവേഴ്സിറ്റിയുടെയോ സ്വന്തം വെബ്സൈറ്റ് തുറക്കുക (മുകളിലെ ലിങ്കുകൾ), പകർപ്പുകളല്ല.",
      "ഓൺലൈൻ, ഡിസ്റ്റൻസ് ഡിഗ്രികൾക്ക്, നിങ്ങൾ ചേരുന്ന വർഷത്തെ റെഗുലേറ്ററുടെ പട്ടികയിൽ യൂണിവേഴ്സിറ്റിയും കൃത്യമായ കോഴ്സും ഉണ്ടോ എന്ന് നോക്കുക.",
      "ജോലിക്കോ സർക്കാർ പരീക്ഷയ്ക്കോ ഗൾഫ് അറ്റസ്റ്റേഷനോ സർട്ടിഫിക്കറ്റ് വേണമെങ്കിൽ, ചേരുന്നതിനു മുമ്പ് ആ ഓഫീസിനോട് അവർ എന്ത് സ്വീകരിക്കും എന്ന് ചോദിക്കുക. ചോദിക്കാൻ ഞങ്ങൾ സഹായിക്കാം.",
    ],
    regulators: "റെഗുലേറ്റർമാർ",
    reviewH: "ഈ പേജ് എങ്ങനെ കൃത്യമായി സൂക്ഷിക്കുന്നു",
    review: "ഓരോ വരിയും ബോർഡിന്റെയോ യൂണിവേഴ്സിറ്റിയുടെയോ സ്വന്തം വെബ്സൈറ്റിൽ നിന്നോ പ്രോസ്പെക്ടസിൽ നിന്നോ, ലിങ്കും പരിശോധിച്ച തീയതിയും സഹിതം എടുത്തതാണ്. ഓരോ അഡ്മിഷൻ സീസണിലും വീണ്ടും പരിശോധിക്കും. വ്യത്യാസം കണ്ടാൽ ഔദ്യോഗിക വെബ്സൈറ്റാണ് ശരി: ഞങ്ങളെ അറിയിക്കൂ, തിരുത്താം.",
  },
};

// Regulators named in spec v2 rule 4. Links are the regulators' own sites.
const REGULATORS = [
  { name: "UGC-DEB (University Grants Commission, Distance Education Bureau)", url: "https://deb.ugc.ac.in/" },
  { name: "NAAC (National Assessment and Accreditation Council)", url: "https://www.naac.gov.in/" },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/approvals-validity">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/approvals-validity", C[lang].title, C[lang].meta);
}

export default async function Approvals({ params }: PageProps<"/[lang]/approvals-validity">) {
  const lang = await langOf(params);
  const c = C[lang];
  const crumbs = [{ label: c.title, path: "/approvals-validity" }];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      <Section id="bodies" title={c.status}>
        <div className="x-body-grid">
          {BODY_IDS.map((id) => (
            <BodyCard key={id} id={id} lang={lang} />
          ))}
        </div>
        <div className="actions" style={{ marginTop: "1.25rem" }}>
          <WhatsAppButton lang={lang} label={c.ask} text={c.askWa} />
        </div>
      </Section>

      <Section id="check" title={c.checkH}>
        <ol className="prose" style={{ listStyle: "decimal", paddingLeft: "1.25rem" }}>
          {c.check.map((x) => (
            <li key={x.slice(0, 16)}>{x}</li>
          ))}
        </ol>
        <h3 style={{ marginTop: "1.25rem" }}>{c.regulators}</h3>
        <ul className="prose">
          {REGULATORS.map((r) => (
            <li key={r.url}>
              <a href={r.url} rel="noopener noreferrer">
                {r.name}
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="review" title={c.reviewH}>
        <p className="prose">{c.review}</p>
      </Section>
    </>
  );
}
