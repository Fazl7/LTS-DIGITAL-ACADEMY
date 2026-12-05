/**
 * Refund policy (phase 8). The academy's refund terms are not supplied
 * (G01 fees, G11 legal text), so visitors are told to ask before paying.
 * Board and university fees follow the board's or university's own rules.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { CtaRow, Gap, JsonLd, PageHeader, Section, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Refund policy",
    meta: "Ask for the refund policy before you pay. Board and university fees follow their own rules.",
    intro: "Before you pay anything, ask a mentor for the refund policy that applies to your course.",
    points: [
      "Fees paid to a board or university (for example registration or exam fees) follow that board's or university's own rules.",
      "This website takes no payments.",
    ],
    gap: "Academy refund policy: cases, time limits, how to ask ([LEGAL_CONTENT] and fee terms)",
    visitor: "Ask a mentor for the refund policy before you pay.",
    fees: "See fees",
    ask: "Ask about refunds on WhatsApp",
    wa: "Hello, can you tell me the refund policy before I pay?",
  },
  ml: {
    title: "റീഫണ്ട് നയം",
    meta: "പണമടയ്ക്കും മുമ്പ് റീഫണ്ട് നയം ചോദിക്കുക. ബോർഡ്/യൂണിവേഴ്സിറ്റി ഫീസുകൾക്ക് അവരുടെ നിയമങ്ങൾ.",
    intro: "എന്തെങ്കിലും പണമടയ്ക്കും മുമ്പ്, നിങ്ങളുടെ കോഴ്സിന് ബാധകമായ റീഫണ്ട് നയം ഒരു മെന്ററോട് ചോദിക്കുക.",
    points: [
      "ബോർഡിനോ യൂണിവേഴ്സിറ്റിക്കോ അടയ്ക്കുന്ന ഫീസുകൾക്ക് (ഉദാ. രജിസ്ട്രേഷൻ, പരീക്ഷാ ഫീസ്) അവരുടെ നിയമങ്ങളാണ് ബാധകം.",
      "ഈ വെബ്സൈറ്റിൽ പണമടയ്ക്കാനാവില്ല.",
    ],
    gap: "Academy refund policy: cases, time limits, how to ask ([LEGAL_CONTENT] and fee terms)",
    visitor: "പണമടയ്ക്കും മുമ്പ് റീഫണ്ട് നയം ഒരു മെന്ററോട് ചോദിക്കുക.",
    fees: "ഫീസ് കാണാം",
    ask: "WhatsApp-ൽ റീഫണ്ടിനെക്കുറിച്ച് ചോദിക്കാം",
    wa: "നമസ്കാരം, പണമടയ്ക്കും മുമ്പ് റീഫണ്ട് നയം അറിയണം.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/refund-policy">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/refund-policy", C[lang].title, C[lang].meta);
}

export default async function Refund({ params }: PageProps<"/[lang]/refund-policy">) {
  const lang = await langOf(params);
  const c = C[lang];
  const crumbs = [{ label: c.title, path: "/refund-policy" }];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section>
        <p>
          <Gap id="G11" label={c.gap}>
            {c.visitor}
          </Gap>
        </p>
        <ul className="prose">
          {c.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <CtaRow>
          <WhatsAppButton lang={lang} text={c.wa} label={c.ask} />
          <a className="btn btn-secondary" href={localePath(lang, "/fees")}>
            {c.fees}
          </a>
        </CtaRow>
      </Section>
    </>
  );
}
