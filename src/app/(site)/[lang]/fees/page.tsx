/**
 * Fees (spec v2 §3 "Pricing", §6 calculator). Fees come only from
 * content/fees/<programme>.json, each with its fee-sheet date. Nothing hidden behind a form. The
 * calculator is a GET form (works with JS off) and never invents a plan:
 * it shows the instalments the team entered, and checks they add up.
 */
import type { Metadata } from "next";
import { PROGRAMME_SLUGS, programmes, type ProgrammeSlug } from "@/content/programmes";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getFees } from "@/lib/trust";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { FeeCard, inr } from "@/components/site/FeeCard";
import { Gap, JsonLd, PageHeader, RuleBox, Section, WhatsAppButton } from "@/components/site/ui";

const C = {
  en: {
    title: "Fees",
    meta: "Full fees for every Live to Smile programme, what's included, instalments and EMI, with the date we last checked each one.",
    intro: "The full fee for each programme, what it includes, and how you can pay. Every fee shows the date we last checked it.",
    ask: "Ask a mentor for this fee",
    askWa: (n: string) => `Hello, what is the fee for ${n}?`,
    calcH: "Fee calculator",
    calcIntro: "Pick a programme to see the full fee, what's included and the instalments.",
    programme: "Programme",
    option: "Course option",
    show: "Show",
    choose: "Choose…",
    total: "Full fee",
    plan: "Instalments",
    sum: "Instalments add up to",
    mismatch: "The instalments don't add up to the full fee. Please confirm with a mentor before paying.",
    noPlan: "Paid in full, or ask a mentor about instalments.",
    noFee: "This fee hasn't been added yet.",
    emiH: "Instalments and EMI, explained",
    emi: [
      "Instalments: you pay the fee in parts, on the dates shown on the fee card.",
      "EMI (monthly payments through a lender): if it is offered for a programme, its fee card says so, with the terms. Read the lender's terms before you sign.",
      "Board and university fees (for example NIOS registration and exam fees) are paid to the board or university. Each fee card says whether they are included.",
    ],
    payH: "Paying",
    pay: "This website never asks for card or bank details. A mentor explains how to pay when you take admission.",
    payGap: "Payment gateway and its policies",
  },
  ml: {
    title: "ഫീസ്",
    meta: "ലിവ് ടു സ്മൈലിന്റെ ഓരോ കോഴ്സിന്റെയും ആകെ ഫീസ്, ഉൾപ്പെടുന്നവ, തവണകൾ, EMI, അവസാനം പരിശോധിച്ച തീയതിയോടെ.",
    intro: "ഓരോ കോഴ്സിന്റെയും ആകെ ഫീസ്, അതിൽ എന്തൊക്കെ ഉൾപ്പെടുന്നു, എങ്ങനെ അടയ്ക്കാം. ഓരോ ഫീസും അവസാനം പരിശോധിച്ച തീയതിയോടെ.",
    ask: "ഈ ഫീസ് മെന്ററോട് ചോദിക്കാം",
    askWa: (n: string) => `നമസ്കാരം, ${n}-ന്റെ ഫീസ് എത്രയാണ്?`,
    calcH: "ഫീസ് കാൽക്കുലേറ്റർ",
    calcIntro: "ആകെ ഫീസ്, ഉൾപ്പെടുന്നവ, തവണകൾ എന്നിവ കാണാൻ ഒരു കോഴ്സ് തിരഞ്ഞെടുക്കുക.",
    programme: "കോഴ്സ്",
    option: "കോഴ്സ് ഓപ്ഷൻ",
    show: "കാണിക്കുക",
    choose: "തിരഞ്ഞെടുക്കുക…",
    total: "ആകെ ഫീസ്",
    plan: "തവണകൾ",
    sum: "തവണകളുടെ ആകെ",
    mismatch: "തവണകളുടെ ആകെ ഫീസുമായി ഒത്തുപോകുന്നില്ല. പണമടയ്ക്കും മുമ്പ് മെന്ററോട് ഉറപ്പിക്കുക.",
    noPlan: "ഒറ്റത്തവണയായി അടയ്ക്കാം, അല്ലെങ്കിൽ തവണകളെക്കുറിച്ച് മെന്ററോട് ചോദിക്കാം.",
    noFee: "ഈ ഫീസ് ഇതുവരെ ചേർത്തിട്ടില്ല.",
    emiH: "തവണകളും EMI-യും",
    emi: [
      "തവണകൾ: ഫീസ് കാർഡിൽ കാണിച്ചിരിക്കുന്ന തീയതികളിൽ ഫീസ് ഭാഗങ്ങളായി അടയ്ക്കാം.",
      "EMI (ധനകാര്യ സ്ഥാപനം വഴി മാസത്തവണ): ഒരു കോഴ്സിന് ലഭ്യമാണെങ്കിൽ, വ്യവസ്ഥകൾ സഹിതം അതിന്റെ ഫീസ് കാർഡിൽ ഉണ്ടാകും. ഒപ്പിടും മുമ്പ് അവരുടെ വ്യവസ്ഥകൾ വായിക്കുക.",
      "ബോർഡ്, യൂണിവേഴ്സിറ്റി ഫീസുകൾ (ഉദാ. NIOS രജിസ്ട്രേഷൻ, പരീക്ഷാ ഫീസ്) ബോർഡിനോ യൂണിവേഴ്സിറ്റിക്കോ ആണ് അടയ്ക്കുന്നത്. അവ ഉൾപ്പെടുന്നുണ്ടോ എന്ന് ഓരോ ഫീസ് കാർഡിലും ഉണ്ട്.",
    ],
    payH: "പണമടയ്ക്കൽ",
    pay: "ഈ വെബ്സൈറ്റ് ഒരിക്കലും കാർഡ്, ബാങ്ക് വിവരങ്ങൾ ചോദിക്കില്ല. അഡ്മിഷൻ എടുക്കുമ്പോൾ എങ്ങനെ അടയ്ക്കണമെന്ന് മെന്റർ പറഞ്ഞുതരും.",
    payGap: "Payment gateway and its policies",
  },
};

const isSlug = (s: unknown): s is ProgrammeSlug => typeof s === "string" && (PROGRAMME_SLUGS as readonly string[]).includes(s);

export async function generateMetadata({ params }: PageProps<"/[lang]/fees">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/fees", C[lang].title, C[lang].meta);
}

export default async function Fees({ params, searchParams }: PageProps<"/[lang]/fees">) {
  const lang = await langOf(params);
  const sp = await searchParams;
  const c = C[lang];
  const all = getFees();
  const chosen = isSlug(sp.programme) ? sp.programme : null;
  const options = chosen ? all.filter((f) => f.programmeSlug === chosen) : [];
  const optionIdx = Math.max(0, Math.min(options.length - 1, Number(sp.option) || 0));
  const fee = options[optionIdx] ?? null;
  const instalSum = fee ? fee.instalments.reduce((s, i) => s + i.amount, 0) : 0;
  const crumbs = [{ label: c.title, path: "/fees" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      {PROGRAMME_SLUGS.map((slug) => {
        const p = programmes[slug];
        const fs = all.filter((f) => f.programmeSlug === slug);
        return (
          <Section key={slug} id={slug} title={p.name[lang]}>
            {fs.length ? (
              <div className="card-grid">
                {fs.map((f) => (
                  <FeeCard key={f.label.en} fee={f} lang={lang} />
                ))}
              </div>
            ) : (
              <div style={{ marginTop: "0.75rem" }}>
                <Gap id="G01" label="fee, instalments, EMI">
                  <WhatsAppButton lang={lang} label={c.ask} text={c.askWa(p.name[lang])} />
                </Gap>
              </div>
            )}
          </Section>
        );
      })}

      <Section id="calculator" title={c.calcH} intro={c.calcIntro}>
        <form method="get" action={`${localePath(lang, "/fees")}#calculator`} className="form">
          <div className="field">
            <label htmlFor="calc-programme">{c.programme}</label>
            <select id="calc-programme" name="programme" defaultValue={chosen ?? ""}>
              <option value="">{c.choose}</option>
              {PROGRAMME_SLUGS.map((s) => (
                <option key={s} value={s}>
                  {programmes[s].name[lang]}
                </option>
              ))}
            </select>
          </div>
          {options.length > 1 && (
            <div className="field">
              <label htmlFor="calc-option">{c.option}</label>
              <select id="calc-option" name="option" defaultValue={String(optionIdx)}>
                {options.map((f, i) => (
                  <option key={f.label.en} value={i}>
                    {f.label[lang]}
                  </option>
                ))}
              </select>
            </div>
          )}
          <button className="btn btn-secondary" type="submit">
            {c.show}
          </button>
        </form>

        {chosen && (
          <div aria-live="polite">
            {fee ? (
              <RuleBox lang={lang} title={fee.label[lang]} checkedOn={fee.lastChecked}>
                <p className="fee-amount">
                  {c.total}: {inr(fee.total)}
                </p>
                {fee.instalments.length ? (
                  <>
                    <p className="fee-kicker">{c.plan}</p>
                    <ol className="prose">
                      {fee.instalments.map((i) => (
                        <li key={i.label.en}>
                          {i.label[lang]}: {inr(i.amount)}
                          {i.due ? ` (${i.due[lang]})` : ""}
                        </li>
                      ))}
                    </ol>
                    <p>
                      {c.sum}: <strong>{inr(instalSum)}</strong>
                    </p>
                    {instalSum !== fee.total && <p className="status status-warning">{c.mismatch}</p>}
                  </>
                ) : (
                  <p>{c.noPlan}</p>
                )}
                {fee.emiAvailable && fee.emiNote && <p>EMI: {fee.emiNote[lang]}</p>}
              </RuleBox>
            ) : (
              <RuleBox lang={lang}>
                <p>{c.noFee}</p>
                <div className="actions" style={{ marginTop: "0.5rem" }}>
                  <WhatsAppButton lang={lang} label={c.ask} text={c.askWa(programmes[chosen].name[lang])} />
                </div>
              </RuleBox>
            )}
          </div>
        )}
      </Section>

      <Section id="emi" title={c.emiH}>
        <ul className="prose">
          {c.emi.map((x) => (
            <li key={x.slice(0, 16)}>{x}</li>
          ))}
        </ul>
        <p className="muted small" style={{ marginTop: "1rem" }}>
          <Gap id="G01" label="EMI partner and terms" />
        </p>
      </Section>

      <Section id="paying" title={c.payH}>
        <p className="prose">{c.pay}</p>
        <p style={{ marginTop: "0.5rem" }}>
          <Gap id="G01" label={c.payGap} />
        </p>
      </Section>
    </>
  );
}
