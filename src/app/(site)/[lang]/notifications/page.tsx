/**
 * Notifications (spec v2 §5 "Notice board", §6): exam dates and alerts,
 * each linked to the official notice and dated. Alerts by WhatsApp opt-in.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getNotices } from "@/lib/trust";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { LeadForm } from "@/components/site/LeadForm";
import { fmtDate } from "@/components/site/proof";
import { CheckedOn, Gap, JsonLd, PageHeader, Section } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Exam dates and notices",
    meta: "NIOS, IGNOU and university exam dates and notices, each linked to the official notice with the date we checked it.",
    intro: "Dates come from the official notices. Always open the official link before you act on a date.",
    official: "Official notice",
    empty: "Exam dates and notices from official sources",
    alertsH: "Get alerts on WhatsApp",
    alertsIntro: "We'll message you when a new exam date or deadline is announced for your course. Reply STOP any time.",
    alertsBtn: "Send me alerts",
    wa: "Hello, please send me exam date alerts.",
  },
  ml: {
    title: "പരീക്ഷാ തീയതികളും അറിയിപ്പുകളും",
    meta: "NIOS, IGNOU, യൂണിവേഴ്സിറ്റി പരീക്ഷാ തീയതികളും അറിയിപ്പുകളും, ഔദ്യോഗിക അറിയിപ്പിന്റെ ലിങ്കും പരിശോധിച്ച തീയതിയും സഹിതം.",
    intro: "തീയതികൾ ഔദ്യോഗിക അറിയിപ്പുകളിൽ നിന്നാണ്. ഒരു തീയതിയനുസരിച്ച് പ്രവർത്തിക്കും മുമ്പ് ഔദ്യോഗിക ലിങ്ക് തുറന്നു നോക്കുക.",
    official: "ഔദ്യോഗിക അറിയിപ്പ്",
    empty: "Exam dates and notices from official sources",
    alertsH: "WhatsApp-ൽ അറിയിപ്പുകൾ",
    alertsIntro: "നിങ്ങളുടെ കോഴ്സിന് പുതിയ പരീക്ഷാ തീയതിയോ അവസാന തീയതിയോ വന്നാൽ ഞങ്ങൾ അറിയിക്കും. എപ്പോൾ വേണമെങ്കിലും STOP എന്ന് മറുപടി നൽകാം.",
    alertsBtn: "അറിയിപ്പുകൾ അയക്കൂ",
    wa: "നമസ്കാരം, പരീക്ഷാ തീയതി അറിയിപ്പുകൾ അയക്കണം.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/notifications">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/notifications", C[lang].title, C[lang].meta);
}

export default async function Notifications({ params }: PageProps<"/[lang]/notifications">) {
  const lang = await langOf(params);
  const c = C[lang];
  const notices = getNotices();
  const crumbs = [{ label: c.title, path: "/notifications" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section id="notices">
        {notices.length ? (
          <ul className="stack">
            {notices.map((n) => (
              <li key={n.id} className="card">
                <p className="fee-kicker">
                  {n.board}
                  {n.date && (
                    <>
                      {" · "}
                      <time dateTime={n.date}>{fmtDate(n.date, lang)}</time>
                    </>
                  )}
                </p>
                <h2 style={{ fontSize: "1.2rem" }}>{n.title[lang]}</h2>
                <p className="small">
                  <a href={n.officialUrl} rel="noopener noreferrer">
                    {c.official}
                  </a>{" "}
                  · <CheckedOn date={n.checkedOn} lang={lang} />
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <Gap id="G02" label={c.empty} />
        )}
      </Section>
      <Section id="alerts" title={c.alertsH} intro={c.alertsIntro}>
        <LeadForm
          lang={lang}
          source="notifications"
          submitLabel={c.alertsBtn}
          withName={false}
          whatsappText={c.wa}
          privacyHref={localePath(lang, "/privacy-policy")}
          idPrefix="alerts"
        />
      </Section>
    </>
  );
}
