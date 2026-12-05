/**
 * Programme page (spec v2 §3, phase 4). Every rule and fee shows a
 * checked-on date and its source. Approval wording lives only on
 * /approvals-validity (rule 4). Unknowns are gaps, never guesses.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROGRAMME_SLUGS, programmes, END_TO_END, type ProgrammeSlug } from "@/content/programmes";
import { rules } from "@/lib/checker/engine";
import { localePath, LANGS } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getBatches, getFees, getStories, getTeam } from "@/lib/trust";
import { breadcrumbJsonLd, courseJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { FeeCard } from "@/components/site/FeeCard";
import { StoryCard, StudentCountLine, TeamGrid } from "@/components/site/proof";
import { CardGrid, CtaRow, Draft, Gap, JsonLd, PageHeader, RuleBox, Section, Sources, WhatsAppButton } from "@/components/site/ui";
import { ExecProgramme } from "@/components/x/Programme";
import { isV3Path } from "@/design/v3/routes";

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => PROGRAMME_SLUGS.map((slug) => ({ lang, slug })));

const C = {
  en: {
    courses: "Courses",
    whoH: "Who this is for",
    optionsH: "What you can study",
    eligH: "Who can join",
    eligIntro: "From the board's official pages. Rules change, so a mentor confirms your case before you apply.",
    eligDraft: "Rules are a draft until a mentor signs them off (G16).",
    sourcesDiffer: "Sources differ",
    eligGap: "Eligibility per programme from the university's official page",
    durationH: "Duration and subjects",
    durationGap: "Course duration and subject combinations",
    examH: "Exams, step by step",
    examIntro: "Exam forms, hall ticket, mock tests and the result: your coordinator walks you through each.",
    feesH: "Fees",
    feesNone: "Fees for this programme: ask a mentor on WhatsApp",
    feesCalc: "Work out instalments in the fee calculator",
    batchesH: "Class timings",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    gulf: "Suits Gulf learners",
    mentorsH: "Your mentors",
    storiesH: "Learners on this programme",
    approvalsH: "Approval and validity",
    approvals: "What this board or university's approval covers is on our approvals page, worded exactly as the official documents say.",
    approvalsLink: "Approvals and validity",
    officialH: "Official website",
    check: "Check if this route fits me",
    demo: "Book a free demo class",
    waText: (n: string) => `Hello, I'd like to know about ${n}.`,
  },
  ml: {
    courses: "കോഴ്സുകൾ",
    whoH: "ആർക്കുള്ളതാണ്",
    optionsH: "എന്തൊക്കെ പഠിക്കാം",
    eligH: "ആർക്കൊക്കെ ചേരാം",
    eligIntro: "ബോർഡിന്റെ ഔദ്യോഗിക പേജുകളിൽ നിന്ന്. നിയമങ്ങൾ മാറാം; അപേക്ഷിക്കും മുമ്പ് ഒരു മെന്റർ നിങ്ങളുടെ കാര്യം ഉറപ്പിക്കും.",
    eligDraft: "Rules are a draft until a mentor signs them off (G16).",
    sourcesDiffer: "ഉറവിടങ്ങളിൽ വ്യത്യാസമുണ്ട്",
    eligGap: "Eligibility per programme from the university's official page",
    durationH: "കാലാവധിയും വിഷയങ്ങളും",
    durationGap: "Course duration and subject combinations",
    examH: "പരീക്ഷ, ഓരോ ഘട്ടമായി",
    examIntro: "പരീക്ഷാ ഫോം, ഹാൾ ടിക്കറ്റ്, മോക്ക് ടെസ്റ്റുകൾ, റിസൾട്ട്: ഓരോന്നിലും കോർഡിനേറ്റർ കൂടെയുണ്ടാകും.",
    feesH: "ഫീസ്",
    feesNone: "ഈ കോഴ്സിന്റെ ഫീസ്: WhatsApp-ൽ മെന്ററോട് ചോദിക്കാം",
    feesCalc: "ഫീസ് കാൽക്കുലേറ്ററിൽ തവണകൾ കണക്കാക്കാം",
    batchesH: "ക്ലാസ് സമയം",
    weekdays: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"],
    gulf: "ഗൾഫിലുള്ളവർക്ക് യോജിച്ചത്",
    mentorsH: "നിങ്ങളുടെ മെന്റർമാർ",
    storiesH: "ഈ കോഴ്സ് പഠിച്ചവർ",
    approvalsH: "അംഗീകാരവും സാധുതയും",
    approvals: "ഈ ബോർഡിന്റെയോ യൂണിവേഴ്സിറ്റിയുടെയോ അംഗീകാരം എന്തിനൊക്കെ ബാധകമാണെന്ന് ഔദ്യോഗിക രേഖകളിലുള്ളതുപോലെ അംഗീകാരങ്ങൾ എന്ന പേജിൽ.",
    approvalsLink: "അംഗീകാരങ്ങൾ",
    officialH: "ഔദ്യോഗിക വെബ്സൈറ്റ്",
    check: "ഈ വഴി എനിക്ക് യോജിക്കുമോ എന്ന് നോക്കാം",
    demo: "സൗജന്യ ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യാം",
    waText: (n: string) => `നമസ്കാരം, ${n}-നെക്കുറിച്ച് അറിയണം.`,
  },
};

const isSlug = (s: string): s is ProgrammeSlug => (PROGRAMME_SLUGS as readonly string[]).includes(s);

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[slug]">): Promise<Metadata> {
  const lang = await langOf(params);
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const p = programmes[slug];
  return pageMeta(lang, `/courses/${slug}`, p.name[lang], p.summary[lang]);
}

export default async function Programme({ params }: PageProps<"/[lang]/courses/[slug]">) {
  const lang = await langOf(params);
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const p = programmes[slug];
  const c = C[lang];
  const L = (path: string) => localePath(lang, path);
  const fees = getFees(slug);
  const batches = getBatches(slug);
  const stories = getStories().filter((s) => s.programme === slug).slice(0, 3);
  const team = getTeam().filter((m) => !m.leadership).slice(0, 3);
  const crumbs = [
    { label: c.courses, path: "/courses" },
    { label: p.name[lang], path: `/courses/${slug}` },
  ];
  const examSteps = END_TO_END.filter((s) => ["exam-forms", "hall-ticket", "result"].includes(s.id));
  const checkerHref = `${L("/eligibility-checker")}?last=${p.levels.includes("pg") ? "degree" : p.levels.includes("degree") ? "12" : slug === "nios-plus-two" ? "10" : "8"}#checker`;
  // UI overhaul: rebuilt pages first (before-and-after), the rest after approval.
  if (isV3Path(`/courses/${slug}`)) return <ExecProgramme lang={lang} slug={slug} checkerHref={checkerHref} />;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome),
          courseJsonLd(lang, { slug, name: p.name[lang], description: p.summary[lang], provider: p.provider.en }),
        ]}
      />
      <PageHeader lang={lang} eyebrow={p.provider[lang]} title={p.name[lang]} intro={<p>{p.summary[lang]}</p>} crumbs={crumbs}>
        <p style={{ marginTop: "1rem" }}>
          <StudentCountLine lang={lang} />
        </p>
        <CtaRow>
          <a className="btn btn-primary" href={checkerHref}>
            {c.check}
          </a>
          <WhatsAppButton lang={lang} text={c.waText(p.name[lang])} />
        </CtaRow>
      </PageHeader>

      <Section id="who" title={c.whoH}>
        <ul className="prose">
          {p.whoFor.map((w) => (
            <li key={w.en}>{w[lang]}</li>
          ))}
        </ul>
      </Section>

      {p.options.length > 0 && (
        <Section id="options" title={c.optionsH}>
          <ul className="chips-row">
            {p.options.map((o) => (
              <li key={o.name.en} className="badge" style={{ border: "1.5px solid var(--line)" }}>
                {o.name[lang]}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="eligibility" title={c.eligH} intro={p.eligibility.length ? c.eligIntro : undefined}>
        {p.eligibility.length ? (
          <>
            {p.eligibility.map((e) => {
              const f = rules.facts[e.fact];
              return (
                <RuleBox key={e.fact} title={e.label[lang]} lang={lang} checkedOn={rules.lastChecked} source={f.sources}>
                  <p lang={lang === "ml" && !f.textMl ? "en" : undefined}>{lang === "ml" ? (f.textMl ?? f.text) : f.text}</p>
                  {f.conflict && (
                    <Draft lang={lang} note={c.sourcesDiffer}>
                      <p>{f.conflict}</p>
                    </Draft>
                  )}
                </RuleBox>
              );
            })}
            {rules.status === "draft" && (
              <p style={{ marginTop: "1rem" }}>
                <Gap id="G16" label={c.eligDraft} />
              </p>
            )}
          </>
        ) : (
          <Gap id="G17" label={c.eligGap}>
            {siteCopy[lang].askMentor}
          </Gap>
        )}
      </Section>

      <Section id="duration" title={c.durationH}>
        <Gap id="G17" label={c.durationGap}>
          {siteCopy[lang].askMentor}
        </Gap>
      </Section>

      <Section id="exams" title={c.examH} intro={c.examIntro}>
        <ol className="steps">
          {examSteps.map((s, i) => (
            <li key={s.id}>
              <span className="steps-n" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{s.title[lang]}</h3>
                <div className="steps-body">{s.body[lang]}</div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="fees" title={c.feesH}>
        {fees.length ? (
          <CardGrid>
            {fees.map((f) => (
              <FeeCard key={f.label.en} fee={f} lang={lang} />
            ))}
          </CardGrid>
        ) : (
          <p>
            <Gap id="G01" label="fees for this programme">
              <a href={`${L("/fees")}#${slug}`}>{c.feesNone}</a>
            </Gap>
          </p>
        )}
        <p style={{ marginTop: "1rem" }}>
          <a href={`${L("/fees")}?programme=${slug}#calculator`}>{c.feesCalc}</a>
        </p>
      </Section>

      <Section id="timings" title={c.batchesH}>
        {batches.length ? (
          <ul className="prose">
            {batches.map((b) => (
              <li key={b.id}>
                {b.label[lang]}: {b.days.map((d) => c.weekdays[d]).join(", ")}, {b.start}–{b.end} IST{b.gulfFriendly ? ` · ${c.gulf}` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <Gap id="G02" label="batch timings">
            {siteCopy[lang].askMentor}
          </Gap>
        )}
      </Section>

      {team.length > 0 && (
        <Section id="mentors" title={c.mentorsH}>
          <TeamGrid team={team} lang={lang} />
        </Section>
      )}

      {stories.length > 0 && (
        <Section id="stories" title={c.storiesH}>
          <CardGrid>
            {stories.map((s) => (
              <StoryCard key={s.id} s={s} lang={lang} programmeName={p.name[lang]} />
            ))}
          </CardGrid>
        </Section>
      )}

      <Section id="approvals" title={c.approvalsH}>
        <p className="prose">{c.approvals}</p>
        <p style={{ marginTop: "0.5rem" }}>
          <a href={`${L("/approvals-validity")}#${slug}`}>{c.approvalsLink}</a>
        </p>
        {p.official.length > 0 && (
          <p className="muted small" style={{ marginTop: "0.5rem" }}>
            {c.officialH}: <Sources urls={p.official} lang={lang} />
          </p>
        )}
      </Section>

      <Section id="start">
        <CtaRow>
          <a className="btn btn-primary" href={checkerHref}>
            {c.check}
          </a>
          <a className="btn btn-secondary" href={`${L("/free-demo-class")}?programme=${slug}`}>
            {c.demo}
          </a>
        </CtaRow>
      </Section>
    </>
  );
}
