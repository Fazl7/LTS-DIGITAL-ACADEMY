/**
 * Kerala centres and district support (spec v2 §6 block 10, §8). The academy
 * confirmed (2026-12-06) that the Udma, Kasaragod head office is its only
 * centre in Kerala; learners in every district study online.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { ADDRESS, MAP_URL, OFFICE_HOURS } from "@/content/contact";
import { CtaRow, JsonLd, PageHeader, Section, Steps, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Kerala centre and district support",
    meta: "Live to Smile Digital Academy is based in Udma, Kasaragod and teaches online across Kerala. How we support learners in every district.",
    intro: "We are based in Udma, Kasaragod, and teach online, so you can join from any district in Kerala.",
    baseH: "Our base",
    map: "Open the office location in Google Maps",
    districtsH: "Learning from anywhere in Kerala",
    steps: [
      { title: "Online classes in Malayalam", body: "Join live from home, or watch the recording later." },
      { title: "A coordinator on WhatsApp", body: "Questions, reminders and follow-up, without travelling." },
      { title: "Exams near you", body: "Exams are held at centres the board or university lists. A mentor helps you find yours on the official list." },
    ],
    only: "The Udma office is our only centre in Kerala. Everything else happens online, so where you live doesn't matter.",
    ask: "Ask about your district",
    wa: "Hello, I live in Kerala and want to know how to join from my district.",
    contact: "Contact and hours",
  },
  ml: {
    title: "കേരളത്തിലെ കേന്ദ്രവും ജില്ലകളിലെ സഹായവും",
    meta: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി ഉദുമ, കാസർകോട് ആസ്ഥാനമായി കേരളമെങ്ങും ഓൺലൈനായി പഠിപ്പിക്കുന്നു. എല്ലാ ജില്ലകളിലുമുള്ളവർക്ക് സഹായം.",
    intro: "ഞങ്ങൾ ഉദുമ, കാസർകോട് ആസ്ഥാനമാക്കി ഓൺലൈനായി പഠിപ്പിക്കുന്നു; കേരളത്തിലെ ഏത് ജില്ലയിൽ നിന്നും ചേരാം.",
    baseH: "ഞങ്ങളുടെ ആസ്ഥാനം",
    map: "ഓഫീസ് ലൊക്കേഷൻ Google Maps-ൽ തുറക്കാം",
    districtsH: "കേരളത്തിലെവിടെ നിന്നും പഠിക്കാം",
    steps: [
      { title: "മലയാളത്തിൽ ഓൺലൈൻ ക്ലാസുകൾ", body: "വീട്ടിലിരുന്ന് ലൈവായി ചേരാം, അല്ലെങ്കിൽ പിന്നീട് റെക്കോർഡിങ് കാണാം." },
      { title: "WhatsApp-ൽ ഒരു കോർഡിനേറ്റർ", body: "സംശയങ്ങൾ, ഓർമ്മപ്പെടുത്തലുകൾ, ഫോളോ-അപ്പ്; യാത്ര ചെയ്യാതെ." },
      { title: "അടുത്തുള്ള പരീക്ഷാ കേന്ദ്രം", body: "ബോർഡോ യൂണിവേഴ്സിറ്റിയോ നിശ്ചയിക്കുന്ന കേന്ദ്രങ്ങളിലാണ് പരീക്ഷ. ഔദ്യോഗിക പട്ടികയിൽ നിങ്ങളുടേത് കണ്ടെത്താൻ മെന്റർ സഹായിക്കും." },
    ],
    only: "ഉദുമയിലെ ഓഫീസാണ് കേരളത്തിലെ ഞങ്ങളുടെ ഏക കേന്ദ്രം. മറ്റെല്ലാം ഓൺലൈനായതിനാൽ എവിടെ താമസിക്കുന്നു എന്നത് പ്രശ്നമല്ല.",
    ask: "നിങ്ങളുടെ ജില്ലയെക്കുറിച്ച് ചോദിക്കാം",
    wa: "നമസ്കാരം, ഞാൻ കേരളത്തിലാണ്. എന്റെ ജില്ലയിൽ നിന്ന് എങ്ങനെ ചേരാം എന്ന് അറിയണം.",
    contact: "ബന്ധപ്പെടാനും സമയവും",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/kerala-centers">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/kerala-centers", C[lang].title, C[lang].meta);
}

export default async function KeralaCentres({ params }: PageProps<"/[lang]/kerala-centers">) {
  const lang = await langOf(params);
  const c = C[lang];
  const crumbs = [{ label: c.title, path: "/kerala-centers" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section id="base" title={c.baseH}>
        <p>
          <strong>{ADDRESS[lang]}</strong>
        </p>
        <p>{OFFICE_HOURS[lang]}</p>
        <p>
          <a href={MAP_URL} rel="noopener noreferrer">
            {c.map}
          </a>
        </p>
        <p>
          <a href={localePath(lang, "/contact")}>{c.contact}</a>
        </p>
      </Section>
      <Section id="districts" title={c.districtsH}>
        <Steps items={c.steps} />
        <p style={{ marginTop: "1rem" }}>{c.only}</p>
        <CtaRow>
          <WhatsAppButton lang={lang} text={c.wa} label={c.ask} variant="primary" />
        </CtaRow>
      </Section>
    </>
  );
}
