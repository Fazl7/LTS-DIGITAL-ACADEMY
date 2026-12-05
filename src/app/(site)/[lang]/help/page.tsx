/**
 * Help: the assistant's search-and-FAQ mode as a plain page (spec v2 §7
 * cost ceiling, §9 works without JavaScript). A GET form searches the same
 * verified content the assistant uses. No model call, nothing stored.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { buildCorpus, retrieve } from "@/lib/assistant/knowledge";
import { checkInput, CANNED } from "@/lib/assistant/guards";
import { whatsappHrefFor } from "@/lib/assistant/links";
import { CheckedOn, CtaRow, PageHeader, Section } from "@/components/site/ui";

export const dynamic = "force-dynamic";

const C = {
  en: {
    title: "Help",
    meta: "Find answers about courses, fees, eligibility and classes from the academy's checked pages.",
    intro: "Search the academy's checked pages, or ask a mentor on WhatsApp.",
    label: "Your question",
    go: "Search",
    results: "From our checked pages",
    none: "Nothing on our checked pages matches that. A mentor can answer it.",
    common: "Common questions",
    faq: [
      ["Can I still finish my 10th or Plus Two?", "/eligibility-checker"],
      ["Which course fits me?", "/courses"],
      ["What are the fees?", "/fees"],
      ["How do classes work?", "/how-we-teach"],
      ["I live in the Gulf", "/gulf-nri-admissions"],
      ["Is the course approved?", "/approvals-validity"],
    ],
    wa: "WhatsApp a mentor",
  },
  ml: {
    title: "സഹായം",
    meta: "കോഴ്സുകൾ, ഫീസ്, യോഗ്യത, ക്ലാസുകൾ എന്നിവയെക്കുറിച്ചുള്ള ഉത്തരങ്ങൾ അക്കാദമി പരിശോധിച്ച പേജുകളിൽ നിന്ന്.",
    intro: "അക്കാദമി പരിശോധിച്ച പേജുകളിൽ തിരയാം, അല്ലെങ്കിൽ WhatsApp-ൽ മെന്ററോട് ചോദിക്കാം.",
    label: "നിങ്ങളുടെ ചോദ്യം",
    go: "തിരയുക",
    results: "പരിശോധിച്ച പേജുകളിൽ നിന്ന്",
    none: "പരിശോധിച്ച പേജുകളിൽ ഇതിന് ഉത്തരമില്ല. ഒരു മെന്റർ മറുപടി നൽകും.",
    common: "സാധാരണ ചോദ്യങ്ങൾ",
    faq: [
      ["ഇനിയും 10-ാം ക്ലാസോ പ്ലസ് ടുവോ പൂർത്തിയാക്കാമോ?", "/eligibility-checker"],
      ["എനിക്ക് യോജിച്ച കോഴ്സ് ഏത്?", "/courses"],
      ["ഫീസ് എത്ര?", "/fees"],
      ["ക്ലാസുകൾ എങ്ങനെ?", "/how-we-teach"],
      ["ഞാൻ ഗൾഫിലാണ്", "/gulf-nri-admissions"],
      ["കോഴ്സിന് അംഗീകാരമുണ്ടോ?", "/approvals-validity"],
    ],
    wa: "WhatsApp-ൽ മെന്ററോട്",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/help">): Promise<Metadata> {
  const lang = await langOf(params);
  return { ...pageMeta(lang, "/help", C[lang].title, C[lang].meta), robots: { index: false, follow: true } };
}

export default async function Help({ params, searchParams }: PageProps<"/[lang]/help">) {
  const lang = await langOf(params);
  const c = C[lang];
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const verdict = q ? checkInput(q) : null;
  const hits = verdict?.kind === "ok" ? retrieve(buildCorpus(lang), verdict.text, 6) : [];

  return (
    <>
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} />
      <Section>
        <form method="get" className="form" role="search">
          <div className="field">
            <label htmlFor="help-q">{c.label}</label>
            <input id="help-q" name="q" type="search" defaultValue={q} maxLength={600} />
          </div>
          <button className="btn btn-primary" type="submit">
            {c.go}
          </button>
        </form>
      </Section>
      {verdict && (
        <Section id="results" title={c.results}>
          {verdict.kind !== "ok" ? (
            <p role="status">{CANNED[lang][verdict.kind]}</p>
          ) : hits.length ? (
            <ul className="stack">
              {hits.map((h) => (
                <li key={h.id} className="card">
                  <h3>
                    <a href={h.url}>{h.title}</a>
                  </h3>
                  <p>{h.text.length > 280 ? `${h.text.slice(0, 280)}…` : h.text}</p>
                  {h.checkedOn && (
                    <p className="small">
                      <CheckedOn date={h.checkedOn} lang={lang} />
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p role="status">{c.none}</p>
          )}
        </Section>
      )}
      <Section id="faq" title={c.common}>
        <ul className="prose">
          {c.faq.map(([label, path]) => (
            <li key={path}>
              <a href={localePath(lang, path)}>{label}</a>
            </li>
          ))}
        </ul>
        <CtaRow>
          <a className="btn btn-secondary" href={whatsappHrefFor(lang)} rel="noopener noreferrer">
            {c.wa}
          </a>
        </CtaRow>
      </Section>
    </>
  );
}
