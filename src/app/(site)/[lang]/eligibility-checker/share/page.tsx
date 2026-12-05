/**
 * Share with family (spec v2 §6): one printable page of the recommended
 * route, fees and next steps. "Save as PDF" uses the phone's own print
 * dialog, which shapes Malayalam correctly (a generated PDF would not).
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { langOf } from "@/i18n/page";
import { answersFromParams, recommend } from "@/lib/checker/engine";
import { homeCopy } from "@/content/copy/home";
import { programmes, type ProgrammeSlug } from "@/content/programmes";
import { WHATSAPP_DISPLAY } from "@/content/contact";
import { getFees } from "@/lib/trust";
import { inr } from "@/components/site/FeeCard";
import { CheckedOn, Gap } from "@/components/site/ui";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = { title: "Your route", robots: { index: false, follow: false } };

const C = {
  en: {
    title: "A study route for you",
    none: "Answer the four questions in the eligibility checker first.",
    back: "Go to the checker",
    reasons: "Why this route",
    steps: "The steps",
    fees: "Fees",
    feeAsk: "Ask a mentor for the current fee.",
    goalNote: "Things to check",
    next: "Next steps",
    nextList: ["Talk to a mentor on WhatsApp to confirm the route.", "Ask which documents the board or university needs.", "Join a free demo class if you'd like to see a lesson first."],
    contact: "Live to Smile Digital Academy · Udma, Kasaragod · WhatsApp",
    print: "Print or save as PDF",
    printHint: "On a phone: share › Print › Save as PDF.",
    honest: "This is a guide, not an admission decision. Rules can change; a mentor confirms everything with you.",
  },
  ml: {
    title: "നിങ്ങൾക്കായുള്ള പഠനവഴി",
    none: "ആദ്യം യോഗ്യതാ പരിശോധനയിലെ നാല് ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകുക.",
    back: "പരിശോധനയിലേക്ക്",
    reasons: "എന്തുകൊണ്ട് ഈ വഴി",
    steps: "ചുവടുകൾ",
    fees: "ഫീസ്",
    feeAsk: "നിലവിലെ ഫീസ് മെന്ററോട് ചോദിക്കുക.",
    goalNote: "ഉറപ്പാക്കേണ്ടവ",
    next: "അടുത്ത ചുവടുകൾ",
    nextList: ["വഴി ഉറപ്പിക്കാൻ WhatsApp-ൽ ഒരു മെന്ററോട് സംസാരിക്കുക.", "ബോർഡിനോ യൂണിവേഴ്സിറ്റിക്കോ ഏതൊക്കെ രേഖകൾ വേണമെന്ന് ചോദിക്കുക.", "ഒരു ക്ലാസ് ആദ്യം കാണണമെങ്കിൽ സൗജന്യ ഡെമോ ക്ലാസിൽ ചേരുക."],
    contact: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി · ഉദുമ, കാസർകോട് · WhatsApp",
    print: "പ്രിന്റ് ചെയ്യാം / PDF ആയി സേവ് ചെയ്യാം",
    printHint: "ഫോണിൽ: ഷെയർ › പ്രിന്റ് › PDF ആയി സേവ് ചെയ്യുക.",
    honest: "ഇതൊരു മാർഗനിർദേശം മാത്രമാണ്, അഡ്മിഷൻ തീരുമാനമല്ല. നിയമങ്ങൾ മാറാം; എല്ലാം മെന്റർ നിങ്ങളോടൊപ്പം ഉറപ്പിക്കും.",
  },
};

export default async function Share({ params, searchParams }: PageProps<"/[lang]/eligibility-checker/share">) {
  const lang = await langOf(params);
  const c = C[lang];
  const t = homeCopy[lang].checker;
  const a = answersFromParams(await searchParams);
  const rec = recommend(a, lang);

  if (!rec) {
    return (
      <div className="share-page">
        <h1>{c.title}</h1>
        <p>{c.none}</p>
        <p>
          <a className="btn btn-primary" href={`${localePath(lang, "/eligibility-checker")}#checker`}>
            {c.back}
          </a>
        </p>
      </div>
    );
  }

  const slug = rec.route.programSlug as ProgrammeSlug | undefined;
  const fees = slug ? getFees(slug) : [];
  return (
    <article className="share-page">
      <p className="eyebrow">{c.contact} {WHATSAPP_DISPLAY}</p>
      <h1>{c.title}</h1>
      <p className="result-route">{rec.route.name}</p>
      {slug && programmes[slug] && <p className="muted">{programmes[slug].provider[lang]}</p>}
      {rec.cheaperOrFasterElsewhere && <p className="result-honest">{t.notOurs}</p>}
      {a.last && (
        <p>
          {t.q1} <strong>{t.last[a.last]}</strong>
          {a.goal && (
            <>
              {" · "}
              {t.q3} <strong>{t.goal[a.goal]}</strong>
            </>
          )}
          {a.mode && (
            <>
              {" · "}
              {t.q4} <strong>{t.mode[a.mode]}</strong>
            </>
          )}
        </p>
      )}

      <h2>{c.reasons}</h2>
      <ul>
        {rec.reasons.map((r) => (
          <li key={r.text}>{r.text}</li>
        ))}
      </ul>

      <h2>{c.steps}</h2>
      <ol>
        {rec.route.milestones.map((m) => (
          <li key={m.id}>{m.label}</li>
        ))}
      </ol>

      {rec.route.offeredByAcademy && (
        <>
          <h2>{c.fees}</h2>
          {fees.length ? (
            <ul>
              {fees.map((f) => (
                <li key={f.label.en}>
                  {f.label[lang]}: {inr(f.total)} (<CheckedOn date={f.lastChecked} lang={lang} />)
                </li>
              ))}
            </ul>
          ) : (
            <p>
              <Gap id="G01" label="fee">
                {c.feeAsk}
              </Gap>
            </p>
          )}
        </>
      )}

      <h2>{c.goalNote}</h2>
      <ul>
        {rec.cautions.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2>{c.next}</h2>
      <ol>
        {c.nextList.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>

      <p className="muted small">
        {c.honest} <CheckedOn date={rec.lastChecked} lang={lang} />
      </p>
      <div className="no-print actions">
        <PrintButton label={c.print} />
        <a className="btn btn-secondary" href={`${localePath(lang, "/eligibility-checker")}?${new URLSearchParams(Object.entries(a) as [string, string][]).toString()}#checker`}>
          {c.back}
        </a>
      </div>
      <p className="no-print muted small">{c.printHint}</p>
    </article>
  );
}
