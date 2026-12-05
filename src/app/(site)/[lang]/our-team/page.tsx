/**
 * Our Team (spec v2 §3): mentors, coordinators and support staff,
 * filterable by subject and language. Filters are a GET form (works with
 * JS off). Only approved, consented profiles appear.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getTeam } from "@/lib/trust";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { TeamGrid } from "@/components/site/proof";
import { Gap, JsonLd, PageHeader, Section, WhatsAppButton } from "@/components/site/ui";

const C = {
  en: {
    title: "Our team",
    meta: "The mentors, coordinators and support staff who teach and follow up with Live to Smile learners.",
    intro: "The people who teach your classes, answer your questions and follow up on your progress.",
    subject: "Subject",
    language: "Language",
    any: "Any",
    show: "Show",
    leaders: "Leadership",
    everyone: "Mentors, coordinators and support",
    none: "No one matches these filters.",
    empty: "Team profiles appear here once each person has approved their photo and details.",
    ask: "Not sure who to ask? Message the help desk and we'll connect you.",
  },
  ml: {
    title: "ഞങ്ങളുടെ ടീം",
    meta: "ലിവ് ടു സ്മൈൽ പഠിതാക്കളെ പഠിപ്പിക്കുകയും ഫോളോ-അപ്പ് ചെയ്യുകയും ചെയ്യുന്ന മെന്റർമാർ, കോർഡിനേറ്റർമാർ, സപ്പോർട്ട് ടീം.",
    intro: "നിങ്ങളുടെ ക്ലാസുകൾ എടുക്കുന്നവർ, സംശയങ്ങൾക്ക് മറുപടി നൽകുന്നവർ, നിങ്ങളുടെ പുരോഗതി അന്വേഷിക്കുന്നവർ.",
    subject: "വിഷയം",
    language: "ഭാഷ",
    any: "ഏതും",
    show: "കാണിക്കുക",
    leaders: "നേതൃത്വം",
    everyone: "മെന്റർമാർ, കോർഡിനേറ്റർമാർ, സപ്പോർട്ട്",
    none: "ഈ തിരഞ്ഞെടുപ്പിന് ആരുമില്ല.",
    empty: "ഓരോരുത്തരും ഫോട്ടോയും വിവരങ്ങളും അംഗീകരിച്ചാൽ ടീമിന്റെ വിവരങ്ങൾ ഇവിടെ കാണാം.",
    ask: "ആരോട് ചോദിക്കണമെന്ന് ഉറപ്പില്ലേ? സഹായ ഡെസ്കിലേക്ക് സന്ദേശം അയക്കൂ, ഞങ്ങൾ ബന്ധിപ്പിക്കാം.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/our-team">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/our-team", C[lang].title, C[lang].meta);
}

export default async function OurTeam({ params, searchParams }: PageProps<"/[lang]/our-team">) {
  const lang = await langOf(params);
  const sp = await searchParams;
  const c = C[lang];
  const all = getTeam();
  const subjects = [...new Set(all.flatMap((m) => m.subjects))].sort();
  const languages = [...new Set(all.flatMap((m) => m.languages))].sort();
  const subject = typeof sp.subject === "string" && subjects.includes(sp.subject) ? sp.subject : "";
  const language = typeof sp.language === "string" && languages.includes(sp.language) ? sp.language : "";
  const match = all.filter((m) => (!subject || m.subjects.includes(subject)) && (!language || m.languages.includes(language)));
  const leaders = match.filter((m) => m.leadership);
  const others = match.filter((m) => !m.leadership);
  const crumbs = [{ label: c.title, path: "/our-team" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      {all.length > 0 && (subjects.length > 0 || languages.length > 1) && (
        <Section>
          <form method="get" action={localePath(lang, "/our-team")} className="filter-row">
            {subjects.length > 0 && (
              <label>
                {c.subject}{" "}
                <select name="subject" defaultValue={subject} className="lite-toggle">
                  <option value="">{c.any}</option>
                  {subjects.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            )}
            {languages.length > 1 && (
              <label>
                {c.language}{" "}
                <select name="language" defaultValue={language} className="lite-toggle">
                  <option value="">{c.any}</option>
                  {languages.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            )}
            <button className="btn btn-secondary btn-sm" type="submit">
              {c.show}
            </button>
          </form>
        </Section>
      )}

      {all.length === 0 ? (
        <Section>
          <TeamGrid team={[]} lang={lang} empty={<Gap slot="team">{c.empty}</Gap>} />
        </Section>
      ) : match.length === 0 ? (
        <Section>
          <p>{c.none}</p>
        </Section>
      ) : (
        <>
          {leaders.length > 0 && (
            <Section id="leadership" title={c.leaders}>
              <TeamGrid team={leaders} lang={lang} />
            </Section>
          )}
          {others.length > 0 && (
            <Section id="team" title={c.everyone}>
              <TeamGrid team={others} lang={lang} />
            </Section>
          )}
        </>
      )}

      <Section>
        <p>{c.ask}</p>
        <div className="actions">
          <WhatsAppButton lang={lang} />
        </div>
      </Section>
    </>
  );
}
