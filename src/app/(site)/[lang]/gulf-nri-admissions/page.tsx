/**
 * Gulf / NRI admissions (spec v2 §6 block 10, §8): time-zone-friendly
 * batches, hours in Gulf time, overseas exam centres (official lists only)
 * and attestation as a question to ask first. No promises about
 * attestation or employer acceptance.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getBatchSlots, getHours } from "@/lib/trust";
import { shift } from "@/lib/hours";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { CtaRow, Gap, JsonLd, PageHeader, Section, Sources, Steps, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "Study from the Gulf: NRI admissions",
    meta: "Finish your 10th, Plus Two or degree from the UAE, Saudi Arabia or anywhere in the Gulf. Classes in Malayalam, recordings, Gulf-time help.",
    intro: "Many Malayalis in the Gulf want to finish a 10th, Plus Two or degree they started at home. You can study with us from wherever you work.",
    howH: "How it works from the Gulf",
    how: [
      { title: "Live classes, recorded", body: "Every live class is recorded, so a late or changing shift doesn't mean a missed lesson." },
      { title: "One coordinator", body: "The same person follows up with you on WhatsApp from admission to result." },
      { title: "Exams", body: "Exams are held at centres the board or university lists. Check the official list for centres near you before you join." },
    ],
    batchesH: "Gulf-friendly batches",
    batchesGap: "Gulf batch timings",
    hoursH: "When you can reach us, in Gulf time",
    hoursGap: "Help-desk hours",
    examH: "Overseas exam centres",
    exam: "Whether you can sit an exam outside India depends on the board or university and changes by session. We only point you to the official list; a mentor checks it with you.",
    attH: "Certificate attestation: ask first",
    att: [
      "If you need a certificate for a Gulf job, visa or promotion, ask your employer and the embassy what they accept before you choose a course.",
      "We help you prepare the questions to ask. We can't promise how any employer, embassy or authority will treat a certificate.",
    ],
    faq: [
      { q: "Can I study from the Gulf?", a: "Yes. Classes are online, in Malayalam, and every live class is recorded." },
      { q: "Will my certificate be accepted for my Gulf job?", a: "Ask your employer and the embassy what they accept before you join. We can't promise how any employer or authority will treat a certificate." },
      { q: "Where will I write the exam?", a: "At a centre the board or university lists for your session. Check the official list; a mentor checks it with you." },
    ],
    ask: "Ask a mentor on WhatsApp",
    wa: "Hello, I'm in the Gulf and want to know about studying with you.",
    demo: "Book a free demo class",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    zones: { india: "India", uae: "UAE", saudi: "Saudi" },
  },
  ml: {
    title: "ഗൾഫിൽ നിന്ന് പഠിക്കാം: NRI അഡ്മിഷൻ",
    meta: "UAE-യിൽ നിന്നോ സൗദിയിൽ നിന്നോ ഗൾഫിലെവിടെ നിന്നോ 10-ാം ക്ലാസ്, പ്ലസ് ടു, ഡിഗ്രി പൂർത്തിയാക്കാം. മലയാളത്തിൽ ക്ലാസുകൾ, റെക്കോർഡിങ്ങുകൾ.",
    intro: "നാട്ടിൽ തുടങ്ങിയ 10-ാം ക്ലാസോ പ്ലസ് ടുവോ ഡിഗ്രിയോ പൂർത്തിയാക്കാൻ ഗൾഫിലുള്ള പല മലയാളികളും ആഗ്രഹിക്കുന്നു. ജോലി ചെയ്യുന്നിടത്തു നിന്നുതന്നെ ഞങ്ങളോടൊപ്പം പഠിക്കാം.",
    howH: "ഗൾഫിൽ നിന്ന് എങ്ങനെ",
    how: [
      { title: "ലൈവ് ക്ലാസുകൾ, റെക്കോർഡിങ്ങോടെ", body: "ഓരോ ലൈവ് ക്ലാസും റെക്കോർഡ് ചെയ്യും; ഷിഫ്റ്റ് മാറിയാലും ക്ലാസ് നഷ്ടമാകില്ല." },
      { title: "ഒരു കോർഡിനേറ്റർ", body: "അഡ്മിഷൻ മുതൽ റിസൾട്ട് വരെ ഒരേ ആൾ WhatsApp-ൽ ഫോളോ-അപ്പ് ചെയ്യും." },
      { title: "പരീക്ഷകൾ", body: "ബോർഡോ യൂണിവേഴ്സിറ്റിയോ നിശ്ചയിക്കുന്ന കേന്ദ്രങ്ങളിലാണ് പരീക്ഷ. ചേരും മുമ്പ് അടുത്തുള്ള കേന്ദ്രങ്ങൾ ഔദ്യോഗിക പട്ടികയിൽ നോക്കുക." },
    ],
    batchesH: "ഗൾഫിന് യോജിച്ച ബാച്ചുകൾ",
    batchesGap: "Gulf batch timings",
    hoursH: "ഗൾഫ് സമയത്ത് ഞങ്ങളെ ബന്ധപ്പെടാവുന്ന സമയം",
    hoursGap: "Help-desk hours",
    examH: "വിദേശത്തെ പരീക്ഷാ കേന്ദ്രങ്ങൾ",
    exam: "ഇന്ത്യക്ക് പുറത്ത് പരീക്ഷ എഴുതാനാകുമോ എന്നത് ബോർഡിനെയോ യൂണിവേഴ്സിറ്റിയെയോ ആശ്രയിച്ചാണ്, ഓരോ സെഷനിലും മാറാം. ഞങ്ങൾ ഔദ്യോഗിക പട്ടിക മാത്രം കാണിച്ചുതരും; ഒരു മെന്റർ കൂടെ പരിശോധിക്കും.",
    attH: "സർട്ടിഫിക്കറ്റ് അറ്റസ്റ്റേഷൻ: ആദ്യം ചോദിക്കുക",
    att: [
      "ഗൾഫ് ജോലിക്കോ വിസയ്ക്കോ പ്രൊമോഷനോ സർട്ടിഫിക്കറ്റ് വേണമെങ്കിൽ, കോഴ്സ് തിരഞ്ഞെടുക്കും മുമ്പ് തൊഴിലുടമയോടും എംബസിയോടും അവർ എന്ത് സ്വീകരിക്കും എന്ന് ചോദിക്കുക.",
      "ചോദിക്കേണ്ട ചോദ്യങ്ങൾ തയ്യാറാക്കാൻ ഞങ്ങൾ സഹായിക്കും. ഏതെങ്കിലും തൊഴിലുടമയോ എംബസിയോ സർട്ടിഫിക്കറ്റ് എങ്ങനെ പരിഗണിക്കും എന്ന് ഞങ്ങൾക്ക് ഉറപ്പ് നൽകാനാവില്ല.",
    ],
    faq: [
      { q: "ഗൾഫിൽ നിന്ന് പഠിക്കാമോ?", a: "പഠിക്കാം. ക്ലാസുകൾ ഓൺലൈനായി, മലയാളത്തിൽ; ഓരോ ലൈവ് ക്ലാസും റെക്കോർഡ് ചെയ്യും." },
      { q: "എന്റെ ഗൾഫ് ജോലിക്ക് സർട്ടിഫിക്കറ്റ് സ്വീകരിക്കുമോ?", a: "ചേരും മുമ്പ് തൊഴിലുടമയോടും എംബസിയോടും ചോദിക്കുക. ഏതെങ്കിലും തൊഴിലുടമയോ അധികാരിയോ എങ്ങനെ പരിഗണിക്കും എന്ന് ഞങ്ങൾക്ക് ഉറപ്പ് നൽകാനാവില്ല." },
      { q: "പരീക്ഷ എവിടെ എഴുതും?", a: "നിങ്ങളുടെ സെഷനിൽ ബോർഡോ യൂണിവേഴ്സിറ്റിയോ പ്രഖ്യാപിക്കുന്ന കേന്ദ്രത്തിൽ. ഔദ്യോഗിക പട്ടിക നോക്കുക; ഒരു മെന്റർ കൂടെ പരിശോധിക്കും." },
    ],
    ask: "WhatsApp-ൽ മെന്ററോട് ചോദിക്കാം",
    wa: "നമസ്കാരം, ഞാൻ ഗൾഫിലാണ്. നിങ്ങളോടൊപ്പം പഠിക്കുന്നതിനെക്കുറിച്ച് അറിയണം.",
    demo: "സൗജന്യ ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യാം",
    weekdays: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"],
    zones: { india: "ഇന്ത്യ", uae: "UAE", saudi: "സൗദി" },
  },
};

const OFFICIAL = ["https://www.nios.ac.in/", "https://ignou.ac.in/"];

export async function generateMetadata({ params }: PageProps<"/[lang]/gulf-nri-admissions">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/gulf-nri-admissions", C[lang].title, C[lang].meta);
}

export default async function Gulf({ params }: PageProps<"/[lang]/gulf-nri-admissions">) {
  const lang = await langOf(params);
  const c = C[lang];
  const s = siteCopy[lang];
  const batches = getBatchSlots().filter((b) => b.gulfFriendly);
  const hours = getHours();
  const crumbs = [{ label: c.title, path: "/gulf-nri-admissions" }];

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(lang, crumbs, s.breadcrumbHome), faqJsonLd(c.faq)]} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section id="how" title={c.howH}>
        <Steps items={c.how} />
      </Section>
      <Section id="batches" title={c.batchesH}>
        {batches.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">{c.zones.india}</th>
                  <th scope="col">{c.zones.uae}</th>
                  <th scope="col">{c.zones.saudi}</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((b) => (
                  <tr key={b.id}>
                    <th scope="row">{b.label[lang]}</th>
                    <td>{b.start}–{b.end}</td>
                    <td>{shift(b.start, "uae")}–{shift(b.end, "uae")}</td>
                    <td>{shift(b.start, "saudi")}–{shift(b.end, "saudi")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="x-small">{batches[0].days.map((d) => c.weekdays[d]).join(", ")}</p>
          </div>
        ) : (
          <p>
            <Gap id="G02" label={c.batchesGap}>
              {s.askMentor}
            </Gap>
          </p>
        )}
      </Section>
      <Section id="hours" title={c.hoursH}>
        {hours.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">{c.zones.india}</th>
                  <th scope="col">{c.zones.uae}</th>
                  <th scope="col">{c.zones.saudi}</th>
                </tr>
              </thead>
              <tbody>
                {hours.map((h, i) => (
                  <tr key={i}>
                    <th scope="row">{c.weekdays[h.day]}</th>
                    <td>{h.open}–{h.close}</td>
                    <td>{shift(h.open, "uae")}–{shift(h.close, "uae")}</td>
                    <td>{shift(h.open, "saudi")}–{shift(h.close, "saudi")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>
            <Gap id="G02" label={c.hoursGap}>
              {s.askMentor}
            </Gap>
          </p>
        )}
      </Section>
      <Section id="exams" title={c.examH}>
        <p>{c.exam}</p>
        <p className="small">
          <Sources urls={OFFICIAL} lang={lang} />
        </p>
      </Section>
      <Section id="attestation" title={c.attH}>
        <div className="prose">
          {c.att.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>
      <Section id="faq" title="FAQ">
        <dl className="prose">
          {c.faq.map((f) => (
            <div key={f.q}>
              <dt style={{ fontWeight: 700 }}>{f.q}</dt>
              <dd style={{ margin: 0 }}>{f.a}</dd>
            </div>
          ))}
        </dl>
        <CtaRow>
          <WhatsAppButton lang={lang} text={c.wa} label={c.ask} variant="primary" />
          <a className="btn btn-secondary" href={localePath(lang, "/free-demo-class")}>
            {c.demo}
          </a>
        </CtaRow>
      </Section>
    </>
  );
}
