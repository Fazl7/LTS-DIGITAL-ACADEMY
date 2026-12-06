/**
 * Refund policy. From the academy's decision of 2026-12-06: refunds are
 * given when the mistake is on the academy's side, with no fixed time
 * limit, and requests go through the helpdesk. Board and university fees
 * follow their own rules. Lawyer review pending (G11, team-only marker).
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { EMAIL, UAE_DISPLAY, WHATSAPP_DISPLAY } from "@/content/contact";
import { CtaRow, Gap, JsonLd, PageHeader, RuleBox, Section, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const UPDATED = "2026-12-06";

const C = {
  en: {
    title: "Refund policy",
    meta: "When Live to Smile Digital Academy refunds fees, how to ask, and how board and university fees are handled.",
    intro: "If something goes wrong because of a mistake on our side, we put it right, including with a refund.",
    updated: "Last updated",
    whenH: "When we refund",
    when: [
      "We refund the academy's fee, in full or in part, when the problem is our mistake. For example: we registered you for the wrong programme or subject, we missed a registration or exam-form deadline we had agreed to handle, or we could not run the classes we promised.",
      "There is no fixed time limit for asking. Raise it as soon as you notice the problem.",
      "How much is refunded depends on what went wrong and what part of the service you have already received. We explain the amount in writing.",
    ],
    notH: "What is not refunded",
    not: [
      "Fees already paid to a board or university (for example registration, exam or TOC fees). These follow that body's own rules; where the body allows a refund, we help you apply for it.",
      "Changing your mind after classes have started, or not attending, when we have provided the service as agreed.",
      "Exam results. We prepare you as well as we can, but the board or university sets and marks the exam.",
    ],
    howH: "How to ask",
    how: [
      `Message the helpdesk on WhatsApp at ${WHATSAPP_DISPLAY} (Gulf learners: ${UAE_DISPLAY}) or email ${EMAIL}, with your name, programme and what went wrong.`,
      "We acknowledge your request within 2 working days and tell you our decision within 15 working days.",
      "Approved refunds are paid back to the account you paid from, by bank transfer or UPI.",
    ],
    pay: "This website takes no payments. All fees are paid by UPI or bank transfer only.",
    ask: "Ask about a refund on WhatsApp",
    wa: "Hello, I'd like to ask about a refund.",
    fees: "Fees",
  },
  ml: {
    title: "റീഫണ്ട് നയം",
    meta: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി എപ്പോൾ ഫീസ് തിരികെ നൽകും, എങ്ങനെ ആവശ്യപ്പെടാം, ബോർഡ്/യൂണിവേഴ്സിറ്റി ഫീസുകൾ എങ്ങനെ.",
    intro: "ഞങ്ങളുടെ ഭാഗത്തെ പിഴവ് കൊണ്ട് എന്തെങ്കിലും പ്രശ്നമുണ്ടായാൽ, റീഫണ്ട് ഉൾപ്പെടെ ഞങ്ങൾ അത് പരിഹരിക്കും.",
    updated: "അവസാനം പുതുക്കിയത്",
    whenH: "എപ്പോൾ റീഫണ്ട് നൽകും",
    when: [
      "പ്രശ്നം ഞങ്ങളുടെ പിഴവാണെങ്കിൽ അക്കാദമി ഫീസ് മുഴുവനായോ ഭാഗികമായോ തിരികെ നൽകും. ഉദാഹരണത്തിന്: തെറ്റായ കോഴ്സിലോ വിഷയത്തിലോ രജിസ്റ്റർ ചെയ്തത്, ഞങ്ങൾ ഏറ്റെടുത്ത രജിസ്ട്രേഷൻ/പരീക്ഷാ ഫോം ഡെഡ്‌ലൈൻ നഷ്ടപ്പെടുത്തിയത്, വാഗ്ദാനം ചെയ്ത ക്ലാസുകൾ നടത്താൻ കഴിയാതിരുന്നത്.",
      "ആവശ്യപ്പെടാൻ നിശ്ചിത സമയപരിധിയില്ല. പ്രശ്നം ശ്രദ്ധയിൽപ്പെട്ടാൽ ഉടൻ അറിയിക്കുക.",
      "എത്ര തുക തിരികെ നൽകും എന്നത് എന്ത് തെറ്റി, സേവനത്തിന്റെ എത്ര ഭാഗം ലഭിച്ചു എന്നതിനെ ആശ്രയിച്ചിരിക്കും. തുക രേഖാമൂലം വിശദീകരിക്കും.",
    ],
    notH: "റീഫണ്ട് ഇല്ലാത്തവ",
    not: [
      "ബോർഡിനോ യൂണിവേഴ്സിറ്റിക്കോ അടച്ചുകഴിഞ്ഞ ഫീസുകൾ (ഉദാ. രജിസ്ട്രേഷൻ, പരീക്ഷാ, TOC ഫീസ്). ഇവയ്ക്ക് അവരുടെ നിയമങ്ങളാണ്; അവർ റീഫണ്ട് അനുവദിക്കുന്നുണ്ടെങ്കിൽ അപേക്ഷിക്കാൻ ഞങ്ങൾ സഹായിക്കും.",
      "ക്ലാസുകൾ തുടങ്ങിയ ശേഷം മനസ്സ് മാറുന്നതോ പങ്കെടുക്കാതിരിക്കുന്നതോ, ഞങ്ങൾ സേവനം വാഗ്ദാനം ചെയ്തതുപോലെ നൽകിയിട്ടുണ്ടെങ്കിൽ.",
      "പരീക്ഷാഫലം. ഞങ്ങൾ പരമാവധി തയ്യാറാക്കും, പക്ഷേ പരീക്ഷ നടത്തുന്നതും മൂല്യനിർണയം ചെയ്യുന്നതും ബോർഡോ യൂണിവേഴ്സിറ്റിയോ ആണ്.",
    ],
    howH: "എങ്ങനെ ആവശ്യപ്പെടാം",
    how: [
      `പേര്, കോഴ്സ്, എന്ത് തെറ്റി എന്നിവ സഹിതം ${WHATSAPP_DISPLAY} എന്ന ഹെൽപ്‌ഡെസ്ക് WhatsApp നമ്പറിലോ (ഗൾഫിലുള്ളവർ: ${UAE_DISPLAY}) ${EMAIL} എന്ന ഇമെയിലിലോ അറിയിക്കുക.`,
      "2 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ അപേക്ഷ ലഭിച്ചതായി അറിയിക്കും; 15 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ തീരുമാനം അറിയിക്കും.",
      "അംഗീകരിച്ച റീഫണ്ട്, നിങ്ങൾ പണമടച്ച അക്കൗണ്ടിലേക്ക് ബാങ്ക് ട്രാൻസ്ഫർ അല്ലെങ്കിൽ UPI വഴി തിരികെ നൽകും.",
    ],
    pay: "ഈ വെബ്സൈറ്റിൽ പണമടയ്ക്കാനാവില്ല. എല്ലാ ഫീസും UPI അല്ലെങ്കിൽ ബാങ്ക് ട്രാൻസ്ഫർ വഴി മാത്രം.",
    ask: "WhatsApp-ൽ റീഫണ്ടിനെക്കുറിച്ച് ചോദിക്കാം",
    wa: "നമസ്കാരം, റീഫണ്ടിനെക്കുറിച്ച് ചോദിക്കാനുണ്ട്.",
    fees: "ഫീസ്",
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
  const list = (items: string[]) => (
    <ul className="prose">
      {items.map((p) => (
        <li key={p.slice(0, 24)}>{p}</li>
      ))}
    </ul>
  );
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section id="when" title={c.whenH}>
        <p className="small muted">
          {c.updated}: <time dateTime={UPDATED}>{UPDATED}</time> <Gap id="G11" label="lawyer review of the refund policy" />
        </p>
        {list(c.when)}
      </Section>
      <Section id="not" title={c.notH}>
        {list(c.not)}
      </Section>
      <Section id="how" title={c.howH}>
        {list(c.how)}
        <RuleBox lang={lang}>
          <p>{c.pay}</p>
        </RuleBox>
        <CtaRow>
          <WhatsAppButton lang={lang} text={c.wa} label={c.ask} variant="primary" />
          <a className="btn btn-secondary" href={localePath(lang, "/fees")}>
            {c.fees}
          </a>
        </CtaRow>
      </Section>
    </>
  );
}
