/**
 * Home — "Grounded & Executive" redesign (navy, white, sand, lavender; the
 * new LTS logo). Same routes; content from /content (numbers, batches,
 * catalogue) and src/content/copy/exec.ts.
 *
 * Rhythm: hero and courses → university strip → graduate photo wall → audience,
 * finder/catalogue → journey/proof/batches → stories → fees/FAQ → contact/footer.
 *
 * Colour: every section declares its surface here, so red, black and yellow
 * take equal turns and never repeat back to back (convocation.css blends each
 * boundary): red hero → black courses band → yellow → black → red → black →
 * red → black → yellow → red → (yellow ribbon) → black → yellow → red → black
 * → yellow footer.
 */
import type { Metadata } from "next";
import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { WHATSAPP_NUMBER } from "@/content/contact";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getBatches, getCatalogue, getPhotos, getStories, getStudentCount } from "@/lib/trust";
import { orgJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/site/ui";
import { RoutePicker } from "@/components/x/RoutePicker";
import { SmileRibbon } from "@/components/x/ConvoArt";
import { Kicker, Title } from "@/components/x/brand";
import { Batches, Catalogue } from "@/components/x/interactive";
import { Contact, Convocations, Faq, Fees, Hero, Journey, Proof, Section, Stories, Unis, Who } from "@/components/x/sections";

export const revalidate = 3600;

const META = {
  en: {
    title: "Live to Smile Digital Academy · Online 10th, Plus Two, degree and PG",
    desc: "Finish 10th, Plus Two, a degree or a PG online, with live evening classes in Malayalam and a mentor from admission to result. For Kerala and the Gulf, since 2020.",
  },
  ml: {
    title: "ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി · ഓൺലൈൻ 10, പ്ലസ് ടു, ഡിഗ്രി, പിജി",
    desc: "പത്താം ക്ലാസ്, പ്ലസ് ടു, ഡിഗ്രി, പിജി ഓൺലൈനായി, മലയാളത്തിൽ ലൈവ് ക്ലാസുകളോടെ, ഒരു മെന്ററോടൊപ്പം. കേരളത്തിനും ഗൾഫിനും, 2020 മുതൽ.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/", META[lang].title, META[lang].desc);
}

/** One row per distinct time slot (batches repeat across programmes). */
function batchSlots(lang: "en" | "ml") {
  const seen = new Map<string, { label: string; start: string; end: string }>();
  for (const b of getBatches()) if (!seen.has(b.start)) seen.set(b.start, { label: b.label[lang] ?? b.label.en, start: b.start, end: b.end });
  return [...seen.values()];
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = await langOf(params);
  const x = EXEC[lang] as ExecCopy;
  const L = (p: string) => localePath(lang, p);
  const count = getStudentCount();
  const slots = batchSlots(lang);
  const catalogue = getCatalogue();

  return (
    <div className="x-page">
      <JsonLd data={orgJsonLd(lang)} />
      <Hero lang={lang} count={count} />
      <Unis lang={lang} surface="yellow" />
      <Convocations lang={lang} photos={getPhotos("convocation")} count={count} surface="black" />
      <Who lang={lang} surface="red" />

      <Section id="finder" tone="sand" labelledBy="finder-title" surface="black">
        <div className="x-split">
          <div className="x-head">
            <Kicker>{x.finder.kicker}</Kicker>
            <Title id="finder-title" a={x.finder.h} hi={x.finder.hi} />
            <p className="x-lead" data-reveal>
              {x.finder.sub}
            </p>
          </div>
          <div className="x-glass" data-reveal>
            <RoutePicker lang={lang} />
          </div>
        </div>
      </Section>

      <Section id="programmes" tone="white" labelledBy="cat-title" surface="red">
        <div className="x-head">
          <Kicker>{x.catalogue.kicker}</Kicker>
          <Title id="cat-title" a={x.catalogue.h} hi={x.catalogue.hi} />
          <p className="x-lead" data-reveal>
            {x.catalogue.sub}
          </p>
        </div>
        {catalogue.length ? (
          <Catalogue
            items={catalogue}
            copy={x.catalogue}
            lang={lang}
            waNumber={WHATSAPP_NUMBER}
            askTemplate={lang === "ml" ? "നമസ്കാരം, {course} കോഴ്സിനെക്കുറിച്ച് അറിയണം." : "Hello, I'd like to know about {course}."}
            moreHref={L("/courses/nios-10th-secondary")}
          />
        ) : null}
      </Section>

      <Journey lang={lang} steps={x.journey.steps} kicker={x.journey.kicker} h={x.journey.h} hi={x.journey.hi} surface="black" />
      <Proof lang={lang} count={count} batches={slots.length} surface="yellow" />

      <Section id="batches" tone="white" labelledBy="batches-title" surface="red">
        <div className="x-split">
          <div className="x-head">
            <Kicker>{x.batches.kicker}</Kicker>
            <Title id="batches-title" a={x.batches.h} hi={x.batches.hi} />
            <p className="x-lead" data-reveal>
              {x.batches.sub}
            </p>
          </div>
          <Batches slots={slots} copy={x.batches} lang={lang} />
        </div>
      </Section>

      <SmileRibbon />
      <Stories lang={lang} stories={getStories()} surface="black" />
      <Fees lang={lang} surface="yellow" />
      <Faq lang={lang} items={x.faq.items} surface="red" />
      <Contact lang={lang} surface="black" />
    </div>
  );
}
