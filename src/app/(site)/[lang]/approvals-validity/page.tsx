/**
 * Approvals and validity (spec v2 rule 4, §3 "University", "Authority").
 * The ONLY page that states approval status. Until a human verifies each
 * wording against the official document (G05), visitors see no status
 * claim at all: only the official site and an offer to show the documents.
 */
import type { Metadata } from "next";
import { PROGRAMME_SLUGS, programmes } from "@/content/programmes";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { Gap, JsonLd, PageHeader, RuleBox, Section, Sources, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Approvals and validity",
    meta: "What each board and university's approval covers, worded exactly as the official documents say, with links to check it yourself.",
    intro: "Before you join any course, check that it is recognised for what you need it for. This page shows each board and university's status exactly as their official documents word it, with a link so you can check it yourself.",
    status: "Status, as officially documented",
    statusGap: "Approval wording from the official document, verified by a human; logo permission",
    statusVisitor: "Ask a mentor to show you the official approval document.",
    official: "Official website",
    officialGap: "Official website link",
    askWa: (n: string) => `Hello, can you show me the official approval document for ${n}?`,
    ask: "Ask for the document",
    checkH: "Check it yourself",
    check: [
      "Open the board or university's own website (links above), not a copy.",
      "For online and distance degrees, check the university and the exact programme on the regulator's list for the year you join.",
      "If you need the certificate for a job, a government exam or a Gulf attestation, ask that office what they accept before you join. We will help you ask.",
    ],
    regulators: "Regulators",
    reviewH: "How this page is kept accurate",
    review: "A status appears here only after a person has checked it against the official document. Until then, this page shows the official website and offers to show you the document.",
  },
  ml: {
    title: "അംഗീകാരങ്ങളും സാധുതയും",
    meta: "ഓരോ ബോർഡിന്റെയും യൂണിവേഴ്സിറ്റിയുടെയും അംഗീകാരം എന്തിനൊക്കെ ബാധകമാണ്, ഔദ്യോഗിക രേഖകളിലുള്ളതുപോലെ, സ്വയം പരിശോധിക്കാനുള്ള ലിങ്കുകളോടെ.",
    intro: "ഏത് കോഴ്സിൽ ചേരുന്നതിനു മുമ്പും, നിങ്ങളുടെ ആവശ്യത്തിന് അത് അംഗീകരിക്കപ്പെട്ടതാണോ എന്ന് ഉറപ്പാക്കുക. ഓരോ ബോർഡിന്റെയും യൂണിവേഴ്സിറ്റിയുടെയും നില ഔദ്യോഗിക രേഖകളിലുള്ള അതേ വാക്കുകളിൽ ഈ പേജിൽ, സ്വയം പരിശോധിക്കാനുള്ള ലിങ്കോടെ.",
    status: "ഔദ്യോഗിക രേഖകളിലുള്ള നില",
    statusGap: "Approval wording from the official document, verified by a human; logo permission",
    statusVisitor: "ഔദ്യോഗിക അംഗീകാര രേഖ കാണിക്കാൻ മെന്ററോട് ആവശ്യപ്പെടാം.",
    official: "ഔദ്യോഗിക വെബ്സൈറ്റ്",
    officialGap: "Official website link",
    askWa: (n: string) => `നമസ്കാരം, ${n}-ന്റെ ഔദ്യോഗിക അംഗീകാര രേഖ കാണിക്കാമോ?`,
    ask: "രേഖ ചോദിക്കാം",
    checkH: "സ്വയം പരിശോധിക്കാം",
    check: [
      "ബോർഡിന്റെയോ യൂണിവേഴ്സിറ്റിയുടെയോ സ്വന്തം വെബ്സൈറ്റ് തുറക്കുക (മുകളിലെ ലിങ്കുകൾ), പകർപ്പുകളല്ല.",
      "ഓൺലൈൻ, ഡിസ്റ്റൻസ് ഡിഗ്രികൾക്ക്, നിങ്ങൾ ചേരുന്ന വർഷത്തെ റെഗുലേറ്ററുടെ പട്ടികയിൽ യൂണിവേഴ്സിറ്റിയും കൃത്യമായ കോഴ്സും ഉണ്ടോ എന്ന് നോക്കുക.",
      "ജോലിക്കോ സർക്കാർ പരീക്ഷയ്ക്കോ ഗൾഫ് അറ്റസ്റ്റേഷനോ സർട്ടിഫിക്കറ്റ് വേണമെങ്കിൽ, ചേരുന്നതിനു മുമ്പ് ആ ഓഫീസിനോട് അവർ എന്ത് സ്വീകരിക്കും എന്ന് ചോദിക്കുക. ചോദിക്കാൻ ഞങ്ങൾ സഹായിക്കാം.",
    ],
    regulators: "റെഗുലേറ്റർമാർ",
    reviewH: "ഈ പേജ് എങ്ങനെ കൃത്യമായി സൂക്ഷിക്കുന്നു",
    review: "ഔദ്യോഗിക രേഖയുമായി ഒരാൾ ഒത്തുനോക്കിയതിനു ശേഷം മാത്രമേ ഒരു നില ഇവിടെ കാണിക്കൂ. അതുവരെ ഔദ്യോഗിക വെബ്സൈറ്റും രേഖ കാണിക്കാമെന്ന വാഗ്ദാനവും മാത്രം.",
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

      {PROGRAMME_SLUGS.map((slug) => {
        const p = programmes[slug];
        return (
          <Section key={slug} id={slug} title={p.provider[lang]}>
            <p className="muted">{p.name[lang]}</p>
            <RuleBox lang={lang} title={c.status}>
              <p>
                <Gap id="G05" label={c.statusGap}>
                  {c.statusVisitor}
                </Gap>
              </p>
              <p>
                {c.official}:{" "}
                {p.official.length ? <Sources urls={p.official} lang={lang} /> : <Gap id="G05" label={c.officialGap} />}
              </p>
            </RuleBox>
            <div className="actions">
              <WhatsAppButton lang={lang} label={c.ask} text={c.askWa(p.provider[lang])} />
            </div>
          </Section>
        );
      })}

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
