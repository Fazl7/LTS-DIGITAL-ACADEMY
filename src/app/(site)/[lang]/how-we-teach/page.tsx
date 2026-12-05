/**
 * How We Teach (spec v2 §3 "Online education", "End-to-end support"):
 * the method as one path, and the eight steps from enquiry to result.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { END_TO_END, METHOD } from "@/content/programmes";
import { getBatchSlots, getPhotos } from "@/lib/trust";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { Gallery } from "@/components/site/proof";
import { Card, CardGrid, CtaRow, Gap, JsonLd, PageHeader, Section, Steps, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

const C = {
  en: {
    title: "How we teach",
    meta: "Live classes in Malayalam, recorded replays, assignment help, mock tests and one coordinator from admission to result.",
    intro: "Classes you can fit around work and home, and a person who keeps you on track.",
    methodH: "The method",
    pathH: "From enquiry to result",
    pathIntro: "Every learner follows the same eight steps, with a named coordinator.",
    coordinatorGap: "How coordinators are assigned and introduced",
    classroomH: "Inside a live class",
    classroomEmpty: "Real screenshots of live classes, shared with consent",
    timetableH: "Class timings",
    timetableEmpty: "Batch timings",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    gulf: "Suits Gulf learners",
    portalH: "The learning portal",
    portal: "Recorded classes and study material are on our learning portal, so you can catch up any time.",
    portalLink: "Student portal",
    tryH: "See it for yourself",
    demo: "Book a free demo class",
  },
  ml: {
    title: "ഞങ്ങളുടെ പഠനരീതി",
    meta: "മലയാളത്തിൽ ലൈവ് ക്ലാസുകൾ, റെക്കോർഡഡ് ക്ലാസുകൾ, അസൈൻമെന്റ് സഹായം, മോക്ക് ടെസ്റ്റുകൾ, അഡ്മിഷൻ മുതൽ റിസൾട്ട് വരെ ഒരു കോർഡിനേറ്റർ.",
    intro: "ജോലിക്കും വീട്ടുകാര്യങ്ങൾക്കുമിടയിൽ ചേരാവുന്ന ക്ലാസുകൾ, കൂടെ നിൽക്കുന്ന ഒരാളും.",
    methodH: "പഠനരീതി",
    pathH: "അന്വേഷണം മുതൽ റിസൾട്ട് വരെ",
    pathIntro: "ഓരോ പഠിതാവും ഒരേ എട്ട് ചുവടുകൾ, പേരുള്ള ഒരു കോർഡിനേറ്ററോടൊപ്പം.",
    coordinatorGap: "How coordinators are assigned and introduced",
    classroomH: "ഒരു ലൈവ് ക്ലാസിനുള്ളിൽ",
    classroomEmpty: "Real screenshots of live classes, shared with consent",
    timetableH: "ക്ലാസ് സമയം",
    timetableEmpty: "Batch timings",
    weekdays: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"],
    gulf: "ഗൾഫിലുള്ളവർക്ക് യോജിച്ചത്",
    portalH: "ലേണിങ് പോർട്ടൽ",
    portal: "റെക്കോർഡഡ് ക്ലാസുകളും പഠന സാമഗ്രികളും ലേണിങ് പോർട്ടലിൽ ഉണ്ട്; എപ്പോൾ വേണമെങ്കിലും പഠിക്കാം.",
    portalLink: "സ്റ്റുഡന്റ് പോർട്ടൽ",
    tryH: "നേരിട്ട് കണ്ടറിയാം",
    demo: "സൗജന്യ ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യാം",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/how-we-teach">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/how-we-teach", C[lang].title, C[lang].meta);
}

export default async function HowWeTeach({ params }: PageProps<"/[lang]/how-we-teach">) {
  const lang = await langOf(params);
  const c = C[lang];
  const L = (p: string) => localePath(lang, p);
  const classPhotos = getPhotos("live-class").concat(getPhotos("mentor-session"));
  const batches = getBatchSlots();
  const crumbs = [{ label: c.title, path: "/how-we-teach" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      <Section id="method" title={c.methodH}>
        <CardGrid>
          {METHOD.map((m) => (
            <Card key={m.title.en} title={m.title[lang]}>
              <p>{m.body[lang]}</p>
            </Card>
          ))}
        </CardGrid>
      </Section>

      <Section id="path" title={c.pathH} intro={c.pathIntro}>
        <Steps items={END_TO_END.map((s) => ({ title: s.title[lang], body: s.body[lang] }))} />
        <Gap id="G06" label={c.coordinatorGap} />
      </Section>

      <Section id="classroom" title={c.classroomH}>
        {classPhotos.length ? <Gallery photos={classPhotos} lang={lang} limit={6} /> : <Gap id="G04" label={c.classroomEmpty} />}
      </Section>

      <Section id="timings" title={c.timetableH}>
        {batches.length ? (
          <div className="table-wrap">
            <table className="table">
              <tbody>
                {batches.map((b) => (
                  <tr key={b.id}>
                    <th scope="row">{b.label[lang]}</th>
                    <td>{b.days.map((d) => c.weekdays[d]).join(", ")}</td>
                    <td>{b.start}–{b.end} IST</td>
                    <td>{b.gulfFriendly ? c.gulf : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Gap id="G02" label={c.timetableEmpty}>
            {siteCopy[lang].askMentor}
          </Gap>
        )}
      </Section>

      <Section id="portal" title={c.portalH}>
        <div className="prose">
          <p>{c.portal}</p>
          <p>
            <a href={L("/student-portal")}>{c.portalLink}</a>
          </p>
        </div>
      </Section>

      <Section id="try" title={c.tryH}>
        <CtaRow>
          <a className="btn btn-primary" href={L("/free-demo-class")}>
            {c.demo}
          </a>
          <WhatsAppButton lang={lang} />
        </CtaRow>
      </Section>
    </>
  );
}
