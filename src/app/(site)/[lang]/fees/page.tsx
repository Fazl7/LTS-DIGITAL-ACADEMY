/**
 * Fees. Academy decision (2026-12-06): no fee amounts on the website. Fees
 * depend on the programme, board or university and subjects, so every
 * programme gets a "Talk to a counsellor" call and WhatsApp button.
 * Payment is by bank transfer or UPI only; the site never takes payment.
 */
import type { Metadata } from "next";
import { PROGRAMME_SLUGS, programmes } from "@/content/programmes";
import { PHONE_DISPLAY, PHONE_TEL, UAE_DISPLAY, UAE_TEL } from "@/content/contact";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { CardGrid, Card, JsonLd, PageHeader, RuleBox, Section, whatsappHref } from "@/components/site/ui";

const C = {
  en: {
    title: "Fees",
    meta: "Fees for Live to Smile programmes depend on your course, board or university and subjects. Talk to a counsellor by call or WhatsApp for the full fee. Pay by UPI or bank transfer only.",
    intro: "Your fee depends on the programme, the board or university, and the subjects you choose. Instead of a price list that may not fit your case, a counsellor explains the full fee for your route, including what the board or university charges, before you join.",
    talk: "Talk to a counsellor",
    call: "Call",
    through: "Through",
    more: "Know more",
    waText: (n: string) => `Hello, I'd like to know the fee for ${n}.`,
    includesH: "What the counsellor tells you",
    includes: [
      "The full fee for your programme, and what it covers: classes, recordings, study material, mentoring and coordinator support.",
      "Fees paid to the board or university (registration, exam fees) and whether they are part of your fee.",
      "The payment dates, so there are no surprises later.",
    ],
    payH: "How you pay",
    pay: [
      "By UPI or bank transfer only, to the academy's account. A counsellor shares the details when you take admission.",
      "This website never asks for card, UPI PIN or bank details, and we never take payment through a link sent by an unknown number.",
      "Keep the transaction reference. You get a receipt for every payment.",
    ],
    refund: "If something goes wrong on our side, read our refund policy.",
    refundLink: "Refund policy",
    gulf: "In the Gulf? Call or WhatsApp our UAE helpdesk:",
  },
  ml: {
    title: "ഫീസ്",
    meta: "ലിവ് ടു സ്മൈൽ കോഴ്സുകളുടെ ഫീസ് കോഴ്സ്, ബോർഡ് അല്ലെങ്കിൽ യൂണിവേഴ്സിറ്റി, വിഷയങ്ങൾ എന്നിവ അനുസരിച്ച് മാറും. മുഴുവൻ ഫീസ് അറിയാൻ കൗൺസിലറെ വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്യുക. UPI അല്ലെങ്കിൽ ബാങ്ക് ട്രാൻസ്ഫർ മാത്രം.",
    intro: "കോഴ്സ്, ബോർഡ് അല്ലെങ്കിൽ യൂണിവേഴ്സിറ്റി, തിരഞ്ഞെടുക്കുന്ന വിഷയങ്ങൾ എന്നിവ അനുസരിച്ചാണ് ഫീസ്. എല്ലാവർക്കും ചേരാത്ത ഒരു വിലപ്പട്ടികയ്ക്കു പകരം, ബോർഡോ യൂണിവേഴ്സിറ്റിയോ ഈടാക്കുന്നതുൾപ്പെടെ നിങ്ങളുടെ മുഴുവൻ ഫീസും ചേരുന്നതിനു മുൻപ് കൗൺസിലർ വിശദീകരിക്കും.",
    talk: "കൗൺസിലറോട് സംസാരിക്കാം",
    call: "വിളിക്കാം",
    through: "വഴി",
    more: "കൂടുതൽ അറിയാം",
    waText: (n: string) => `നമസ്കാരം, ${n}-ന്റെ ഫീസ് അറിയണം.`,
    includesH: "കൗൺസിലർ പറഞ്ഞുതരുന്നത്",
    includes: [
      "നിങ്ങളുടെ കോഴ്സിന്റെ മുഴുവൻ ഫീസും അതിൽ ഉൾപ്പെടുന്നവയും: ക്ലാസുകൾ, റെക്കോർഡിങ്ങുകൾ, പഠന സാമഗ്രികൾ, മെന്ററിങ്, കോർഡിനേറ്റർ സഹായം.",
      "ബോർഡിനോ യൂണിവേഴ്സിറ്റിക്കോ അടയ്ക്കുന്ന ഫീസുകൾ (രജിസ്ട്രേഷൻ, പരീക്ഷാ ഫീസ്), അവ നിങ്ങളുടെ ഫീസിൽ ഉൾപ്പെടുന്നുണ്ടോ എന്നും.",
      "അടയ്ക്കേണ്ട തീയതികൾ, പിന്നീട് അപ്രതീക്ഷിതമായി ഒന്നും വരാതിരിക്കാൻ.",
    ],
    payH: "എങ്ങനെ അടയ്ക്കാം",
    pay: [
      "UPI അല്ലെങ്കിൽ ബാങ്ക് ട്രാൻസ്ഫർ വഴി മാത്രം, അക്കാദമിയുടെ അക്കൗണ്ടിലേക്ക്. അഡ്മിഷൻ എടുക്കുമ്പോൾ കൗൺസിലർ വിവരങ്ങൾ നൽകും.",
      "ഈ വെബ്സൈറ്റ് ഒരിക്കലും കാർഡ്, UPI PIN, ബാങ്ക് വിവരങ്ങൾ ചോദിക്കില്ല. അറിയാത്ത നമ്പറിൽ നിന്ന് വരുന്ന ലിങ്ക് വഴി ഞങ്ങൾ പണം വാങ്ങാറില്ല.",
      "ട്രാൻസാക്ഷൻ റഫറൻസ് സൂക്ഷിക്കുക. ഓരോ പേയ്മെന്റിനും രസീത് ലഭിക്കും.",
    ],
    refund: "ഞങ്ങളുടെ ഭാഗത്ത് പിഴവ് സംഭവിച്ചാൽ, റീഫണ്ട് നയം വായിക്കുക.",
    refundLink: "റീഫണ്ട് നയം",
    gulf: "ഗൾഫിലാണോ? UAE ഹെൽപ്‌ഡെസ്കിൽ വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്യാം:",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/fees">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/fees", C[lang].title, C[lang].meta);
}

export default async function Fees({ params }: PageProps<"/[lang]/fees">) {
  const lang = await langOf(params);
  const c = C[lang];
  const L = (p: string) => localePath(lang, p);
  const crumbs = [{ label: c.title, path: "/fees" }];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section id="programmes">
        <CardGrid variant="course">
          {PROGRAMME_SLUGS.map((s) => {
            const p = programmes[s];
            return (
              <Card
                key={s}
                variant="course"
                title={p.cardName?.[lang] ?? p.name[lang]}
                href={L(`/courses/${s}`)}
                footer={
                  <>
                    <span className="course-through-label">{c.through}</span>
                    <span className="course-through-name">{p.provider[lang]}</span>
                  </>
                }
                linkLabel={c.more}
              >
                <p>{p.cardSummary?.[lang] ?? p.summary[lang]}</p>
                <div className="actions">
                  <a className="x-btn x-btn-primary x-btn-sm" href={whatsappHref(c.waText(p.name[lang]))} target="_blank" rel="noopener noreferrer">
                    <span className="x-btn-label">{c.talk}</span>
                  </a>
                  <a className="x-btn x-btn-ghost x-btn-sm" href={`tel:${PHONE_TEL}`}>
                    <span className="x-btn-label">
                      {c.call} {PHONE_DISPLAY}
                    </span>
                  </a>
                </div>
              </Card>
            );
          })}
        </CardGrid>
        <p className="small" style={{ marginTop: "1rem" }}>
          {c.gulf} <a href={`tel:${UAE_TEL}`}>{UAE_DISPLAY}</a>
        </p>
      </Section>
      <Section id="includes" title={c.includesH}>
        <ul className="prose">
          {c.includes.map((x) => (
            <li key={x.slice(0, 24)}>{x}</li>
          ))}
        </ul>
      </Section>
      <Section id="pay" title={c.payH}>
        <RuleBox lang={lang}>
          <ul>
            {c.pay.map((x) => (
              <li key={x.slice(0, 24)}>{x}</li>
            ))}
          </ul>
        </RuleBox>
        <p>
          {c.refund} <a href={L("/refund-policy")}>{c.refundLink}</a>
        </p>
      </Section>
    </>
  );
}
