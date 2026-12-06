/**
 * Privacy policy. Drafted from what this website's code actually does and
 * the academy's decisions of 2026-12-06 (grievance officer: Ahammed Shareen;
 * details kept until the learner asks for deletion; scripted help assistant,
 * no AI, conversations not stored). Lawyer review pending (G11, team-only
 * marker): the DPDP Act 2023 wording and the retention rule are to be
 * checked before launch.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { ADDRESS, EMAIL, LEGAL_NAME, PHONE_DISPLAY, WHATSAPP_DISPLAY } from "@/content/contact";
import { Gap, JsonLd, PageHeader, Section } from "@/components/site/ui";

export const revalidate = 3600;

const UPDATED = "2026-12-06";

type Block = { h: string; p: string[] };

const C: Record<"en" | "ml", { title: string; meta: string; intro: string; updated: string; blocks: Block[]; grievanceH: string; grievance: string[]; terms: string; refund: string }> = {
  en: {
    title: "Privacy policy",
    meta: "How Live to Smile Digital Academy collects, uses, keeps and deletes your personal details, and who to contact.",
    intro: `This policy explains what personal details ${LEGAL_NAME} ("Live to Smile Digital Academy", "we") collects through this website and during admission, why, how long we keep them, and the choices you have.`,
    updated: "Last updated",
    blocks: [
      {
        h: "1. What we collect on this website",
        p: [
          "When you fill in a form (call back, free demo, enquiry): your name if asked, your WhatsApp or phone number, the last class you passed if asked, any message you type, the page you used, the time, and the fact that you agreed to be contacted.",
          "We never ask for marks sheets, Aadhaar or any other ID number, bank or card details, UPI PINs or passwords on this website. If you type something like that into a form, the form refuses it.",
        ],
      },
      {
        h: "2. What we collect when you join",
        p: [
          "To register you with the board or university, your coordinator asks for the documents that body requires, for example SSLC and Plus Two certificates, an ID proof, a photo and a signature. These are shared with you over WhatsApp or email, never uploaded on this website, and are used only for your admission and exam registration.",
        ],
      },
      {
        h: "3. Why we use your details",
        p: [
          "To reply to your enquiry, book your demo class, register you with the board or university, run your classes, remind you of deadlines, and help you with exams and results. We do not sell your details, and we do not share them for advertising.",
        ],
      },
      {
        h: "4. Who we share them with",
        p: [
          "The board or university you are joining (only what they require for admission and exams), and the learning platform we use for classes and recordings (Learnyst), which needs your name and email address to create your account.",
          "We may disclose details if the law requires it.",
        ],
      },
      {
        h: "5. The help assistant",
        p: [
          "The help assistant on this website is scripted: it matches your question against the site's own checked pages. It does not use artificial intelligence, it does not send your question to any outside company, and your conversation is not stored. It exists only in your browser for as long as the window is open.",
        ],
      },
      {
        h: "6. Cookies and settings on your phone",
        p: [
          "No advertising or tracking cookies. A few settings are saved in your own browser so the site remembers them: language, data-saver mode, and India or Gulf time. They don't leave your device. The only cookie is a sign-in cookie for the academy's own team.",
          "If we turn on visit statistics, we use a privacy-friendly service that counts visits without cookies and without collecting personal details.",
        ],
      },
      {
        h: "7. How long we keep your details",
        p: [
          "We keep your details for as long as you are our learner and afterwards, so we can help you with certificates, results and your next course, until you ask us to delete them. Where the law or the board or university requires us to keep a record for longer, we keep only that record.",
        ],
      },
      {
        h: "8. Your choices",
        p: [
          `You can ask what details we hold about you, ask us to correct them, or ask us to delete them, at any time. Message us on WhatsApp at ${WHATSAPP_DISPLAY} or email ${EMAIL}. We reply within 7 working days.`,
          "If you agreed to be contacted and change your mind, tell us and we will stop.",
        ],
      },
      {
        h: "9. Security",
        p: [
          "Enquiries are stored on secured servers. Only the academy's team can see them, through a password and authenticator sign-in. The website uses HTTPS throughout.",
        ],
      },
      {
        h: "10. Children",
        p: [
          "Some of our learners are under 18. For them, a parent or guardian gives consent and can make the requests in section 8 on their behalf.",
        ],
      },
    ],
    grievanceH: "Grievance officer",
    grievance: [
      "Ahammed Shareen, Director",
      LEGAL_NAME,
      ADDRESS.en,
      `Email: ${EMAIL} · Phone: ${PHONE_DISPLAY}`,
      "We acknowledge a complaint within 48 hours and aim to resolve it within 15 days.",
    ],
    terms: "Terms of use",
    refund: "Refund policy",
  },
  ml: {
    title: "സ്വകാര്യതാ നയം",
    meta: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി നിങ്ങളുടെ വ്യക്തിവിവരങ്ങൾ എങ്ങനെ ശേഖരിക്കുന്നു, ഉപയോഗിക്കുന്നു, സൂക്ഷിക്കുന്നു, നീക്കം ചെയ്യുന്നു, ആരെ ബന്ധപ്പെടണം.",
    intro: `ഈ വെബ്സൈറ്റിലൂടെയും അഡ്മിഷൻ സമയത്തും ${LEGAL_NAME} ("ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി", "ഞങ്ങൾ") എന്ത് വ്യക്തിവിവരങ്ങൾ ശേഖരിക്കുന്നു, എന്തിന്, എത്ര കാലം സൂക്ഷിക്കുന്നു, നിങ്ങൾക്കുള്ള അവകാശങ്ങൾ എന്നിവ ഈ നയം വിശദീകരിക്കുന്നു.`,
    updated: "അവസാനം പുതുക്കിയത്",
    blocks: [
      {
        h: "1. ഈ വെബ്സൈറ്റിൽ ശേഖരിക്കുന്നത്",
        p: [
          "ഫോം പൂരിപ്പിക്കുമ്പോൾ (കോൾ ബാക്ക്, സൗജന്യ ഡെമോ, അന്വേഷണം): ചോദിച്ചാൽ പേര്, WhatsApp/ഫോൺ നമ്പർ, ചോദിച്ചാൽ അവസാനം ജയിച്ച ക്ലാസ്, നിങ്ങൾ ടൈപ്പ് ചെയ്യുന്ന സന്ദേശം, ഉപയോഗിച്ച പേജ്, സമയം, ബന്ധപ്പെടാൻ നിങ്ങൾ സമ്മതിച്ചു എന്നത്.",
          "മാർക്ക് ഷീറ്റ്, ആധാർ അല്ലെങ്കിൽ മറ്റ് ഐഡി നമ്പർ, ബാങ്ക്/കാർഡ് വിവരങ്ങൾ, UPI PIN, പാസ്‌വേഡ് എന്നിവ ഈ വെബ്സൈറ്റിൽ ഒരിക്കലും ചോദിക്കില്ല. അങ്ങനെയെന്തെങ്കിലും ടൈപ്പ് ചെയ്താൽ ഫോം അത് സ്വീകരിക്കില്ല.",
        ],
      },
      {
        h: "2. ചേരുമ്പോൾ ശേഖരിക്കുന്നത്",
        p: [
          "ബോർഡിലോ യൂണിവേഴ്സിറ്റിയിലോ രജിസ്റ്റർ ചെയ്യാൻ അവർ ആവശ്യപ്പെടുന്ന രേഖകൾ (ഉദാ. SSLC, പ്ലസ് ടു സർട്ടിഫിക്കറ്റുകൾ, തിരിച്ചറിയൽ രേഖ, ഫോട്ടോ, ഒപ്പ്) കോർഡിനേറ്റർ ചോദിക്കും. ഇവ WhatsApp-ലോ ഇമെയിലിലോ ആണ് പങ്കുവയ്ക്കുന്നത്, ഈ വെബ്സൈറ്റിൽ അപ്‌ലോഡ് ചെയ്യേണ്ടതില്ല; അഡ്മിഷനും പരീക്ഷാ രജിസ്ട്രേഷനും മാത്രമാണ് ഉപയോഗിക്കുന്നത്.",
        ],
      },
      {
        h: "3. എന്തിനു വേണ്ടി",
        p: [
          "അന്വേഷണത്തിന് മറുപടി നൽകാൻ, ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യാൻ, ബോർഡിലോ യൂണിവേഴ്സിറ്റിയിലോ രജിസ്റ്റർ ചെയ്യാൻ, ക്ലാസുകൾ നടത്താൻ, ഡെഡ്‌ലൈനുകൾ ഓർമ്മിപ്പിക്കാൻ, പരീക്ഷയിലും റിസൾട്ടിലും സഹായിക്കാൻ. നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ വിൽക്കുകയോ പരസ്യത്തിനായി പങ്കുവയ്ക്കുകയോ ചെയ്യില്ല.",
        ],
      },
      {
        h: "4. ആരുമായി പങ്കുവയ്ക്കുന്നു",
        p: [
          "നിങ്ങൾ ചേരുന്ന ബോർഡ് അല്ലെങ്കിൽ യൂണിവേഴ്സിറ്റി (അഡ്മിഷനും പരീക്ഷയ്ക്കും അവർക്ക് ആവശ്യമുള്ളത് മാത്രം), ക്ലാസുകൾക്കും റെക്കോർഡിങ്ങുകൾക്കും ഉപയോഗിക്കുന്ന ലേണിങ് പ്ലാറ്റ്ഫോം (Learnyst): അക്കൗണ്ട് തുറക്കാൻ പേരും ഇമെയിലും.",
          "നിയമം ആവശ്യപ്പെട്ടാൽ വിവരങ്ങൾ നൽകേണ്ടി വരാം.",
        ],
      },
      {
        h: "5. സഹായ അസിസ്റ്റന്റ്",
        p: [
          "ഈ വെബ്സൈറ്റിലെ സഹായ അസിസ്റ്റന്റ് മുൻകൂട്ടി തയ്യാറാക്കിയതാണ്: നിങ്ങളുടെ ചോദ്യം സൈറ്റിലെ പരിശോധിച്ച പേജുകളുമായി ഒത്തുനോക്കുന്നു. ഇത് ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് ഉപയോഗിക്കുന്നില്ല, ചോദ്യം പുറത്തുള്ള ഒരു കമ്പനിക്കും അയക്കുന്നില്ല, സംഭാഷണം സൂക്ഷിക്കുന്നുമില്ല. വിൻഡോ തുറന്നിരിക്കുന്നിടത്തോളം നിങ്ങളുടെ ബ്രൗസറിൽ മാത്രം.",
        ],
      },
      {
        h: "6. കുക്കികളും ഫോണിലെ ക്രമീകരണങ്ങളും",
        p: [
          "പരസ്യ/ട്രാക്കിങ് കുക്കികളില്ല. ഭാഷ, ഡാറ്റ സേവർ, ഇന്ത്യ/ഗൾഫ് സമയം എന്നീ ക്രമീകരണങ്ങൾ നിങ്ങളുടെ ബ്രൗസറിൽ മാത്രം സൂക്ഷിക്കും; അവ ഫോണിന് പുറത്ത് പോകില്ല. അക്കാദമി ടീമിന്റെ സൈൻ-ഇൻ കുക്കി മാത്രമാണ് ഉള്ളത്.",
          "സന്ദർശന കണക്കുകൾ എടുക്കുകയാണെങ്കിൽ, കുക്കികളോ വ്യക്തിവിവരങ്ങളോ ഇല്ലാതെ സന്ദർശനങ്ങൾ മാത്രം എണ്ണുന്ന സ്വകാര്യത മാനിക്കുന്ന സേവനമാണ് ഉപയോഗിക്കുക.",
        ],
      },
      {
        h: "7. എത്ര കാലം സൂക്ഷിക്കും",
        p: [
          "നിങ്ങൾ ഞങ്ങളുടെ പഠിതാവായിരിക്കുന്നിടത്തോളവും അതിനു ശേഷവും (സർട്ടിഫിക്കറ്റ്, റിസൾട്ട്, അടുത്ത കോഴ്സ് എന്നിവയിൽ സഹായിക്കാൻ), നിങ്ങൾ നീക്കം ചെയ്യാൻ ആവശ്യപ്പെടുന്നതു വരെ. നിയമമോ ബോർഡോ യൂണിവേഴ്സിറ്റിയോ കൂടുതൽ കാലം രേഖ സൂക്ഷിക്കാൻ ആവശ്യപ്പെട്ടാൽ ആ രേഖ മാത്രം സൂക്ഷിക്കും.",
        ],
      },
      {
        h: "8. നിങ്ങളുടെ അവകാശങ്ങൾ",
        p: [
          `ഞങ്ങൾ സൂക്ഷിക്കുന്ന വിവരങ്ങൾ എന്തെന്ന് അറിയാനും തിരുത്താനും നീക്കം ചെയ്യാനും എപ്പോൾ വേണമെങ്കിലും ആവശ്യപ്പെടാം. ${WHATSAPP_DISPLAY} എന്ന WhatsApp നമ്പറിലോ ${EMAIL} എന്ന ഇമെയിലിലോ ബന്ധപ്പെടുക. 7 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ മറുപടി നൽകും.`,
          "ബന്ധപ്പെടാൻ സമ്മതിച്ച ശേഷം മനസ്സ് മാറിയാൽ അറിയിക്കുക; ഞങ്ങൾ നിർത്തും.",
        ],
      },
      {
        h: "9. സുരക്ഷ",
        p: ["അന്വേഷണങ്ങൾ സുരക്ഷിത സെർവറുകളിൽ സൂക്ഷിക്കുന്നു. പാസ്‌വേഡും ഓതന്റിക്കേറ്ററും ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുന്ന അക്കാദമി ടീമിന് മാത്രമേ കാണാനാകൂ. വെബ്സൈറ്റ് മുഴുവൻ HTTPS ആണ്."],
      },
      {
        h: "10. കുട്ടികൾ",
        p: ["ഞങ്ങളുടെ ചില പഠിതാക്കൾ 18 വയസ്സിൽ താഴെയുള്ളവരാണ്. അവർക്കായി രക്ഷിതാവാണ് സമ്മതം നൽകുന്നത്; എട്ടാം ഭാഗത്തിലെ ആവശ്യങ്ങൾ രക്ഷിതാവിന് ഉന്നയിക്കാം."],
      },
    ],
    grievanceH: "പരാതി പരിഹാര ഉദ്യോഗസ്ഥൻ",
    grievance: [
      "അഹമ്മദ് ഷരീൻ, ഡയറക്ടർ",
      LEGAL_NAME,
      ADDRESS.ml,
      `ഇമെയിൽ: ${EMAIL} · ഫോൺ: ${PHONE_DISPLAY}`,
      "പരാതി ലഭിച്ച് 48 മണിക്കൂറിനുള്ളിൽ മറുപടി നൽകും; 15 ദിവസത്തിനുള്ളിൽ പരിഹരിക്കാൻ ശ്രമിക്കും.",
    ],
    terms: "ഉപയോഗ നിബന്ധനകൾ",
    refund: "റീഫണ്ട് നയം",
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
      <Section id="policy">
        <p className="small muted">
          {c.updated}: <time dateTime={UPDATED}>{UPDATED}</time> <Gap id="G11" label="lawyer review of the privacy policy (DPDP Act 2023; retention until deletion)" />
        </p>
        <div className="prose">
          {c.blocks.map((b) => (
            <section key={b.h}>
              <h2 style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>{b.h}</h2>
              {b.p.map((x) => (
                <p key={x.slice(0, 24)}>{x}</p>
              ))}
            </section>
          ))}
        </div>
      </Section>
      <Section id="grievance" title={c.grievanceH}>
        <address className="prose" style={{ fontStyle: "normal" }}>
          {c.grievance.map((x) => (
            <p key={x} style={{ margin: "0.2rem 0" }}>
              {x}
            </p>
          ))}
        </address>
        <p className="small" style={{ marginTop: "1rem" }}>
          <a href={localePath(lang, "/terms")}>{c.terms}</a> · <a href={localePath(lang, "/refund-policy")}>{c.refund}</a>
        </p>
      </Section>
    </>
  );
}
