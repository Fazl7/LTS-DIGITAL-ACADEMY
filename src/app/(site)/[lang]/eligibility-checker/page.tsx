/**
 * Eligibility and credit-transfer checker (spec v2 §6, phase 5). Four steps,
 * plain reasons, "rules checked on" date, honest "cheaper elsewhere" note,
 * WhatsApp number only at the end with consent. Works as GET form with JS off.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { answersFromParams, rules } from "@/lib/checker/engine";
import { homeCopy } from "@/content/copy/home";
import { siteCopy } from "@/content/copy/site";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_DIRECTION } from "@/design/tokens";
import { Checker } from "@/components/checker/Checker";
import { CheckedOn, Gap, JsonLd, PageHeader } from "@/components/site/ui";

const C = {
  en: {
    title: "Check your eligibility",
    meta: "Four short questions to find your route: NIOS 10th or Plus Two, credit transfer, SAY exam, degree or PG. Rules dated and sourced.",
    intro: "Four short questions. No documents, no payment. We'll tell you the route that fits, and if a cheaper or faster route suits you better, we'll say so.",
    rules: "Rules checked on",
    draft: "Checker rules signed off by a mentor",
  },
  ml: {
    title: "യോഗ്യത പരിശോധിക്കാം",
    meta: "നിങ്ങളുടെ വഴി കണ്ടെത്താൻ നാല് ചെറിയ ചോദ്യങ്ങൾ: NIOS 10 അല്ലെങ്കിൽ പ്ലസ് ടു, ക്രെഡിറ്റ് ട്രാൻസ്ഫർ, SAY പരീക്ഷ, ഡിഗ്രി, പിജി. തീയതിയും ഉറവിടവും സഹിതം.",
    intro: "നാല് ചെറിയ ചോദ്യങ്ങൾ. രേഖകളോ പണമോ വേണ്ട. യോജിച്ച വഴി ഞങ്ങൾ പറയാം; ചെലവ് കുറഞ്ഞതോ വേഗമേറിയതോ ആയ മറ്റൊരു വഴി ഉണ്ടെങ്കിൽ അതും പറയും.",
    rules: "നിയമങ്ങൾ പരിശോധിച്ചത്",
    draft: "Checker rules signed off by a mentor",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/eligibility-checker">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/eligibility-checker", C[lang].title, C[lang].meta);
}

export default async function EligibilityChecker({ params, searchParams }: PageProps<"/[lang]/eligibility-checker">) {
  const lang = await langOf(params);
  const c = C[lang];
  const answers = answersFromParams(await searchParams);
  const crumbs = [{ label: c.title, path: "/eligibility-checker" }];
  const action = localePath(lang, "/eligibility-checker");

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs}>
        <p className="muted small" style={{ marginTop: "0.75rem" }}>
          <CheckedOn date={rules.lastChecked} lang={lang} /> · v{rules.version} {rules.status === "draft" && <Gap id="G16" label={c.draft} />}
        </p>
      </PageHeader>
      <section id="checker" className="checker-section" aria-label={homeCopy[lang].checker.title}>
        <Checker
          lang={lang}
          variant={SITE_DIRECTION}
          initial={answers}
          keep={{}}
          action={action}
          full
          privacyHref={localePath(lang, "/privacy-policy")}
          shareHref={localePath(lang, "/eligibility-checker/share")}
        />
      </section>
    </>
  );
}
