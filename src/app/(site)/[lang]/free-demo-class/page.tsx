/**
 * Free demo class (spec v2 §6): pick a stream and a slot, including
 * Gulf-friendly times, confirmed on WhatsApp. No payment details.
 * Slots come from content/batches.json; until then the
 * learner picks a preferred time window and a mentor proposes a slot.
 */
import type { Metadata } from "next";
import { PROGRAMME_SLUGS, programmes, type ProgrammeSlug } from "@/content/programmes";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getBatchSlots } from "@/lib/trust";
import { shift } from "@/lib/hours";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { LeadForm } from "@/components/site/LeadForm";
import { Gap, JsonLd, PageHeader, Section, Steps } from "@/components/site/ui";

const C = {
  en: {
    title: "Free demo class and guidance",
    meta: "Join a free live demo class in Malayalam. Pick your course and a time, including Gulf-friendly times. Confirmed on WhatsApp.",
    intro: "See a real class and talk your route through with a counsellor before you decide. It's free, you can ask for any time that suits you, and you don't need to pay or share any documents.",
    how: [
      { title: "Pick your course and a time", body: "Choose a batch below, or ask for any other time. Gulf-friendly times are marked." },
      { title: "Leave your WhatsApp number", body: "So we can send you the class link." },
      { title: "We confirm on WhatsApp", body: "A mentor confirms the slot and sends the link." },
    ],
    formH: "Your demo class",
    stream: "Course",
    choose: "Choose…",
    unsure: "Not sure yet",
    slot: "Time",
    gulf: "Gulf-friendly",
    preferred: "When suits you?",
    windows: [
      ["morning-ist", "Morning (India time)"],
      ["afternoon-ist", "Afternoon (India time)"],
      ["evening-ist", "Evening (India time)"],
      ["evening-gulf", "Evening (Gulf time)"],
      ["weekend", "Weekend"],
    ],
    slotsGap: "Demo slots (batch timings)",
    book: "Request my demo class",
    wa: "Hello, I requested a free demo class on the website.",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    uae: "UAE",
  },
  ml: {
    title: "സൗജന്യ ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യാം",
    meta: "മലയാളത്തിലുള്ള സൗജന്യ ലൈവ് ഡെമോ ക്ലാസിൽ ചേരാം. കോഴ്സും സമയവും തിരഞ്ഞെടുക്കാം, ഗൾഫ് സമയവും. WhatsApp-ൽ സ്ഥിരീകരിക്കും.",
    intro: "തീരുമാനിക്കും മുമ്പ് ഒരു യഥാർത്ഥ ക്ലാസ് കാണാം. സൗജന്യമാണ്; പണമോ രേഖകളോ വേണ്ട.",
    how: [
      { title: "കോഴ്സും സമയവും തിരഞ്ഞെടുക്കുക", body: "ഗൾഫിന് യോജിച്ച സമയങ്ങൾ അടയാളപ്പെടുത്തിയിട്ടുണ്ട്." },
      { title: "WhatsApp നമ്പർ നൽകുക", body: "ക്ലാസ് ലിങ്ക് അയക്കാൻ." },
      { title: "WhatsApp-ൽ സ്ഥിരീകരിക്കും", body: "ഒരു മെന്റർ സമയം ഉറപ്പിച്ച് ലിങ്ക് അയക്കും." },
    ],
    formH: "നിങ്ങളുടെ ഡെമോ ക്ലാസ്",
    stream: "കോഴ്സ്",
    choose: "തിരഞ്ഞെടുക്കുക…",
    unsure: "ഇതുവരെ ഉറപ്പില്ല",
    slot: "സമയം",
    gulf: "ഗൾഫിന് യോജിച്ചത്",
    preferred: "ഏത് സമയമാണ് സൗകര്യം?",
    windows: [
      ["morning-ist", "രാവിലെ (ഇന്ത്യൻ സമയം)"],
      ["afternoon-ist", "ഉച്ചയ്ക്ക് (ഇന്ത്യൻ സമയം)"],
      ["evening-ist", "വൈകുന്നേരം (ഇന്ത്യൻ സമയം)"],
      ["evening-gulf", "വൈകുന്നേരം (ഗൾഫ് സമയം)"],
      ["weekend", "വാരാന്ത്യം"],
    ],
    slotsGap: "Demo slots (batch timings)",
    book: "ഡെമോ ക്ലാസ് ആവശ്യപ്പെടാം",
    wa: "നമസ്കാരം, വെബ്സൈറ്റിൽ സൗജന്യ ഡെമോ ക്ലാസ് ആവശ്യപ്പെട്ടിട്ടുണ്ട്.",
    weekdays: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"],
    uae: "UAE",
  },
};

const isSlug = (s: unknown): s is ProgrammeSlug => typeof s === "string" && (PROGRAMME_SLUGS as readonly string[]).includes(s);

export async function generateMetadata({ params }: PageProps<"/[lang]/free-demo-class">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/free-demo-class", C[lang].title, C[lang].meta);
}

export default async function FreeDemo({ params, searchParams }: PageProps<"/[lang]/free-demo-class">) {
  const lang = await langOf(params);
  const sp = await searchParams;
  const c = C[lang];
  const pre = isSlug(sp.programme) ? sp.programme : "";
  const batches = getBatchSlots();
  const crumbs = [{ label: c.title, path: "/free-demo-class" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section>
        <Steps items={c.how} />
      </Section>
      <Section id="book" title={c.formH}>
        <LeadForm lang={lang} source="demo" submitLabel={c.book} whatsappText={c.wa} privacyHref={localePath(lang, "/privacy-policy")} idPrefix="demo">
          <div className="field">
            <label htmlFor="demo-programme">{c.stream}</label>
            <select id="demo-programme" name="programme" defaultValue={pre ? programmes[pre as keyof typeof programmes]?.name[lang] ?? "" : ""}>
              <option value="">{c.unsure}</option>
              {PROGRAMME_SLUGS.map((s) => (
                <option key={s} value={programmes[s].name[lang]}>
                  {programmes[s].name[lang]}
                </option>
              ))}
            </select>
          </div>
          {batches.length ? (
            <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend style={{ fontWeight: 600 }}>{c.slot}</legend>
              <div className="slots x-slots">
                {batches.map((b) => {
                  const label = `${b.label[lang]} · ${b.days.map((d) => c.weekdays[d]).join(", ")} ${b.start}–${b.end} IST (${c.uae} ${shift(b.start, "uae")})`;
                  return (
                    <label key={b.id} className="opt">
                      <input type="radio" name="slot" value={label} />
                      <span>
                        {label}
                        {b.gulfFriendly && <strong> · {c.gulf}</strong>}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ) : (
            <div className="field">
              <label htmlFor="demo-time">{c.preferred}</label>
              <select id="demo-time" name="preferredTime" defaultValue="">
                <option value="">{c.choose}</option>
                {c.windows.map(([v, l]) => (
                  <option key={v} value={l}>
                    {l}
                  </option>
                ))}
              </select>
              <p className="muted small">
                <Gap id="G02" label={c.slotsGap} />
              </p>
            </div>
          )}
        </LeadForm>
      </Section>
    </>
  );
}
