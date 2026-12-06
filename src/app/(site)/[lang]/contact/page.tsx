/**
 * Contact (spec v2 §3 "Hours", §5 "Front office"): WhatsApp first, hours in
 * India and Gulf time, the Kerala office and UAE helpdesk, call-back form.
 * Details confirmed by the academy, 2026-12-06.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getHours } from "@/lib/trust";
import { shift } from "@/lib/hours";
import { breadcrumbJsonLd, orgJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { ADDRESS, EMAIL, MAP_URL, OFFICE_HOURS, OFFICE_PHONES, PHONE_DISPLAY, PHONE_TEL, SOCIAL, UAE_ADDRESS, UAE_DISPLAY, UAE_TEL, UAE_WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from "@/content/contact";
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
    keralaH: "Head office, Kerala",
    uaeH: "UAE helpdesk, Dubai",
    map: "Open the office location in Google Maps",
    callLabel: "Call",
    emailLabel: "Email",
    noOther: "This is our only office in Kerala. All classes are online, so you never need to travel.",
    uaeWa: "WhatsApp the UAE helpdesk",
    follow: "Follow us",
    feesH: "Fees",
    fees: "Fees depend on your programme and subjects. A counsellor explains the full fee by call or WhatsApp. Pay by UPI or bank transfer only.",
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
    keralaH: "ഹെഡ് ഓഫീസ്, കേരളം",
    uaeH: "UAE ഹെൽപ്‌ഡെസ്ക്, ദുബായ്",
    map: "ഓഫീസ് ലൊക്കേഷൻ Google Maps-ൽ തുറക്കാം",
    callLabel: "വിളിക്കാം",
    emailLabel: "ഇമെയിൽ",
    noOther: "കേരളത്തിൽ ഞങ്ങൾക്ക് ഈ ഒരു ഓഫീസ് മാത്രമേയുള്ളൂ. എല്ലാ ക്ലാസുകളും ഓൺലൈനായതിനാൽ യാത്ര ചെയ്യേണ്ടതില്ല.",
    uaeWa: "UAE ഹെൽപ്‌ഡെസ്കിലേക്ക് WhatsApp ചെയ്യാം",
    follow: "ഞങ്ങളെ പിന്തുടരാം",
    feesH: "ഫീസ്",
    fees: "കോഴ്സും വിഷയങ്ങളും അനുസരിച്ച് ഫീസ് മാറും. മുഴുവൻ ഫീസും കൗൺസിലർ ഫോണിലോ WhatsApp-ലോ വിശദീകരിക്കും. UPI അല്ലെങ്കിൽ ബാങ്ക് ട്രാൻസ്ഫർ മാത്രം.",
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
          <div className="table-wrap" tabIndex={0} role="region" aria-label={lang === "ml" ? "സമയപ്പട്ടിക" : "Timetable"}>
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
        <div className="x-body-grid">
          <RuleBox lang={lang} title={c.keralaH}>
            <p>{ADDRESS[lang]}</p>
            <p>{OFFICE_HOURS[lang]}</p>
            <p>
              <a href={MAP_URL} rel="noopener noreferrer">
                {c.map}
              </a>
            </p>
            <p>
              {c.callLabel}: <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
              {OFFICE_PHONES.map((ph) => (
                <span key={ph.tel}>
                  {" · "}
                  <a href={`tel:${ph.tel}`}>{ph.display}</a>
                </span>
              ))}
            </p>
            <p>
              {c.emailLabel}: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p className="small muted">{c.noOther}</p>
          </RuleBox>
          <RuleBox lang={lang} title={c.uaeH}>
            <p>{UAE_ADDRESS[lang]}</p>
            <p>
              {c.callLabel}: <a href={`tel:${UAE_TEL}`}>{UAE_DISPLAY}</a>
            </p>
            <p>
              <a href={`https://wa.me/${UAE_WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                {c.uaeWa}
              </a>
            </p>
          </RuleBox>
        </div>
        <p style={{ marginTop: "1rem" }}>
          {c.follow}:{" "}
          {SOCIAL.map((x, i) => (
            <span key={x.id}>
              {i > 0 && " · "}
              <a href={x.href} rel="noopener noreferrer">
                {x.label}
              </a>
            </span>
          ))}
        </p>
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
