/**
 * The five programme pillars (spec v2 §1, §8). Facts here are either verified
 * (spec §1 tracks) or point at the sourced, dated rules file. Anything the
 * client has not confirmed is a gap or marked draft, never invented.
 */
import type { L10n } from "@/i18n/config";
import { rules } from "@/lib/checker/engine";

export const PROGRAMME_SLUGS = [
  "nios-10th-secondary",
  "nios-plus-two",
  "ignou-programs",
  "jain-university-online",
  "subharti-teamlease-programs",
] as const;
export type ProgrammeSlug = (typeof PROGRAMME_SLUGS)[number];

export type Level = "school" | "degree" | "pg";

export interface RuleRef {
  /** Key into rules.v1.json "facts": text, sources and check date come from there. */
  fact: keyof typeof rules.facts;
  label: L10n;
}

export interface Programme {
  slug: ProgrammeSlug;
  name: L10n;
  provider: L10n;
  levels: Level[];
  /** One-line summary for cards. */
  summary: L10n;
  whoFor: L10n[];
  /** Verified sub-programmes / streams (spec §1). */
  options: { name: L10n; note?: L10n }[];
  eligibility: RuleRef[];
  /** Gap ids that block a complete page. */
  gaps: { id: string; label: string }[];
  /** Official sources for the board or university (verified URLs only). */
  official: string[];
  /** Checker route ids that land here. */
  checkerRoutes: string[];
  keywords: string[];
}

const NIOS = { en: "NIOS (National Institute of Open Schooling)", ml: "NIOS (നാഷണൽ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് ഓപ്പൺ സ്കൂളിങ്)" };

export const programmes: Record<ProgrammeSlug, Programme> = {
  "nios-10th-secondary": {
    slug: "nios-10th-secondary",
    name: { en: "NIOS 10th (Secondary)", ml: "NIOS 10-ാം ക്ലാസ് (സെക്കൻഡറി)" },
    provider: NIOS,
    levels: ["school"],
    summary: {
      en: "Finish your 10th through NIOS, with live classes in Malayalam and a coordinator who follows up.",
      ml: "NIOS വഴി 10-ാം ക്ലാസ് പൂർത്തിയാക്കാം. മലയാളത്തിൽ ലൈവ് ക്ലാസുകൾ, കൂടെ ഒരു കോർഡിനേറ്ററും.",
    },
    whoFor: [
      { en: "You passed 8th, or studied that far, and want your 10th certificate.", ml: "8-ാം ക്ലാസ് ജയിച്ചവർക്കും അത്രയും പഠിച്ചവർക്കും 10-ാം ക്ലാസ് സർട്ടിഫിക്കറ്റ് നേടാം." },
      { en: "You wrote 10th but some subjects are still pending.", ml: "10-ാം ക്ലാസ് എഴുതി, ചില വിഷയങ്ങൾ ബാക്കിയുള്ളവർക്ക്." },
      { en: "You work, run a home, or live in the Gulf, and need to study around that.", ml: "ജോലി, വീട്ടുകാര്യങ്ങൾ, ഗൾഫിലെ ജീവിതം എന്നിവയ്ക്കിടയിൽ പഠിക്കേണ്ടവർക്ക്." },
    ],
    options: [],
    eligibility: [
      { fact: "niosSecondaryMinAge", label: { en: "Who can join", ml: "ആർക്കൊക്കെ ചേരാം" } },
      { fact: "niosTocMaxSubjects", label: { en: "Subjects you already passed", ml: "നേരത്തെ ജയിച്ച വിഷയങ്ങൾ" } },
      { fact: "niosTocWindowYears", label: { en: "How recent they must be", ml: "എത്ര വർഷത്തിനുള്ളിൽ" } },
    ],
    gaps: [
      { id: "G17", label: "duration and subject combinations" },
      { id: "G01", label: "fees" },
      { id: "G02", label: "batch timings" },
    ],
    official: ["https://nios.ac.in/student-information-section/admission-procedure.aspx"],
    checkerRoutes: ["nios-secondary", "nios-secondary-toc"],
    keywords: ["NIOS 10th Kerala", "transfer of credit NIOS", "NIOS for Gulf students"],
  },
  "nios-plus-two": {
    slug: "nios-plus-two",
    name: { en: "NIOS Plus Two (Senior Secondary)", ml: "NIOS പ്ലസ് ടു (സീനിയർ സെക്കൻഡറി)" },
    provider: NIOS,
    levels: ["school"],
    summary: {
      en: "Complete Plus Two in Science, Commerce or Humanities through NIOS, at your own pace, with a mentor.",
      ml: "സയൻസ്, കൊമേഴ്സ്, ഹ്യുമാനിറ്റീസ്: NIOS വഴി പ്ലസ് ടു പൂർത്തിയാക്കാം, ഒരു മെന്ററോടൊപ്പം.",
    },
    whoFor: [
      { en: "You passed 10th and want to complete Plus Two.", ml: "10-ാം ക്ലാസ് ജയിച്ച്, പ്ലസ് ടു പൂർത്തിയാക്കാൻ ആഗ്രഹിക്കുന്നവർക്ക്." },
      { en: "You wrote Plus Two but some subjects are still pending.", ml: "പ്ലസ് ടു എഴുതി, ചില വിഷയങ്ങൾ ബാക്കിയുള്ളവർക്ക്." },
      { en: "You need Plus Two for a job, a promotion, a degree or a Gulf requirement.", ml: "ജോലി, പ്രൊമോഷൻ, ഡിഗ്രി, ഗൾഫിലെ ആവശ്യങ്ങൾ എന്നിവയ്ക്ക് പ്ലസ് ടു വേണ്ടവർക്ക്." },
    ],
    options: [
      { name: { en: "Science", ml: "സയൻസ്" } },
      { name: { en: "Commerce", ml: "കൊമേഴ്സ്" } },
      { name: { en: "Humanities", ml: "ഹ്യുമാനിറ്റീസ്" } },
    ],
    eligibility: [
      { fact: "niosSeniorSecondaryMinAge", label: { en: "Who can join", ml: "ആർക്കൊക്കെ ചേരാം" } },
      { fact: "niosTocMaxSubjects", label: { en: "Subjects you already passed", ml: "നേരത്തെ ജയിച്ച വിഷയങ്ങൾ" } },
      { fact: "niosTocWindowYears", label: { en: "How recent they must be", ml: "എത്ര വർഷത്തിനുള്ളിൽ" } },
    ],
    gaps: [
      { id: "G17", label: "duration and subject combinations" },
      { id: "G01", label: "fees" },
      { id: "G02", label: "batch timings" },
    ],
    official: ["https://nios.ac.in/student-information-section/admission-procedure.aspx"],
    checkerRoutes: ["nios-senior-secondary", "nios-senior-secondary-toc"],
    keywords: ["NIOS Plus Two Kerala", "NIOS TMA guide", "study after Plus Two"],
  },
  "ignou-programs": {
    slug: "ignou-programs",
    name: { en: "IGNOU degree and PG programmes", ml: "IGNOU ഡിഗ്രി, പിജി കോഴ്സുകൾ" },
    provider: { en: "IGNOU (Indira Gandhi National Open University)", ml: "IGNOU (ഇന്ദിരാഗാന്ധി നാഷണൽ ഓപ്പൺ യൂണിവേഴ്സിറ്റി)" },
    levels: ["degree", "pg"],
    summary: {
      en: "IGNOU degrees and postgraduate programmes, with help on assignments, exam forms and hall tickets.",
      ml: "IGNOU ഡിഗ്രി, പിജി കോഴ്സുകൾ. അസൈൻമെന്റുകൾ, പരീക്ഷാ ഫോം, ഹാൾ ടിക്കറ്റ് എന്നിവയിൽ സഹായം.",
    },
    whoFor: [
      { en: "You passed Plus Two and want a degree while you work.", ml: "പ്ലസ് ടു കഴിഞ്ഞ്, ജോലിയോടൊപ്പം ഡിഗ്രി പഠിക്കാൻ ആഗ്രഹിക്കുന്നവർക്ക്." },
      { en: "You have a degree and want a PG for a promotion or further study.", ml: "ഡിഗ്രിയുണ്ട്, പ്രൊമോഷനോ തുടർപഠനത്തിനോ പിജി വേണ്ടവർക്ക്." },
    ],
    options: [
      { name: { en: "BA", ml: "BA" } },
      { name: { en: "BCom", ml: "BCom" } },
      { name: { en: "BBA", ml: "BBA" } },
      { name: { en: "BA Psychology", ml: "BA സൈക്കോളജി" } },
      { name: { en: "MA", ml: "MA" } },
      { name: { en: "MA Psychology (MAPC)", ml: "MA സൈക്കോളജി (MAPC)" } },
      { name: { en: "MBA", ml: "MBA" } },
    ],
    eligibility: [],
    gaps: [
      { id: "G17", label: "durations and eligibility per programme" },
      { id: "G05", label: "approval wording" },
      { id: "G01", label: "fees" },
    ],
    official: ["https://ignou.ac.in/"],
    checkerRoutes: ["ug-degree", "pg-degree"],
    keywords: ["IGNOU admission and assignments", "IGNOU MAPC", "online degree Malayalam"],
  },
  "jain-university-online": {
    slug: "jain-university-online",
    name: { en: "Jain University online programmes", ml: "ജെയിൻ യൂണിവേഴ്സിറ്റി ഓൺലൈൻ കോഴ്സുകൾ" },
    provider: { en: "Jain (Deemed-to-be University), online", ml: "ജെയിൻ യൂണിവേഴ്സിറ്റി, ഓൺലൈൻ" },
    levels: ["degree", "pg"],
    summary: {
      en: "Online degree and PG options through Jain University, with mentoring from our team.",
      ml: "ജെയിൻ യൂണിവേഴ്സിറ്റി വഴി ഓൺലൈൻ ഡിഗ്രി, പിജി. ഞങ്ങളുടെ ടീമിന്റെ മെന്ററിങ്ങോടെ.",
    },
    whoFor: [
      { en: "You want an online degree or PG from a university, studied around your work.", ml: "ജോലിക്കൊപ്പം ഒരു യൂണിവേഴ്സിറ്റിയിൽ നിന്ന് ഓൺലൈൻ ഡിഗ്രിയോ പിജിയോ ആഗ്രഹിക്കുന്നവർക്ക്." },
    ],
    options: [],
    eligibility: [],
    gaps: [
      { id: "G05", label: "partnership status and approval wording" },
      { id: "G17", label: "programmes offered, durations, eligibility" },
      { id: "G01", label: "fees" },
    ],
    official: [],
    checkerRoutes: ["ug-degree", "pg-degree"],
    keywords: ["Jain University online", "online degree Malayalam"],
  },
  "subharti-teamlease-programs": {
    slug: "subharti-teamlease-programs",
    name: { en: "SVSU and TeamLease pathways", ml: "SVSU, ടീംലീസ് പാതകൾ" },
    provider: { en: "Swami Vivekanand Subharti University (SVSU) and TeamLease", ml: "സ്വാമി വിവേകാനന്ദ് സുഭാർതി യൂണിവേഴ്സിറ്റി (SVSU), ടീംലീസ്" },
    levels: ["degree", "pg"],
    summary: {
      en: "Degree pathways through Swami Vivekanand Subharti University (SVSU) and TeamLease. Details are being confirmed.",
      ml: "സ്വാമി വിവേകാനന്ദ് സുഭാർതി യൂണിവേഴ്സിറ്റി (SVSU), ടീംലീസ് വഴിയുള്ള ഡിഗ്രി പാതകൾ. വിവരങ്ങൾ സ്ഥിരീകരിച്ചുകൊണ്ടിരിക്കുന്നു.",
    },
    whoFor: [
      { en: "You want a degree with a work-linked pathway (details pending).", ml: "ജോലിയുമായി ബന്ധപ്പെട്ട ഡിഗ്രി പാത ആഗ്രഹിക്കുന്നവർക്ക് (വിവരങ്ങൾ സ്ഥിരീകരിക്കാനുണ്ട്)." },
    ],
    options: [],
    eligibility: [],
    gaps: [
      { id: "G05", label: "partnership status and approval wording" },
      { id: "G17", label: "programmes offered, durations, eligibility" },
      { id: "G01", label: "fees" },
    ],
    official: [],
    checkerRoutes: ["ug-degree"],
    keywords: ["online degree Kerala"],
  },
};

/**
 * The learner's route through any programme (spec v2 §3 "End-to-end
 * support"): eight steps from enquiry to result with a named coordinator.
 */
export const END_TO_END: { id: string; title: L10n; body: L10n }[] = [
  { id: "admission", title: { en: "Admission", ml: "അഡ്മിഷൻ" }, body: { en: "We check which route fits you and help you apply.", ml: "നിങ്ങൾക്ക് യോജിച്ച വഴി ഏതാണെന്ന് നോക്കി, അപേക്ഷിക്കാൻ സഹായിക്കും." } },
  { id: "documents", title: { en: "Documents", ml: "രേഖകൾ" }, body: { en: "Your coordinator tells you exactly which documents the board or university needs. You never upload them on this website.", ml: "ബോർഡിനോ യൂണിവേഴ്സിറ്റിക്കോ വേണ്ട രേഖകൾ ഏതൊക്കെയെന്ന് കോർഡിനേറ്റർ പറഞ്ഞുതരും. ഈ വെബ്സൈറ്റിൽ ഒന്നും അപ്‌ലോഡ് ചെയ്യേണ്ടതില്ല." } },
  { id: "classes", title: { en: "Classes", ml: "ക്ലാസുകൾ" }, body: { en: "Live classes in Malayalam, and recorded replays when you miss one.", ml: "മലയാളത്തിൽ ലൈവ് ക്ലാസുകൾ. പങ്കെടുക്കാൻ കഴിയാത്തപ്പോൾ റെക്കോർഡഡ് ക്ലാസുകൾ." } },
  { id: "assignments", title: { en: "Assignments", ml: "അസൈൻമെന്റുകൾ" }, body: { en: "Help to understand and complete each assignment on time.", ml: "ഓരോ അസൈൻമെന്റും മനസ്സിലാക്കി സമയത്ത് പൂർത്തിയാക്കാൻ സഹായം." } },
  { id: "exam-forms", title: { en: "Exam forms", ml: "പരീക്ഷാ ഫോം" }, body: { en: "Reminders and help with exam registration before the deadline.", ml: "അവസാന തീയതിക്കു മുമ്പ് പരീക്ഷാ രജിസ്ട്രേഷനിൽ ഓർമപ്പെടുത്തലും സഹായവും." } },
  { id: "hall-ticket", title: { en: "Hall ticket and mock tests", ml: "ഹാൾ ടിക്കറ്റും മോക്ക് ടെസ്റ്റുകളും" }, body: { en: "Help downloading your hall ticket, plus exam preparation and mock tests.", ml: "ഹാൾ ടിക്കറ്റ് ഡൗൺലോഡ് ചെയ്യാൻ സഹായം, പരീക്ഷാ തയ്യാറെടുപ്പും മോക്ക് ടെസ്റ്റുകളും." } },
  { id: "result", title: { en: "Result", ml: "റിസൾട്ട്" }, body: { en: "We help you check your result and understand what it means.", ml: "റിസൾട്ട് നോക്കാനും അത് മനസ്സിലാക്കാനും സഹായിക്കും." } },
  { id: "next-step", title: { en: "Next step", ml: "അടുത്ത ചുവട്" }, body: { en: "Plus Two after 10th, a degree after Plus Two, a PG after a degree: we plan it with you.", ml: "10-ാം ക്ലാസിനു ശേഷം പ്ലസ് ടു, പ്ലസ് ടുവിനു ശേഷം ഡിഗ്രി, ഡിഗ്രിക്കു ശേഷം പിജി: ഒരുമിച്ച് പ്ലാൻ ചെയ്യാം." } },
];

/** Verified method (spec §1, education-only per v2). */
export const METHOD: { title: L10n; body: L10n }[] = [
  { title: { en: "Live classes", ml: "ലൈവ് ക്ലാസുകൾ" }, body: { en: "Taught in Malayalam, timed for people who work.", ml: "മലയാളത്തിൽ, ജോലിയുള്ളവർക്ക് സൗകര്യമുള്ള സമയത്ത്." } },
  { title: { en: "Recorded replays", ml: "റെക്കോർഡഡ് ക്ലാസുകൾ" }, body: { en: "Missed a class? Watch it later on the learning portal.", ml: "ക്ലാസ് നഷ്ടപ്പെട്ടോ? പിന്നീട് പോർട്ടലിൽ കാണാം." } },
  { title: { en: "1:1 coordinator follow-up", ml: "കോർഡിനേറ്ററുടെ വ്യക്തിഗത ഫോളോ-അപ്പ്" }, body: { en: "One person who knows your progress and checks in with you.", ml: "നിങ്ങളുടെ പുരോഗതി അറിയുന്ന, ഇടയ്ക്കിടെ വിളിച്ചന്വേഷിക്കുന്ന ഒരാൾ." } },
  { title: { en: "Study-habit coaching", ml: "പഠനശീലങ്ങൾക്ക് പരിശീലനം" }, body: { en: "Simple routines that fit around work and home.", ml: "ജോലിക്കും വീട്ടുകാര്യങ്ങൾക്കുമിടയിൽ പാലിക്കാവുന്ന ലളിതമായ ശീലങ്ങൾ." } },
  { title: { en: "Exam preparation and mock tests", ml: "പരീക്ഷാ തയ്യാറെടുപ്പും മോക്ക് ടെസ്റ്റുകളും" }, body: { en: "Practise under exam conditions before the real thing.", ml: "യഥാർത്ഥ പരീക്ഷയ്ക്കു മുമ്പ് പരീക്ഷാ സാഹചര്യത്തിൽ പരിശീലനം." } },
];
