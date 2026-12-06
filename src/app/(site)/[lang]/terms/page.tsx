/**
 * Terms of use. Drafted 2026-12-06 from the academy's model (study centre
 * for BOSSE and Jamia Urdu; independent support for the rest; fees by
 * counsellor; UPI or bank transfer only). Lawyer review pending (G11,
 * team-only marker).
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
      "This website is run by Live to Smile Pvt Ltd (Live to Smile Digital Academy), 436/1, Udma Padinhar, Udma, Kasaragod, Kerala 671319.",
      "We are an authorised study centre for BOSSE and Jamia Urdu, Aligarh, and an independent learner-support provider for NIOS, IGNOU, Jain Online, Subharti University (SVSU), SNGOU and the University of Calicut. We are not part of those boards or universities.",
      "Admission, exams, results and certificates are decided and issued by the board or university that runs the programme, not by the academy.",
      "Rules and dates on this website show the date we last checked them and link to the official source. They can change; a counsellor confirms what applies to you before you apply or pay.",
      "The help assistant and the route picker give guidance, not a decision.",
      "We do not promise results, admissions, jobs, or how an employer, embassy or authority will treat a certificate.",
      "Fees are explained by a counsellor before you join and are paid by UPI or bank transfer only. This website takes no payments. Refunds follow our refund policy.",
      "Class recordings and study material are for your own study. Please don't share or resell them.",
      "Learner stories and photos on this site are published with the learner's consent. Ask us and we will remove yours.",
      "These terms are governed by the laws of India; courts in Kasaragod, Kerala have jurisdiction.",
    ],
    approvals: "Approvals and validity",
    legalGap: "lawyer review of the terms of use",
  },
  ml: {
    title: "ഉപയോഗ നിബന്ധനകൾ",
    meta: "ഈ വെബ്സൈറ്റിലെ വിവരങ്ങൾ എങ്ങനെ മനസ്സിലാക്കാം: സർട്ടിഫിക്കറ്റ് നൽകുന്നത് ബോർഡോ യൂണിവേഴ്സിറ്റിയോ; നിയമങ്ങൾ മാറാം; ബാധകമായത് മെന്റർ ഉറപ്പാക്കും.",
    intro: "ഈ വെബ്സൈറ്റിലെ വിവരങ്ങൾ എങ്ങനെ മനസ്സിലാക്കാം.",
    points: [
      "ലിവ് ടു സ്മൈൽ പ്രൈവറ്റ് ലിമിറ്റഡ് (ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി), 436/1, ഉദുമ പടിഞ്ഞാർ, ഉദുമ, കാസർകോട്, കേരളം 671319 ആണ് ഈ വെബ്സൈറ്റ് നടത്തുന്നത്.",
      "BOSSE-യുടെയും ജാമിഅ ഉർദു, അലിഗഢിന്റെയും അംഗീകൃത പഠന കേന്ദ്രവും NIOS, IGNOU, ജെയിൻ ഓൺലൈൻ, സുഭാർതി യൂണിവേഴ്സിറ്റി (SVSU), SNGOU, കാലിക്കറ്റ് സർവകലാശാല എന്നിവയ്ക്ക് സ്വതന്ത്ര പഠന സഹായ സ്ഥാപനവുമാണ് ഞങ്ങൾ. ആ ബോർഡുകളുടെയോ യൂണിവേഴ്സിറ്റികളുടെയോ ഭാഗമല്ല.",
      "അഡ്മിഷൻ, പരീക്ഷ, റിസൾട്ട്, സർട്ടിഫിക്കറ്റ് എന്നിവ തീരുമാനിക്കുന്നതും നൽകുന്നതും കോഴ്സ് നടത്തുന്ന ബോർഡോ യൂണിവേഴ്സിറ്റിയോ ആണ്, അക്കാദമിയല്ല.",
      "ഈ വെബ്സൈറ്റിലെ നിയമങ്ങളും തീയതികളും അവസാനം പരിശോധിച്ച തീയതിയും ഔദ്യോഗിക ഉറവിടവും സഹിതമാണ്. അവ മാറാം; അപേക്ഷിക്കുകയോ പണമടയ്ക്കുകയോ ചെയ്യും മുമ്പ് ബാധകമായത് കൗൺസിലർ ഉറപ്പാക്കും.",
      "സഹായ അസിസ്റ്റന്റും വഴി കണ്ടെത്തലും മാർഗനിർദേശം മാത്രമാണ്, തീരുമാനമല്ല.",
      "ഫലം, അഡ്മിഷൻ, ജോലി, ഏതെങ്കിലും തൊഴിലുടമയോ എംബസിയോ അധികാരിയോ സർട്ടിഫിക്കറ്റ് എങ്ങനെ പരിഗണിക്കും എന്നിവ ഞങ്ങൾ വാഗ്ദാനം ചെയ്യുന്നില്ല.",
      "ചേരുന്നതിനു മുൻപ് ഫീസ് കൗൺസിലർ വിശദീകരിക്കും; UPI അല്ലെങ്കിൽ ബാങ്ക് ട്രാൻസ്ഫർ വഴി മാത്രം അടയ്ക്കാം. ഈ വെബ്സൈറ്റിൽ പണമടയ്ക്കാനാവില്ല. റീഫണ്ട് ഞങ്ങളുടെ റീഫണ്ട് നയം അനുസരിച്ച്.",
      "ക്ലാസ് റെക്കോർഡിങ്ങുകളും പഠന സാമഗ്രികളും നിങ്ങളുടെ പഠനത്തിനു മാത്രം. ദയവായി പങ്കുവയ്ക്കുകയോ വിൽക്കുകയോ ചെയ്യരുത്.",
      "ഈ സൈറ്റിലെ അനുഭവങ്ങളും ഫോട്ടോകളും പഠിതാക്കളുടെ സമ്മതത്തോടെയാണ്. ആവശ്യപ്പെട്ടാൽ നിങ്ങളുടേത് നീക്കം ചെയ്യും.",
      "ഈ നിബന്ധനകൾക്ക് ഇന്ത്യൻ നിയമങ്ങൾ ബാധകം; കാസർകോട്, കേരളത്തിലെ കോടതികൾക്കാണ് അധികാരപരിധി.",
    ],
    approvals: "അംഗീകാരവും സാധുതയും",
    legalGap: "lawyer review of the terms of use",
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
          <a href={localePath(lang, "/approvals-validity")}>{c.approvals}</a> · <a href={localePath(lang, "/privacy-policy")}>{lang === "ml" ? "സ്വകാര്യതാ നയം" : "Privacy policy"}</a> · <a href={localePath(lang, "/refund-policy")}>{lang === "ml" ? "റീഫണ്ട് നയം" : "Refund policy"}</a>
        </p>
        <p>
          <Gap id="G11" label={c.legalGap} />
        </p>
      </Section>
    </>
  );
}
