/** Courses directory (spec v2 §8): the five programmes, by level. */
import type { Metadata } from "next";
import { PROGRAMME_SLUGS, programmes, type Level } from "@/content/programmes";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { Card, CardGrid, CtaRow, JsonLd, PageHeader, Section, WhatsAppButton } from "@/components/site/ui";
import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { WHATSAPP_NUMBER } from "@/content/contact";
import { getCatalogue } from "@/lib/trust";
import { Catalogue } from "@/components/x/interactive";
import { Contact, Unis } from "@/components/x/sections";

export const revalidate = 3600;

const C = {
  en: {
    title: "Courses",
    meta: "Online 10th and Plus Two (NIOS), degrees and PG (IGNOU, JAIN Online, SVSU, SNGOU and Calicut CDOE), plus BOSSE and Jamia Urdu, taught in Malayalam with a mentor.",
    intro: "Every course is taught in Malayalam, with live classes, recordings and one coordinator who follows up with you.",
    levels: { school: "10th and Plus Two", degree: "Degrees", pg: "Postgraduate" } as Record<Level, string>,
    by: "Through",
    more: "Know more",
    unsure: "Not sure which one fits?",
    check: "Book a free demo and guidance",
  },
  ml: {
    title: "കോഴ്സുകൾ",
    meta: "ഓൺലൈൻ പത്താം ക്ലാസും പ്ലസ് ടുവും (NIOS), ഡിഗ്രി, പിജി (IGNOU, ജെയിൻ യൂണിവേഴ്സിറ്റി, SVSU, ടീംലീസ്), മലയാളത്തിൽ, ഒരു മെന്ററോടൊപ്പം.",
    intro: "എല്ലാ കോഴ്സുകളും മലയാളത്തിൽ: ലൈവ് ക്ലാസുകൾ, റെക്കോർഡിങ്ങുകൾ, നിങ്ങളെ ഫോളോ-അപ്പ് ചെയ്യുന്ന ഒരു കോർഡിനേറ്റർ.",
    levels: { school: "പത്താം ക്ലാസും പ്ലസ് ടുവും", degree: "ഡിഗ്രി", pg: "പിജി" } as Record<Level, string>,
    by: "വഴി",
    more: "കൂടുതൽ അറിയാം",
    unsure: "ഏതാണ് യോജിക്കുക എന്ന് ഉറപ്പില്ലേ?",
    check: "സൗജന്യ ഡെമോയും മാർഗനിർദേശവും",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/courses">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/courses", C[lang].title, C[lang].meta);
}

export default async function Courses({ params }: PageProps<"/[lang]/courses">) {
  const lang = await langOf(params);
  const c = C[lang];
  const crumbs = [{ label: c.title, path: "/courses" }];
  const levels: Level[] = ["school", "degree", "pg"];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Unis lang={lang} />
      <Section id="catalogue" title={(EXEC[lang] as ExecCopy).catalogue.h + " " + (EXEC[lang] as ExecCopy).catalogue.hi.replace(/\.$/, "")} intro={<p>{(EXEC[lang] as ExecCopy).catalogue.sub}</p>}>
        <Catalogue
          items={getCatalogue()}
          copy={(EXEC[lang] as ExecCopy).catalogue}
          lang={lang}
          waNumber={WHATSAPP_NUMBER}
          askTemplate={lang === "ml" ? "നമസ്കാരം, {course} കോഴ്സിനെക്കുറിച്ച് അറിയണം." : "Hello, I'd like to know about {course}."}
          moreHref={localePath(lang, "/courses/nios-10th-secondary")}
        />
      </Section>
      {levels.map((lv) => (
        <Section key={lv} id={lv} title={c.levels[lv]}>
          <CardGrid variant="course">
            {PROGRAMME_SLUGS.filter((s) => programmes[s].levels.includes(lv)).map((s) => {
              const p = programmes[s];
              return (
                <Card
                  key={s}
                  variant="course"
                  title={p.cardName?.[lang] ?? p.name[lang]}
                  href={localePath(lang, `/courses/${s}`)}
                  footer={
                    <>
                      <span className="course-through-label">{c.by}</span>
                      <span className="course-through-name">{p.provider[lang]}</span>
                    </>
                  }
                  linkLabel={c.more}
                >
                  <p>{p.cardSummary?.[lang] ?? p.summary[lang]}</p>
                </Card>
              );
            })}
          </CardGrid>
        </Section>
      ))}
      <Section id="unsure" title={c.unsure}>
        <CtaRow>
          <a className="x-btn x-btn-primary x-ripple" data-magnetic="" href={localePath(lang, "/free-demo-class")}>
            {c.check}
          </a>
          <WhatsAppButton lang={lang} />
        </CtaRow>
      </Section>
      <Contact lang={lang} />
    </>
  );
}
