/**
 * About (spec v2 §1, §3): the academy's own story — purpose, founding,
 * leadership, team and students. Authority items are dated and sourced.
 * Founding story and figures supplied by the academy on 2026-12-06
 * (src/content/academy.ts, content/milestones.json).
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getMilestones, getTeam } from "@/lib/trust";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { ProofStrip, TeamGrid, fmtDate } from "@/components/site/proof";
import { ACADEMY_FACTS, HEADING, HIGHLIGHTS, STORY } from "@/content/academy";
import { CtaRow, Gap, JsonLd, PageHeader, Section, Sources, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "About Live to Smile Digital Academy",
    meta: "Why we exist, who runs the academy and who we teach. Udma, Kasaragod, online since 2020.",
    crumb: "About us",
    intro: "An online academy in Malayalam for adults who want to finish what they started.",
    purposeH: "Why we exist",
    purpose: [
      "Many people in Kerala and the Gulf stopped studying because of work, family or money, not because they couldn't learn. Years later, a 10th, Plus Two or degree certificate still decides a job, a promotion, a visa or simply how they feel about themselves.",
      "We exist to give that second chance through online education in Malayalam: live classes you can join after work, recordings for the days you can't, and one coordinator who follows up with you from admission to result.",
    ],
    storyH: "Our story",
    todayH: "The academy today",
    whoH: "Who we teach",
    who: ["Learners returning to school after a gap", "Working adults studying around a job", "Homemakers restarting their studies", "Malayalis working in the Gulf"],
    leadH: "Leadership",
    leadEmpty: "Leadership profiles appear here once each leader has approved their photo and words.",
    teamLink: "Meet the whole team",
    milestonesH: "Milestones",
    milestonesEmpty: "Dated milestones, press and institutional mentions",
    proofH: "In numbers",
    approvalsH: "Approvals",
    approvals: "We are an authorised study centre for BOSSE and Jamia Urdu, Aligarh, and an independent learner-support provider for NIOS, IGNOU, Jain Online, Subharti University, SNGOU and the University of Calicut. Each one's status, in its own words and with the official source, is on one page.",
    approvalsLink: "Approvals and validity",
    ctaH: "Talk to us",
  },
  ml: {
    title: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമിയെക്കുറിച്ച്",
    meta: "ഞങ്ങൾ എന്തിന്, അക്കാദമി നടത്തുന്നത് ആര്, ആരെ പഠിപ്പിക്കുന്നു. ഉദുമ, കാസർകോട്, 2020 മുതൽ ഓൺലൈനിൽ.",
    crumb: "ഞങ്ങളെക്കുറിച്ച്",
    intro: "തുടങ്ങിവെച്ച പഠനം പൂർത്തിയാക്കാൻ ആഗ്രഹിക്കുന്ന മുതിർന്നവർക്കായി മലയാളത്തിലുള്ള ഒരു ഓൺലൈൻ അക്കാദമി.",
    purposeH: "ഞങ്ങൾ എന്തിന്",
    purpose: [
      "കേരളത്തിലും ഗൾഫിലുമുള്ള പലരും പഠനം നിർത്തിയത് പഠിക്കാൻ കഴിയാത്തതുകൊണ്ടല്ല; ജോലിയോ കുടുംബമോ പണമോ കാരണമാണ്. വർഷങ്ങൾക്കു ശേഷവും ഒരു ജോലിയോ പ്രൊമോഷനോ വിസയോ, സ്വന്തം ആത്മവിശ്വാസം പോലുമോ, പത്താം ക്ലാസിന്റെയോ പ്ലസ് ടുവിന്റെയോ ഡിഗ്രിയുടെയോ സർട്ടിഫിക്കറ്റിനെ ആശ്രയിച്ചിരിക്കുന്നു.",
      "ആ രണ്ടാം അവസരം മലയാളത്തിലുള്ള ഓൺലൈൻ വിദ്യാഭ്യാസത്തിലൂടെ നൽകാനാണ് ഞങ്ങൾ: ജോലി കഴിഞ്ഞ് ചേരാവുന്ന ലൈവ് ക്ലാസുകൾ, പറ്റാത്ത ദിവസങ്ങൾക്കായി റെക്കോർഡിങ്ങുകൾ, അഡ്മിഷൻ മുതൽ റിസൾട്ട് വരെ കൂടെയുള്ള ഒരു കോർഡിനേറ്റർ.",
    ],
    storyH: "ഞങ്ങളുടെ കഥ",
    todayH: "അക്കാദമി ഇന്ന്",
    whoH: "ഞങ്ങൾ ആരെ പഠിപ്പിക്കുന്നു",
    who: ["ഇടവേളയ്ക്കു ശേഷം പഠനത്തിലേക്ക് മടങ്ങുന്നവർ", "ജോലിക്കൊപ്പം പഠിക്കുന്നവർ", "പഠനം പുനരാരംഭിക്കുന്ന വീട്ടമ്മമാർ", "ഗൾഫിൽ ജോലി ചെയ്യുന്ന മലയാളികൾ"],
    leadH: "നേതൃത്വം",
    leadEmpty: "ഓരോരുത്തരും ഫോട്ടോയും വിവരങ്ങളും അംഗീകരിച്ചാൽ നേതൃത്വത്തിന്റെ വിവരങ്ങൾ ഇവിടെ കാണാം.",
    teamLink: "ടീമിനെ മുഴുവൻ പരിചയപ്പെടാം",
    milestonesH: "നാഴികക്കല്ലുകൾ",
    milestonesEmpty: "Dated milestones, press and institutional mentions",
    proofH: "സംഖ്യകളിൽ",
    approvalsH: "അംഗീകാരങ്ങൾ",
    approvals: "BOSSE-യുടെയും ജാമിഅ ഉർദു, അലിഗഢിന്റെയും അംഗീകൃത പഠന കേന്ദ്രവും NIOS, IGNOU, ജെയിൻ ഓൺലൈൻ, സുഭാർതി യൂണിവേഴ്സിറ്റി, SNGOU, കാലിക്കറ്റ് സർവകലാശാല എന്നിവയ്ക്ക് സ്വതന്ത്ര പഠന സഹായ സ്ഥാപനവുമാണ് ഞങ്ങൾ. ഓരോന്നിന്റെയും നില, അവരുടെ സ്വന്തം വാക്കുകളിൽ, ഔദ്യോഗിക ഉറവിടത്തോടെ ഒരു പേജിൽ.",
    approvalsLink: "അംഗീകാരങ്ങൾ",
    ctaH: "ഞങ്ങളോട് സംസാരിക്കാം",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/about", C[lang].title, C[lang].meta);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const lang = await langOf(params);
  const c = C[lang];
  const L = (p: string) => localePath(lang, p);
  const leaders = getTeam().filter((m) => m.leadership);
  const milestones = getMilestones();
  const crumbs = [{ label: c.crumb, path: "/about" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      <Section id="purpose" title={c.purposeH}>
        <div className="prose">
          {c.purpose.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="story" title={c.storyH}>
        <div className="prose">
          {STORY.map((s) => (
            <div key={s.h.en}>
              <h3>{s.h[lang]}</h3>
              {s.p.map((p) => (
                <p key={p.en.slice(0, 24)}>{p[lang]}</p>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section id="today" title={c.todayH}>
        <ul className="x-totals">
          <li>
            <b>{ACADEMY_FACTS.mentors}</b> {lang === "ml" ? "മെന്റർമാർ" : "mentors"}
          </li>
          <li>
            <b>{ACADEMY_FACTS.teachers}</b> {lang === "ml" ? "അധ്യാപകർ" : "teachers"}
          </li>
          <li>
            <b>{ACADEMY_FACTS.staff}</b> {lang === "ml" ? "സ്റ്റാഫ്" : "staff"}
          </li>
          <li>
            <b>{ACADEMY_FACTS.scholarships}</b> {lang === "ml" ? "സ്കോളർഷിപ്പുകൾ" : "scholarships awarded"}
          </li>
          <li>
            <b>{ACADEMY_FACTS.convocations}</b> {lang === "ml" ? "കോൺവൊക്കേഷനുകൾ" : "convocations"}
          </li>
        </ul>
        <div className="prose" style={{ marginTop: "1.25rem" }}>
          {HIGHLIGHTS.map((x) => (
            <p key={x.h.en}>
              <strong>{x.h[lang]}.</strong> {x.p[lang]}
            </p>
          ))}
          <p className="muted small">{ACADEMY_FACTS.source[lang]}</p>
        </div>
      </Section>

      <Section id="who" title={c.whoH}>
        <ul className="prose">
          {c.who.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </Section>

      <Section id="leadership" title={c.leadH}>
        <TeamGrid team={leaders} lang={lang} empty={<Gap slot="leadership">{c.leadEmpty}</Gap>} />
        <p style={{ marginTop: "1rem" }}>
          <a href={L("/our-team")}>{c.teamLink}</a>
        </p>
      </Section>

      <Section id="numbers" title={c.proofH}>
        <ProofStrip lang={lang} photos={8} />
      </Section>

      <Section id="milestones" title={c.milestonesH}>
        {milestones.length ? (
          <ol className="steps">
            {milestones.map((m, i) => (
              <li key={m.id}>
                <span className="steps-n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>
                    <time dateTime={m.date}>{m.date.length === 4 ? m.date : fmtDate(m.date, lang)}</time>
                  </h3>
                  <p>{m.text[lang]}</p>
                  <p className="muted small">
                    <Sources urls={[m.source]} lang={lang} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <Gap id="G03" label={c.milestonesEmpty} />
        )}
      </Section>

      <Section id="heading" title={HEADING.h[lang]}>
        <div className="prose">
          {HEADING.p.map((p) => (
            <p key={p.en.slice(0, 24)}>{p[lang]}</p>
          ))}
          <p>
            <em>{HEADING.motto[lang]}</em>
          </p>
        </div>
      </Section>

      <Section id="approvals" title={c.approvalsH}>
        <div className="prose">
          <p>{c.approvals}</p>
          <p>
            <a href={L("/approvals-validity")}>{c.approvalsLink}</a>
          </p>
        </div>
      </Section>

      <Section id="talk" title={c.ctaH}>
        <CtaRow>
          <WhatsAppButton lang={lang} variant="primary" />
          <a className="btn btn-secondary" href={L("/free-demo-class")}>
            {siteCopy[lang].nav.cta}
          </a>
        </CtaRow>
      </Section>
    </>
  );
}
