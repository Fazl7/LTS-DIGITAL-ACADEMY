/**
 * Contact (spec v2 §3 "Hours", §5 "Front office"): WhatsApp first, hours in
 * India and Gulf time, address when supplied (G07), call-back form.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getHours } from "@/lib/trust";
import { shift } from "@/lib/hours";
import { breadcrumbJsonLd, orgJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { WHATSAPP_DISPLAY } from "@/content/contact";
import { LeadForm } from "@/components/site/LeadForm";
import { CtaRow, Gap, JsonLd, PageHeader, RuleBox, Section, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const DAYS = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  ml: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"],
};

const C = {
  en: {
    title: "Contact us",
    meta: "WhatsApp the Live to Smile help desk, see our hours in India and Gulf time, or ask for a call back.",
    intro: "The quickest way to reach us is WhatsApp. A mentor replies during help-desk hours.",
    waH: "WhatsApp help desk",
    wa: "For admissions, classes and anything else about your studies.",
    hoursH: "Help-desk hours",
    hoursEmpty: "Help-desk hours",
    th: ["Day", "India (IST)", "UAE / Oman", "Saudi / Qatar / Kuwait / Bahrain"],
    visitH: "Visit us",
    visit: "Udma, Kasaragod, Kerala.",
    addressGap: "Full address, map pin and office hours for Udma",
    feesH: "Fees",
    fees: "Every programme's fee, with what's included and the date we last checked it.",
    feesLink: "See fees",
    callbackH: "Ask for a call back",
    callbackBtn: "Call me back",
    callbackWa: "Hello, I asked for a call back on the website.",
  },
  ml: {
    title: "ബന്ധപ്പെടാം",
    meta: "ലിവ് ടു സ്മൈൽ സഹായ ഡെസ്കിലേക്ക് WhatsApp ചെയ്യാം, ഇന്ത്യൻ, ഗൾഫ് സമയത്തിൽ ഞങ്ങളുടെ സമയം കാണാം, അല്ലെങ്കിൽ തിരിച്ചു വിളിക്കാൻ ആവശ്യപ്പെടാം.",
    intro: "ഞങ്ങളെ ബന്ധപ്പെടാനുള്ള എളുപ്പവഴി WhatsApp ആണ്. സഹായ ഡെസ്ക് സമയത്ത് ഒരു മെന്റർ മറുപടി നൽകും.",
    waH: "WhatsApp സഹായ ഡെസ്ക്",
    wa: "അഡ്മിഷൻ, ക്ലാസുകൾ, പഠനവുമായി ബന്ധപ്പെട്ട എന്തിനും.",
    hoursH: "സഹായ ഡെസ്ക് സമയം",
    hoursEmpty: "Help-desk hours",
    th: ["ദിവസം", "ഇന്ത്യ (IST)", "UAE / ഒമാൻ", "സൗദി / ഖത്തർ / കുവൈത്ത് / ബഹ്റൈൻ"],
    visitH: "നേരിൽ വരാം",
    visit: "ഉദുമ, കാസർകോട്, കേരളം.",
    addressGap: "Full address, map pin and office hours for Udma",
    feesH: "ഫീസ്",
    fees: "ഓരോ കോഴ്സിന്റെയും ഫീസ്, എന്തൊക്കെ ഉൾപ്പെടുന്നു, അവസാനം പരിശോധിച്ച തീയതി.",
    feesLink: "ഫീസ് കാണാം",
    callbackH: "തിരിച്ചു വിളിക്കാൻ ആവശ്യപ്പെടാം",
    callbackBtn: "എന്നെ വിളിക്കൂ",
    callbackWa: "നമസ്കാരം, വെബ്സൈറ്റിൽ തിരിച്ചു വിളിക്കാൻ ആവശ്യപ്പെട്ടിട്ടുണ്ട്.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/contact", C[lang].title, C[lang].meta);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const lang = await langOf(params);
  const c = C[lang];
  const L = (p: string) => localePath(lang, p);
  const hours = getHours();
  const crumbs = [{ label: c.title, path: "/contact" }];

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome), orgJsonLd(lang)]} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      <Section id="whatsapp" title={c.waH}>
        <p className="stat-n" style={{ marginTop: "0.5rem" }}>
          {WHATSAPP_DISPLAY}
        </p>
        <p>{c.wa}</p>
        <CtaRow>
          <WhatsAppButton lang={lang} variant="primary" />
        </CtaRow>
      </Section>

      <Section id="hours" title={c.hoursH}>
        {hours.length ? (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  {c.th.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {hours.map((h) => (
                  <tr key={`${h.day}-${h.open}`}>
                    <th scope="row">{DAYS[lang][h.day]}</th>
                    <td>
                      {h.open}–{h.close}
                    </td>
                    <td>
                      {shift(h.open, "uae")}–{shift(h.close, "uae")}
                    </td>
                    <td>
                      {shift(h.open, "saudi")}–{shift(h.close, "saudi")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Gap id="G02" label={c.hoursEmpty}>
            {siteCopy[lang].hours.unknown}
          </Gap>
        )}
      </Section>

      <Section id="visit" title={c.visitH}>
        <RuleBox lang={lang}>
          <p>{c.visit}</p>
          <p>
            <Gap id="G07" label={c.addressGap} />
          </p>
        </RuleBox>
      </Section>

      <Section id="fees" title={c.feesH}>
        <p>{c.fees}</p>
        <p style={{ marginTop: "0.5rem" }}>
          <a href={L("/fees")}>{c.feesLink}</a>
        </p>
      </Section>

      <Section id="callback" title={c.callbackH}>
        <LeadForm lang={lang} source="callback" submitLabel={c.callbackBtn} whatsappText={c.callbackWa} privacyHref={L("/privacy-policy")} idPrefix="contact" withDetails />
      </Section>
    </>
  );
}
