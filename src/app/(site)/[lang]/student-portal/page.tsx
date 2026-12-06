/**
 * Student portal gateway (spec v2 §7 "LMS entry"). The academy's LMS is
 * Learnyst; learners sign in with email and password. Set LMS_URL to the
 * Learnyst link once the academy shares it (G08). No logins are handled
 * on this website.
 */
import type { Metadata } from "next";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { CtaRow, Gap, JsonLd, PageHeader, Section, WhatsAppButton } from "@/components/site/ui";

export const revalidate = 3600;

/** Set LMS_URL to the existing LMS (G08). Only an https URL is linked. */
const lmsUrl = () => {
  const u = process.env.LMS_URL ?? "";
  return /^https:\/\//.test(u) ? u : null;
};

const C = {
  en: {
    title: "Student portal",
    meta: "Already a student? Go to your classes, recordings and study material.",
    intro: "Already a student? Your classes, recordings and study material are in the student portal.",
    open: "Open the student portal",
    lmsGap: "Learnyst portal link (set LMS_URL)",
    lmsVisitor: "Your coordinator sends you the portal link on WhatsApp when you join.",
    howH: "How to sign in",
    how: ["Our learning portal runs on Learnyst.", "Sign in with the email address and password you set up at admission.", "Forgot your password? Use \"Forgot password\" on the sign-in page, or ask your coordinator."],
    helpH: "Trouble logging in?",
    help: "Message your coordinator on WhatsApp. Never share your password with anyone, including us.",
    ask: "Get login help on WhatsApp",
    wa: "Hello, I'm a student and need help logging in to the portal.",
  },
  ml: {
    title: "സ്റ്റുഡന്റ് പോർട്ടൽ",
    meta: "ഇപ്പോൾ വിദ്യാർത്ഥിയാണോ? നിങ്ങളുടെ ക്ലാസുകളും റെക്കോർഡിങ്ങുകളും പഠന സാമഗ്രികളും.",
    intro: "ഇപ്പോൾ വിദ്യാർത്ഥിയാണോ? നിങ്ങളുടെ ക്ലാസുകളും റെക്കോർഡിങ്ങുകളും പഠന സാമഗ്രികളും സ്റ്റുഡന്റ് പോർട്ടലിലുണ്ട്.",
    open: "സ്റ്റുഡന്റ് പോർട്ടൽ തുറക്കാം",
    lmsGap: "Learnyst portal link (set LMS_URL)",
    lmsVisitor: "ചേരുമ്പോൾ പോർട്ടൽ ലിങ്ക് നിങ്ങളുടെ കോർഡിനേറ്റർ WhatsApp-ൽ അയക്കും.",
    howH: "എങ്ങനെ ലോഗിൻ ചെയ്യാം",
    how: ["ഞങ്ങളുടെ ലേണിങ് പോർട്ടൽ Learnyst-ലാണ്.", "അഡ്മിഷൻ സമയത്ത് നൽകിയ ഇമെയിലും പാസ്‌വേഡും ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക.", "പാസ്‌വേഡ് മറന്നോ? ലോഗിൻ പേജിലെ \"Forgot password\" ഉപയോഗിക്കുക, അല്ലെങ്കിൽ കോർഡിനേറ്ററോട് ചോദിക്കുക."],
    helpH: "ലോഗിൻ ചെയ്യാൻ ബുദ്ധിമുട്ടുണ്ടോ?",
    help: "WhatsApp-ൽ കോർഡിനേറ്ററെ അറിയിക്കുക. പാസ്‌വേഡ് ആരുമായും പങ്കുവയ്ക്കരുത്, ഞങ്ങളുമായിപ്പോലും.",
    ask: "WhatsApp-ൽ ലോഗിൻ സഹായം",
    wa: "നമസ്കാരം, ഞാൻ വിദ്യാർത്ഥിയാണ്. പോർട്ടലിൽ ലോഗിൻ ചെയ്യാൻ സഹായം വേണം.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/student-portal">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/student-portal", C[lang].title, C[lang].meta);
}

export default async function StudentPortal({ params }: PageProps<"/[lang]/student-portal">) {
  const lang = await langOf(params);
  const c = C[lang];
  const url = lmsUrl();
  const crumbs = [{ label: c.title, path: "/student-portal" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />
      <Section>
        {url ? (
          <CtaRow>
            <a className="btn btn-primary" href={url} rel="noopener">
              {c.open}
            </a>
          </CtaRow>
        ) : (
          <p>
            <Gap id="G08" label={c.lmsGap}>
              {c.lmsVisitor}
            </Gap>
          </p>
        )}
      </Section>
      <Section id="how" title={c.howH}>
        <ol className="prose" style={{ listStyle: "decimal", paddingLeft: "1.25rem" }}>
          {c.how.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </Section>
      <Section id="help" title={c.helpH}>
        <p>{c.help}</p>
        <CtaRow>
          <WhatsAppButton lang={lang} text={c.wa} label={c.ask} />
        </CtaRow>
      </Section>
    </>
  );
}
