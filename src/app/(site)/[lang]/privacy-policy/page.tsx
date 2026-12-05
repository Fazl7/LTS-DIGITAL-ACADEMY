/**
 * Privacy (spec v2 §9, phase 8). The summary below describes what this
 * website's code actually does, so it is true today. The full legal policy
 * (DPDP Act 2023 review, retention periods, grievance officer) is gap G11
 * and must come from the academy's legal review, not from the agent.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { WHATSAPP_DISPLAY } from "@/content/contact";
import { Gap, JsonLd, PageHeader, Section } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Privacy",
    meta: "What this website collects, why, and what it never asks for. Plain-language summary of how your details are handled.",
    intro: "In plain words: what this website collects, why, and what it never asks for.",
    summaryH: "What this website does with your details",
    rows: [
      ["When you fill in a form", "We keep your name (if asked), WhatsApp number, last class passed (if asked), the page you used, the time, and that you agreed to be contacted. We use them only to reply to your enquiry."],
      ["What we never ask for", "Marks sheets, Aadhaar or any ID number, bank or card details, or passwords. If you type something like that into a box, the form refuses it."],
      ["Payments", "This website takes no payments and stores no payment details."],
      ["The help assistant", "Your question is sent to our AI provider (Anthropic) to write an answer, together with the checked page content it uses. This website does not save your conversation."],
      ["On your phone", "A few settings are saved in your own browser: language, Lite mode, India or Gulf time, a saved eligibility route, and whether you already gave your details for the brochure. They don't leave your phone."],
      ["Cookies and tracking", "No advertising or tracking cookies. The only cookie is a sign-in cookie for the academy's own team."],
      ["Who sees your details", "Only the academy's team, through a password and authenticator sign-in."],
    ],
    rightsH: "Seeing or deleting your details",
    rights: `Message us on WhatsApp at ${WHATSAPP_DISPLAY} to ask what we hold about you, or to have it deleted.`,
    legalH: "Full privacy policy",
    legalGap: "Full privacy policy text: DPDP Act 2023 review, retention period, grievance officer ([LEGAL_CONTENT])",
    legalVisitor: "The full policy is being reviewed. Ask a mentor if you have a question.",
  },
  ml: {
    title: "സ്വകാര്യത",
    meta: "ഈ വെബ്സൈറ്റ് എന്ത് ശേഖരിക്കുന്നു, എന്തിന്, ഒരിക്കലും എന്ത് ചോദിക്കില്ല. നിങ്ങളുടെ വിവരങ്ങൾ കൈകാര്യം ചെയ്യുന്നത് ലളിതമായി.",
    intro: "ലളിതമായി: ഈ വെബ്സൈറ്റ് എന്ത് ശേഖരിക്കുന്നു, എന്തിന്, ഒരിക്കലും എന്ത് ചോദിക്കില്ല.",
    summaryH: "നിങ്ങളുടെ വിവരങ്ങൾ ഈ വെബ്സൈറ്റ് എങ്ങനെ ഉപയോഗിക്കുന്നു",
    rows: [
      ["ഫോം പൂരിപ്പിക്കുമ്പോൾ", "പേര് (ചോദിച്ചാൽ), WhatsApp നമ്പർ, അവസാനം ജയിച്ച ക്ലാസ് (ചോദിച്ചാൽ), ഉപയോഗിച്ച പേജ്, സമയം, ബന്ധപ്പെടാൻ നിങ്ങൾ സമ്മതിച്ചു എന്നത് എന്നിവ സൂക്ഷിക്കും. നിങ്ങളുടെ അന്വേഷണത്തിന് മറുപടി നൽകാൻ മാത്രം."],
      ["ഒരിക്കലും ചോദിക്കാത്തവ", "മാർക്ക് ഷീറ്റ്, ആധാർ അല്ലെങ്കിൽ മറ്റ് ഐഡി നമ്പർ, ബാങ്ക്/കാർഡ് വിവരങ്ങൾ, പാസ്‌വേഡ്. അങ്ങനെയെന്തെങ്കിലും ടൈപ്പ് ചെയ്താൽ ഫോം അത് സ്വീകരിക്കില്ല."],
      ["പണമടയ്ക്കൽ", "ഈ വെബ്സൈറ്റിൽ പണമടയ്ക്കാനാവില്ല; പേയ്മെന്റ് വിവരങ്ങൾ സൂക്ഷിക്കുന്നുമില്ല."],
      ["സഹായ അസിസ്റ്റന്റ്", "മറുപടി എഴുതാൻ നിങ്ങളുടെ ചോദ്യം, ഉപയോഗിക്കുന്ന പരിശോധിച്ച പേജ് ഉള്ളടക്കത്തോടൊപ്പം, ഞങ്ങളുടെ AI ദാതാവിന് (Anthropic) അയക്കും. സംഭാഷണം ഈ വെബ്സൈറ്റ് സൂക്ഷിക്കുന്നില്ല."],
      ["നിങ്ങളുടെ ഫോണിൽ", "ചില ക്രമീകരണങ്ങൾ നിങ്ങളുടെ ബ്രൗസറിൽ മാത്രം സൂക്ഷിക്കും: ഭാഷ, ലൈറ്റ് മോഡ്, ഇന്ത്യ/ഗൾഫ് സമയം, സേവ് ചെയ്ത യോഗ്യതാ വഴി, ബ്രോഷറിനായി വിവരങ്ങൾ നൽകിയോ എന്നത്. ഇവ ഫോണിന് പുറത്ത് പോകില്ല."],
      ["കുക്കികളും ട്രാക്കിങ്ങും", "പരസ്യ/ട്രാക്കിങ് കുക്കികളില്ല. അക്കാദമി ടീമിന്റെ സൈൻ-ഇൻ കുക്കി മാത്രം."],
      ["ആർക്കൊക്കെ കാണാം", "പാസ്‌വേഡും ഓതന്റിക്കേറ്ററും ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുന്ന അക്കാദമി ടീമിന് മാത്രം."],
    ],
    rightsH: "വിവരങ്ങൾ കാണാനും നീക്കം ചെയ്യാനും",
    rights: `ഞങ്ങൾ സൂക്ഷിക്കുന്ന വിവരങ്ങൾ അറിയാനോ നീക്കം ചെയ്യാനോ ${WHATSAPP_DISPLAY} എന്ന WhatsApp നമ്പറിൽ സന്ദേശം അയക്കുക.`,
    legalH: "പൂർണ സ്വകാര്യതാ നയം",
    legalGap: "Full privacy policy text: DPDP Act 2023 review, retention period, grievance officer ([LEGAL_CONTENT])",
    legalVisitor: "പൂർണ നയം പരിശോധനയിലാണ്. സംശയമുണ്ടെങ്കിൽ ഒരു മെന്ററോട് ചോദിക്കാം.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy-policy">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/privacy-policy", C[lang].title, C[lang].meta);
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy-policy">) {
  const lang = await langOf(params);
  const c = C[lang];
  const crumbs = [{ label: c.title, path: "/privacy-policy" }];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section id="summary" title={c.summaryH}>
        <dl className="prose">
          {c.rows.map(([t, d]) => (
            <div key={t}>
              <dt style={{ fontWeight: 700 }}>{t}</dt>
              <dd style={{ margin: 0 }}>{d}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="rights" title={c.rightsH}>
        <p>{c.rights}</p>
      </Section>
      <Section id="policy" title={c.legalH}>
        <p>
          <Gap id="G11" label={c.legalGap}>
            {c.legalVisitor}
          </Gap>
        </p>
        <p className="small">
          <a href={localePath(lang, "/terms")}>{lang === "ml" ? "നിബന്ധനകൾ" : "Terms"}</a> ·{" "}
          <a href={localePath(lang, "/refund-policy")}>{lang === "ml" ? "റീഫണ്ട് നയം" : "Refund policy"}</a>
        </p>
      </Section>
    </>
  );
}
