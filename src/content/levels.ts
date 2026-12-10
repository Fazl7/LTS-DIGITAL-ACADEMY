/**
 * The four level pages behind the home course pills and the footer:
 * /courses/10th, /courses/plus-two, /courses/degree, /courses/pg. One template
 * (src/components/x/LevelPage.tsx) reads this file.
 *
 * Nothing here is new fact: courses, durations and boards come from
 * programmes.ts, rules from rules.v1.json, stories from /content, FAQ
 * answers from the existing copy (exec.ts, the Gulf page). Where the data
 * has no answer (fees, documents for school levels) the page points to
 * WhatsApp instead of guessing.
 */
import type { L10n } from "@/i18n/config";
import type { rules } from "@/lib/checker/engine";
import type { BodyId } from "./bodies";
import { programmes, type Course, type ProgrammeSlug } from "./programmes";

export const LEVEL_SLUGS = ["10th", "plus-two", "degree", "pg"] as const;
export type LevelSlug = (typeof LEVEL_SLUGS)[number];
export const isLevelSlug = (s: string): s is LevelSlug => (LEVEL_SLUGS as readonly string[]).includes(s);

type Surface = "red" | "black" | "yellow";

/** An FAQ entry: an index into EXEC[lang].faq.items, or a pair copied from another page's copy. */
export type LevelFaq = { exec: number } | { q: L10n; a: L10n };

export interface LevelInfo {
  slug: LevelSlug;
  /** Short name, as on the pill. */
  name: L10n;
  /** Name with the board term, for titles. */
  full: L10n;
  promise: L10n;
  hero: Surface;
  whoFor: L10n[];
  /** Which courses from programmes.ts belong to this level. */
  pick: (programme: ProgrammeSlug, course: Course) => boolean;
  /** Eligibility rules (rules.v1.json facts), each shown with its source. */
  facts: (keyof typeof rules.facts)[];
  /** Documents, from the academy's brochure (degree level only in the data). */
  /** Boards with courses at this level but no sourced rule in rules.v1.json:
   * the page says "check with us on WhatsApp" instead of guessing. */
  askRules?: BodyId[];
  documents?: "degree";
  /** Story ids from /content whose quote is about this level. */
  stories: string[];
  faq: LevelFaq[];
}

const who = (slug: ProgrammeSlug, i: number) => programmes[slug].whoFor[i];
const SCHOOL_10 = /^(Secondary \(10th\)|Adeeb \()/;
const SCHOOL_12 = /^(Plus Two:|Senior Secondary|Adeeb-e-Mahir)/;

/** "Where will I write the exam?" from the Gulf / NRI page copy. */
const EXAM_CENTRE: LevelFaq = {
  q: { en: "Where will I write the exam?", ml: "പരീക്ഷ എവിടെ എഴുതും?" },
  a: {
    en: "At a centre the board or university lists for your session. Check the official list; a mentor checks it with you.",
    ml: "നിങ്ങളുടെ സെഷനിൽ ബോർഡോ യൂണിവേഴ്സിറ്റിയോ പ്രഖ്യാപിക്കുന്ന കേന്ദ്രത്തിൽ. ഔദ്യോഗിക പട്ടിക നോക്കുക; ഒരു മെന്റർ കൂടെ പരിശോധിക്കും.",
  },
};
/** exec.ts faq.items: 0 NIOS valid, 1 left school years ago, 2 Gulf timings, 3 language, 4 how to pay. */
const SCHOOL_FAQ: LevelFaq[] = [{ exec: 0 }, { exec: 1 }, { exec: 2 }, { exec: 3 }, EXAM_CENTRE, { exec: 4 }];
const UNI_FAQ: LevelFaq[] = [{ exec: 1 }, { exec: 2 }, { exec: 3 }, EXAM_CENTRE, { exec: 4 }];

export const LEVELS: Record<LevelSlug, LevelInfo> = {
  "10th": {
    slug: "10th",
    name: { en: "10th", ml: "പത്താം ക്ലാസ്" },
    full: { en: "10th (Secondary)", ml: "പത്താം ക്ലാസ് (സെക്കൻഡറി)" },
    promise: programmes["nios-10th-secondary"].summary,
    hero: "yellow",
    whoFor: [who("nios-10th-secondary", 0), who("nios-10th-secondary", 1), who("nios-10th-secondary", 2)],
    pick: (_p, c) => c.level === "school" && SCHOOL_10.test(c.name.en),
    facts: ["niosSecondaryMinAge", "niosTocMaxSubjects", "niosTocWindowYears", "bosseSecondary", "jamiaUrdu"],
    stories: ["ummu-kulsu"],
    faq: SCHOOL_FAQ,
  },
  "plus-two": {
    slug: "plus-two",
    name: { en: "Plus Two", ml: "പ്ലസ് ടു" },
    full: { en: "Plus Two (Senior Secondary)", ml: "പ്ലസ് ടു (സീനിയർ സെക്കൻഡറി)" },
    promise: programmes["nios-plus-two"].summary,
    hero: "black",
    whoFor: [who("nios-plus-two", 0), who("nios-plus-two", 1), who("nios-plus-two", 2)],
    pick: (_p, c) => c.level === "school" && SCHOOL_12.test(c.name.en),
    facts: ["niosSeniorSecondaryMinAge", "niosTocMaxSubjects", "niosTocWindowYears", "bosseSecondary", "jamiaUrdu"],
    stories: ["aysha-shami"],
    faq: SCHOOL_FAQ,
  },
  degree: {
    slug: "degree",
    name: { en: "Degree", ml: "ഡിഗ്രി" },
    full: { en: "Degree (UG)", ml: "ഡിഗ്രി (UG)" },
    promise: {
      en: "Earn a university degree online, with live evening classes in Malayalam and a mentor from admission to result.",
      ml: "മലയാളത്തിൽ ലൈവ് വൈകുന്നേര ക്ലാസുകളോടെ, അഡ്മിഷൻ മുതൽ റിസൾട്ട് വരെ ഒരു മെന്ററോടൊപ്പം, ഓൺലൈനായി യൂണിവേഴ്സിറ്റി ഡിഗ്രി നേടാം.",
    },
    hero: "red",
    whoFor: [who("ignou-programs", 0), who("subharti-university-online", 1), who("jain-university-online", 1), who("sngou-calicut-programs", 0)],
    pick: (_p, c) => c.level === "degree",
    facts: ["ignouUg", "jainUg", "svsuUg", "sgouUg", "calicutUg"],
    documents: "degree",
    stories: ["saleem-ellikkottil", "sandya-p-l"],
    faq: UNI_FAQ,
  },
  pg: {
    slug: "pg",
    name: { en: "PG", ml: "പിജി" },
    full: { en: "PG (Postgraduate)", ml: "പിജി (പോസ്റ്റ് ഗ്രാജുവേറ്റ്)" },
    promise: {
      en: "Add a master's degree to the one you have, studied online around your work, with a mentor beside you.",
      ml: "ജോലിക്കൊപ്പം ഓൺലൈനായി പഠിച്ച്, ഒരു മെന്ററുടെ സഹായത്തോടെ, നിങ്ങളുടെ ഡിഗ്രിക്കു മുകളിൽ ഒരു പിജി നേടാം.",
    },
    hero: "black",
    whoFor: [who("ignou-programs", 1), who("jain-university-online", 2), who("subharti-university-online", 1)],
    pick: (_p, c) => c.level === "pg",
    facts: ["ignouPg", "jainPg"],
    askRules: ["sngou"],
    documents: "degree",
    stories: ["mohasin-a"],
    faq: UNI_FAQ,
  },
};

/** Every course at a level, with the programme it belongs to. */
export function levelCourses(level: LevelSlug) {
  const info = LEVELS[level];
  return Object.values(programmes).flatMap((p) => p.courses.filter((c) => info.pick(p.slug, c)).map((c) => ({ programme: p.slug, course: c })));
}

/** WhatsApp greeting in the page language, naming the level or course so the team knows the context. */
export const levelWaText = (lang: "en" | "ml", subject: string) =>
  lang === "ml" ? `നമസ്കാരം, എനിക്ക് ${subject}-നെക്കുറിച്ച് അറിയണം.` : `Hi, I want to know about ${subject}.`;
