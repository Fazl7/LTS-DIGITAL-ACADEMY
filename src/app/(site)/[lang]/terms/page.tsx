/**
 * Terms (phase 8). Only statements that are already true of the site and
 * the academy's model are written here; the legal terms are gap G11.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { Gap, JsonLd, PageHeader, Section } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Terms of use",
    meta: "How to read the information on this website: certificates come from the board or university, rules change, and a mentor confirms what applies to you.",
    intro: "How to read the information on this website.",
    points: [
      "Certificates are issued by the board or university that runs the programme, not by the academy.",
      "Rules, fees and dates on this website show the date we last checked them. They can change; a mentor confirms what applies to you before you apply or pay.",
      "The eligibility checker and the help assistant give guidance, not a decision. The board or university decides admission.",
      "We do not promise results, admissions, jobs or dates.",
      "Approval and recognition wording appears only on the approvals page, exactly as the official documents say.",
    ],
    approvals: "Approvals and validity",
    legalGap: "Full terms of use and admission terms ([LEGAL_CONTENT], legal review)",
    legalVisitor: "The full terms are being reviewed. Ask a mentor before you join.",
  },
  ml: {
    title: "ഉപയോഗ നിബന്ധനകൾ",
    meta: "ഈ വെബ്സൈറ്റിലെ വിവരങ്ങൾ എങ്ങനെ മനസ്സിലാക്കാം: സർട്ടിഫിക്കറ്റ് നൽകുന്നത് ബോർഡോ യൂണിവേഴ്സിറ്റിയോ; നിയമങ്ങൾ മാറാം; ബാധകമായത് മെന്റർ ഉറപ്പാക്കും.",
    intro: "ഈ വെബ്സൈറ്റിലെ വിവരങ്ങൾ എങ്ങനെ മനസ്സിലാക്കാം.",
    points: [
      "സർട്ടിഫിക്കറ്റ് നൽകുന്നത് കോഴ്സ് നടത്തുന്ന ബോർഡോ യൂണിവേഴ്സിറ്റിയോ ആണ്, അക്കാദമിയല്ല.",
      "ഈ വെബ്സൈറ്റിലെ നിയമങ്ങളും ഫീസും തീയതികളും അവസാനം പരിശോധിച്ച തീയതിയോടെയാണ്. അവ മാറാം; അപേക്ഷിക്കുകയോ പണമടയ്ക്കുകയോ ചെയ്യും മുമ്പ് ബാധകമായത് ഒരു മെന്റർ ഉറപ്പാക്കും.",
      "യോഗ്യതാ പരിശോധനയും സഹായ അസിസ്റ്റന്റും മാർഗനിർദേശം മാത്രമാണ്, തീരുമാനമല്ല. അഡ്മിഷൻ തീരുമാനിക്കുന്നത് ബോർഡോ യൂണിവേഴ്സിറ്റിയോ ആണ്.",
      "ഫലം, അഡ്മിഷൻ, ജോലി, തീയതി എന്നിവ ഞങ്ങൾ വാഗ്ദാനം ചെയ്യുന്നില്ല.",
      "അംഗീകാരത്തെക്കുറിച്ചുള്ള വാക്കുകൾ അംഗീകാര പേജിൽ മാത്രം, ഔദ്യോഗിക രേഖകളിലെ അതേപടി.",
    ],
    approvals: "അംഗീകാരവും സാധുതയും",
    legalGap: "Full terms of use and admission terms ([LEGAL_CONTENT], legal review)",
    legalVisitor: "പൂർണ നിബന്ധനകൾ പരിശോധനയിലാണ്. ചേരും മുമ്പ് ഒരു മെന്ററോട് ചോദിക്കാം.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/terms", C[lang].title, C[lang].meta);
}

export default async function Terms({ params }: PageProps<"/[lang]/terms">) {
  const lang = await langOf(params);
  const c = C[lang];
  const crumbs = [{ label: c.title, path: "/terms" }];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section>
        <ul className="prose">
          {c.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p>
          <a href={localePath(lang, "/approvals-validity")}>{c.approvals}</a>
        </p>
        <p>
          <Gap id="G11" label={c.legalGap}>
            {c.legalVisitor}
          </Gap>
        </p>
      </Section>
    </>
  );
}
