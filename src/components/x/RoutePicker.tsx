/**
 * Home route picker: "Where are you now?" Five plain choices, each opening
 * the programmes that fit. Server-rendered <details>, so it works without
 * JavaScript and sends nothing anywhere. (Replaced the eligibility checker,
 * removed at the academy's request on 2026-12-06.)
 */
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { programmes, type ProgrammeSlug } from "@/content/programmes";
import { whatsappHref } from "@/components/site/ui";

type Choice = { id: string; label: Record<Lang, string>; note: Record<Lang, string>; slugs: ProgrammeSlug[] };

const CHOICES: Choice[] = [
  {
    id: "no-10th",
    label: { en: "I haven't finished 10th", ml: "പത്താം ക്ലാസ് പൂർത്തിയാക്കിയിട്ടില്ല" },
    note: { en: "Finish your 10th in about six months, through NIOS or BOSSE / Jamia Urdu.", ml: "NIOS അല്ലെങ്കിൽ BOSSE / ജാമിഅ ഉർദു വഴി ഏകദേശം ആറു മാസത്തിൽ പത്താം ക്ലാസ് പൂർത്തിയാക്കാം." },
    slugs: ["nios-10th-secondary", "bosse-jamia-urdu"],
  },
  {
    id: "10th",
    label: { en: "I passed 10th", ml: "പത്താം ക്ലാസ് ജയിച്ചു" },
    note: { en: "Next comes Plus Two: Science, Commerce or Humanities.", ml: "അടുത്തത് പ്ലസ് ടു: സയൻസ്, കൊമേഴ്സ് അല്ലെങ്കിൽ ഹ്യുമാനിറ്റീസ്." },
    slugs: ["nios-plus-two", "bosse-jamia-urdu"],
  },
  {
    id: "plus-two",
    label: { en: "I passed Plus Two", ml: "പ്ലസ് ടു ജയിച്ചു" },
    note: { en: "Choose a degree: BA, BCom, BBA or BCA, from a central, Kerala or private university.", ml: "ഒരു ഡിഗ്രി തിരഞ്ഞെടുക്കാം: BA, BCom, BBA, BCA; കേന്ദ്ര, കേരള, സ്വകാര്യ സർവകലാശാലകളിൽ നിന്ന്." },
    slugs: ["ignou-programs", "sngou-calicut-programs", "jain-university-online", "subharti-university-online"],
  },
  {
    id: "degree",
    label: { en: "I have a degree", ml: "ഡിഗ്രിയുണ്ട്" },
    note: { en: "A postgraduate degree: MA, MCom, MBA or MCA.", ml: "പിജി: MA, MCom, MBA, MCA." },
    slugs: ["ignou-programs", "jain-university-online"],
  },
];

const T = {
  en: { q: "Where are you now?", unsure: "I'm not sure / some subjects are pending", unsureNote: "Tell a counsellor what you have finished. They will tell you, honestly, which route is quickest for you.", talk: "Talk to a counsellor on WhatsApp", hello: "Hello, I'm not sure which course fits me. Can you help?" },
  ml: { q: "നിങ്ങൾ ഇപ്പോൾ എവിടെയാണ്?", unsure: "ഉറപ്പില്ല / ചില വിഷയങ്ങൾ ബാക്കിയുണ്ട്", unsureNote: "എന്തൊക്കെ പൂർത്തിയാക്കി എന്ന് കൗൺസിലറോട് പറയൂ. ഏറ്റവും വേഗമുള്ള വഴി ഏതെന്ന് സത്യസന്ധമായി പറഞ്ഞുതരും.", talk: "WhatsApp-ൽ കൗൺസിലറോട് സംസാരിക്കാം", hello: "നമസ്കാരം, എനിക്ക് യോജിച്ച കോഴ്സ് ഏതെന്ന് ഉറപ്പില്ല. സഹായിക്കാമോ?" },
};

export function RoutePicker({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <div className="x-route">
      <p className="x-route-q">{t.q}</p>
      {CHOICES.map((c) => (
        <details key={c.id} className="x-route-item">
          <summary>
            <span>{c.label[lang]}</span>
            <span className="x-route-chev" aria-hidden="true" />
          </summary>
          <div className="x-route-body">
            <p>{c.note[lang]}</p>
            <ul>
              {c.slugs.map((s) => (
                <li key={s}>
                  <a href={localePath(lang, `/courses/${s}`)}>
                    <strong>{programmes[s].name[lang]}</strong>
                    <span>{programmes[s].summary[lang]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </details>
      ))}
      <details className="x-route-item">
        <summary>
          <span>{t.unsure}</span>
          <span className="x-route-chev" aria-hidden="true" />
        </summary>
        <div className="x-route-body">
          <p>{t.unsureNote}</p>
          <a className="x-btn x-btn-primary" href={whatsappHref(t.hello)} target="_blank" rel="noopener noreferrer">
            {t.talk}
          </a>
        </div>
      </details>
    </div>
  );
}
