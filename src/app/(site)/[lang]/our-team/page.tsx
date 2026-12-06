/**
 * Our Team (spec v2 §3). Academy decision (2026-12-06): leaders appear with
 * photo, name and title only; mentors and coordinators are not listed by
 * name. Instead the page explains how every learner is given a coordinator
 * and a mentor.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getTeam } from "@/lib/trust";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { COORDINATOR } from "@/content/programmes";
import { TeamGrid } from "@/components/site/proof";
import { Gap, JsonLd, PageHeader, Section, WhatsAppButton } from "@/components/site/ui";

const C = {
  en: {
    title: "Our team",
    meta: "The people who lead Live to Smile Digital Academy, and how every learner is given a coordinator and a mentor.",
    intro: "The people who lead the academy, and the coordinators and mentors who stay with every learner.",
    leaders: "Leadership",
    yoursH: "Your coordinator and your mentor",
    how: "See how we teach",
    ask: "Have a question before you join? Message the help desk and a counsellor will reply.",
  },
  ml: {
    title: "ഞങ്ങളുടെ ടീം",
    meta: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമിയെ നയിക്കുന്നവർ, ഓരോ പഠിതാവിനും കോർഡിനേറ്ററെയും മെന്ററെയും ലഭിക്കുന്ന രീതി.",
    intro: "അക്കാദമിയെ നയിക്കുന്നവരും ഓരോ പഠിതാവിനൊപ്പവും നിൽക്കുന്ന കോർഡിനേറ്റർമാരും മെന്റർമാരും.",
    leaders: "നേതൃത്വം",
    yoursH: "നിങ്ങളുടെ കോർഡിനേറ്ററും മെന്ററും",
    how: "ഞങ്ങൾ എങ്ങനെ പഠിപ്പിക്കുന്നു",
    ask: "ചേരുന്നതിനു മുൻപ് സംശയമുണ്ടോ? സഹായ ഡെസ്കിലേക്ക് സന്ദേശം അയക്കൂ, കൗൺസിലർ മറുപടി നൽകും.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/our-team">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/our-team", C[lang].title, C[lang].meta);
}

export default async function OurTeam({ params }: PageProps<"/[lang]/our-team">) {
  const lang = await langOf(params);
  const c = C[lang];
  const leaders = getTeam().filter((m) => m.leadership);
  const crumbs = [{ label: c.title, path: "/our-team" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      <Section id="leadership" title={c.leaders}>
        <TeamGrid team={leaders} lang={lang} empty={<Gap slot="leadership" />} />
      </Section>

      <Section id="coordinators" title={c.yoursH}>
        <div className="prose">
          {COORDINATOR.map((p) => (
            <p key={p.en.slice(0, 24)}>{p[lang]}</p>
          ))}
          <p>
            <a href={localePath(lang, "/how-we-teach")}>{c.how}</a>
          </p>
        </div>
      </Section>

      <Section>
        <p>{c.ask}</p>
        <div className="actions">
          <WhatsAppButton lang={lang} />
        </div>
      </Section>
    </>
  );
}
