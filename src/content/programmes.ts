/**
 * The programme pages. Facts come from the academy's own documents
 * (FILE 1.docx catalogue, the ONLINE DEGREE brochure) or point at the
 * sourced, dated rules file. Our relationship with each board or university
 * lives in src/content/bodies.ts.
 *
 * Changes confirmed by the academy on 2026-12-06: TeamLease removed; BOSSE
 * and Jamia Urdu, Aligarh added (authorised study centre); SNGOU and the
 * University of Calicut added; BA Psychology removed.
 */
import type { L10n } from "@/i18n/config";
import { rules } from "@/lib/checker/engine";
import type { BodyId } from "./bodies";

export const PROGRAMME_SLUGS = [
  "nios-10th-secondary",
  "nios-plus-two",
  "bosse-jamia-urdu",
  "ignou-programs",
  "jain-university-online",
  "subharti-university-online",
  "sngou-calicut-programs",
] as const;
export type ProgrammeSlug = (typeof PROGRAMME_SLUGS)[number];

export type Level = "school" | "degree" | "pg";

export interface RuleRef {
  /** Key into rules.v1.json "facts": text, sources and check date come from there. */
  fact: keyof typeof rules.facts;
  label: L10n;
}

export interface Course {
  name: L10n;
  /** Which board or university awards it. */
  body: BodyId;
  duration: L10n;
  level: Level;
  note?: L10n;
  /** Semester-wise subjects, as printed in the academy's brochure. */
  semesters?: { label: string; subjects: string[] }[];
}

export interface Programme {
  slug: ProgrammeSlug;
  name: L10n;
  /** Short title for programme cards; detail pages keep the full name. */
  cardName?: L10n;
  provider: L10n;
  bodies: BodyId[];
  levels: Level[];
  /** Programme overview used on detail pages and in metadata. */
  summary: L10n;
  /** Concise one-sentence copy for programme listing cards. */
  cardSummary?: L10n;
  whoFor: L10n[];
  courses: Course[];
  eligibility: RuleRef[];
  /** Documents the university asks for (from the academy's brochure). */
  documents?: L10n[];
  keywords: string[];
}

const NIOS = { en: "NIOS (National Institute of Open Schooling)", ml: "NIOS (നാഷണൽ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് ഓപ്പൺ സ്കൂളിങ്)" };
const Y = (n: number): L10n => ({ en: `${n} years`, ml: `${n} വർഷം` });
const SIX_MONTHS: L10n = { en: "6 months", ml: "6 മാസം" };

/** From the academy's ONLINE DEGREE brochure. */
const DEGREE_DOCUMENTS: L10n[] = [
  { en: "SSLC certificate", ml: "SSLC സർട്ടിഫിക്കറ്റ്" },
  { en: "Plus Two certificate", ml: "പ്ലസ് ടു സർട്ടിഫിക്കറ്റ്" },
  { en: "ID proof", ml: "തിരിച്ചറിയൽ രേഖ" },
  { en: "Passport-size photo", ml: "പാസ്പോർട്ട് സൈസ് ഫോട്ടോ" },
  { en: "Signature", ml: "ഒപ്പ്" },
];
const DOCS_NOTE: L10n = {
  en: "Scanned copies (JPG) are enough. Your coordinator tells you where to send them; you never upload documents on this website.",
  ml: "സ്കാൻ ചെയ്ത പകർപ്പുകൾ (JPG) മതി. എവിടെ അയക്കണമെന്ന് കോർഡിനേറ്റർ പറഞ്ഞുതരും; ഈ വെബ്സൈറ്റിൽ ഒന്നും അപ്‌ലോഡ് ചെയ്യേണ്ടതില്ല.",
};
export { DOCS_NOTE, DEGREE_DOCUMENTS };

const SEM = (n: number) => `Semester ${["I", "II", "III", "IV", "V", "VI"][n - 1]}`;

export const programmes: Record<ProgrammeSlug, Programme> = {
  "nios-10th-secondary": {
    slug: "nios-10th-secondary",
    name: { en: "NIOS 10th (Secondary)", ml: "NIOS പത്താം ക്ലാസ് (സെക്കൻഡറി)" },
    cardName: { en: "NIOS 10th", ml: "NIOS പത്താം ക്ലാസ്" },
    provider: NIOS,
    bodies: ["nios"],
    levels: ["school"],
    summary: {
      en: "Finish your 10th through NIOS, with live classes in Malayalam and a coordinator who follows up.",
      ml: "NIOS വഴി പത്താം ക്ലാസ് പൂർത്തിയാക്കാം. മലയാളത്തിൽ ലൈവ് ക്ലാസുകൾ, കൂടെ ഒരു കോർഡിനേറ്ററും.",
    },
    cardSummary: {
      en: "Finish 10th through NIOS with live Malayalam classes and a mentor.",
      ml: "NIOS വഴി മലയാളത്തിലെ ലൈവ് ക്ലാസുകളോടും മെന്ററുടെ സഹായത്തോടും കൂടി പത്താം ക്ലാസ് പൂർത്തിയാക്കാം.",
    },
    whoFor: [
      { en: "You passed 8th, or studied that far, and want your 10th certificate.", ml: "എട്ടാം ക്ലാസ് ജയിച്ചവർക്കും അത്രയും പഠിച്ചവർക്കും പത്താം ക്ലാസ് സർട്ടിഫിക്കറ്റ് നേടാം." },
      { en: "You wrote 10th but some subjects are still pending.", ml: "പത്താം ക്ലാസ് എഴുതി, ചില വിഷയങ്ങൾ ബാക്കിയുള്ളവർക്ക്." },
      { en: "You work, run a home, or live in the Gulf, and need to study around that.", ml: "ജോലി, വീട്ടുകാര്യങ്ങൾ, ഗൾഫിലെ ജീവിതം എന്നിവയ്ക്കിടയിൽ പഠിക്കേണ്ടവർക്ക്." },
    ],
    courses: [
      {
        name: { en: "Secondary (10th)", ml: "സെക്കൻഡറി (പത്താം ക്ലാസ്)" },
        body: "nios",
        duration: SIX_MONTHS,
        level: "school",
        note: {
          en: "You choose your subjects from the NIOS Secondary list, including at least one language. A mentor helps you pick a combination that suits your next step.",
          ml: "NIOS സെക്കൻഡറി പട്ടികയിൽ നിന്ന്, കുറഞ്ഞത് ഒരു ഭാഷയുൾപ്പെടെ, വിഷയങ്ങൾ തിരഞ്ഞെടുക്കാം. അടുത്ത പടിക്ക് യോജിച്ച കോമ്പിനേഷൻ തിരഞ്ഞെടുക്കാൻ മെന്റർ സഹായിക്കും.",
        },
      },
    ],
    eligibility: [
      { fact: "niosSecondaryMinAge", label: { en: "Who can join", ml: "ആർക്കൊക്കെ ചേരാം" } },
      { fact: "niosTocMaxSubjects", label: { en: "Subjects you already passed", ml: "നേരത്തെ ജയിച്ച വിഷയങ്ങൾ" } },
      { fact: "niosTocWindowYears", label: { en: "How recent they must be", ml: "എത്ര വർഷത്തിനുള്ളിൽ" } },
    ],
    keywords: ["NIOS 10th Kerala", "transfer of credit NIOS", "NIOS for Gulf students"],
  },
  "nios-plus-two": {
    slug: "nios-plus-two",
    name: { en: "NIOS Plus Two (Senior Secondary)", ml: "NIOS പ്ലസ് ടു (സീനിയർ സെക്കൻഡറി)" },
    cardName: { en: "NIOS Plus Two", ml: "NIOS പ്ലസ് ടു" },
    provider: NIOS,
    bodies: ["nios"],
    levels: ["school"],
    summary: {
      en: "Complete Plus Two in Science, Commerce or Humanities through NIOS, at your own pace, with a mentor.",
      ml: "സയൻസ്, കൊമേഴ്സ്, ഹ്യുമാനിറ്റീസ്: NIOS വഴി പ്ലസ് ടു പൂർത്തിയാക്കാം, ഒരു മെന്ററോടൊപ്പം.",
    },
    cardSummary: {
      en: "Complete Plus Two through NIOS with live classes, flexible study and mentor support.",
      ml: "NIOS വഴി ലൈവ് ക്ലാസുകളും മെന്ററുടെ സഹായവും നേടി പ്ലസ് ടു പൂർത്തിയാക്കാം.",
    },
    whoFor: [
      { en: "You passed 10th and want to complete Plus Two.", ml: "പത്താം ക്ലാസ് ജയിച്ച്, പ്ലസ് ടു പൂർത്തിയാക്കാൻ ആഗ്രഹിക്കുന്നവർക്ക്." },
      { en: "You wrote Plus Two but some subjects are still pending.", ml: "പ്ലസ് ടു എഴുതി, ചില വിഷയങ്ങൾ ബാക്കിയുള്ളവർക്ക്." },
      { en: "You need Plus Two for a job, a promotion, a degree or a Gulf requirement.", ml: "ജോലി, പ്രൊമോഷൻ, ഡിഗ്രി, ഗൾഫിലെ ആവശ്യങ്ങൾ എന്നിവയ്ക്ക് പ്ലസ് ടു വേണ്ടവർക്ക്." },
    ],
    courses: [
      { name: { en: "Plus Two: Science", ml: "പ്ലസ് ടു: സയൻസ്" }, body: "nios", duration: SIX_MONTHS, level: "school" },
      { name: { en: "Plus Two: Commerce", ml: "പ്ലസ് ടു: കൊമേഴ്സ്" }, body: "nios", duration: SIX_MONTHS, level: "school" },
      { name: { en: "Plus Two: Humanities", ml: "പ്ലസ് ടു: ഹ്യുമാനിറ്റീസ്" }, body: "nios", duration: SIX_MONTHS, level: "school" },
    ],
    eligibility: [
      { fact: "niosSeniorSecondaryMinAge", label: { en: "Who can join", ml: "ആർക്കൊക്കെ ചേരാം" } },
      { fact: "niosTocMaxSubjects", label: { en: "Subjects you already passed", ml: "നേരത്തെ ജയിച്ച വിഷയങ്ങൾ" } },
      { fact: "niosTocWindowYears", label: { en: "How recent they must be", ml: "എത്ര വർഷത്തിനുള്ളിൽ" } },
    ],
    keywords: ["NIOS Plus Two Kerala", "NIOS TMA guide", "study after Plus Two"],
  },
  "bosse-jamia-urdu": {
    slug: "bosse-jamia-urdu",
    name: { en: "10th and Plus Two through BOSSE and Jamia Urdu", ml: "BOSSE, ജാമിഅ ഉർദു വഴി പത്താം ക്ലാസും പ്ലസ് ടുവും" },
    cardName: { en: "BOSSE and Jamia Urdu", ml: "BOSSE, ജാമിഅ ഉർദു" },
    provider: { en: "BOSSE (Sikkim) and Jamia Urdu, Aligarh: authorised study centre", ml: "BOSSE (സിക്കിം), ജാമിഅ ഉർദു, അലിഗഢ്: അംഗീകൃത പഠന കേന്ദ്രം" },
    bodies: ["bosse", "jamia-urdu"],
    levels: ["school"],
    summary: {
      en: "10th and Plus Two through BOSSE or Jamia Urdu, Aligarh, with Live to Smile as an authorised study centre. Classes are online, and learners in the Gulf can join too.",
      ml: "ലിവ് ടു സ്മൈൽ അംഗീകൃത പഠന കേന്ദ്രമായ BOSSE, ജാമിഅ ഉർദു (അലിഗഢ്) വഴി പത്താം ക്ലാസും പ്ലസ് ടുവും. ക്ലാസുകൾ ഓൺലൈനാണ്; ഗൾഫിലുള്ളവർക്കും ചേരാം.",
    },
    cardSummary: {
      en: "Complete 10th or Plus Two through BOSSE or Jamia Urdu with online classes.",
      ml: "BOSSE അല്ലെങ്കിൽ ജാമിഅ ഉർദു വഴി പത്താം ക്ലാസോ പ്ലസ് ടുവോ ഓൺലൈനായി പൂർത്തിയാക്കാം.",
    },
    whoFor: [
      { en: "You want to finish 10th or Plus Two, with an authorised study centre handling your registration.", ml: "പത്താം ക്ലാസോ പ്ലസ് ടുവോ പൂർത്തിയാക്കണം, രജിസ്ട്രേഷൻ നോക്കാൻ ഒരു അംഗീകൃത പഠന കേന്ദ്രം വേണം." },
      { en: "You live in the Gulf or abroad. A counsellor explains the exam arrangements for your session before you join.", ml: "ഗൾഫിലോ വിദേശത്തോ ആണ്. നിങ്ങളുടെ സെഷനിലെ പരീക്ഷാ ക്രമീകരണങ്ങൾ ചേരുന്നതിനു മുൻപ് കൗൺസിലർ വിശദീകരിക്കും." },
      { en: "You want classes in Malayalam and a coordinator from admission to result.", ml: "മലയാളത്തിൽ ക്ലാസുകളും അഡ്മിഷൻ മുതൽ റിസൾട്ട് വരെ ഒരു കോർഡിനേറ്ററും വേണം." },
    ],
    courses: [
      { name: { en: "Secondary (10th)", ml: "സെക്കൻഡറി (പത്താം ക്ലാസ്)" }, body: "bosse", duration: SIX_MONTHS, level: "school" },
      { name: { en: "Senior Secondary (Plus Two)", ml: "സീനിയർ സെക്കൻഡറി (പ്ലസ് ടു)" }, body: "bosse", duration: SIX_MONTHS, level: "school" },
      { name: { en: "Adeeb (High School level)", ml: "അദീബ് (ഹൈസ്കൂൾ തലം)" }, body: "jamia-urdu", duration: SIX_MONTHS, level: "school" },
      { name: { en: "Adeeb-e-Mahir (Intermediate level)", ml: "അദീബ്-എ-മാഹിർ (ഇന്റർമീഡിയറ്റ് തലം)" }, body: "jamia-urdu", duration: SIX_MONTHS, level: "school" },
    ],
    eligibility: [
      { fact: "bosseSecondary", label: { en: "BOSSE: who can join", ml: "BOSSE: ആർക്കൊക്കെ ചേരാം" } },
      { fact: "jamiaUrdu", label: { en: "Jamia Urdu: who can join", ml: "ജാമിഅ ഉർദു: ആർക്കൊക്കെ ചേരാം" } },
    ],
    keywords: ["BOSSE Kerala", "BOSSE online exam Gulf", "Jamia Urdu Aligarh"],
  },
  "ignou-programs": {
    slug: "ignou-programs",
    name: { en: "IGNOU degree and PG programmes", ml: "IGNOU ഡിഗ്രി, പിജി കോഴ്സുകൾ" },
    cardName: { en: "IGNOU degrees and PG", ml: "IGNOU ഡിഗ്രി, പിജി" },
    provider: { en: "IGNOU (Indira Gandhi National Open University)", ml: "IGNOU (ഇന്ദിരാഗാന്ധി നാഷണൽ ഓപ്പൺ യൂണിവേഴ്സിറ്റി)" },
    bodies: ["ignou"],
    levels: ["degree", "pg"],
    summary: {
      en: "IGNOU degrees and postgraduate programmes, with help on assignments, exam forms and hall tickets.",
      ml: "IGNOU ഡിഗ്രി, പിജി കോഴ്സുകൾ. അസൈൻമെന്റുകൾ, പരീക്ഷാ ഫോം, ഹാൾ ടിക്കറ്റ് എന്നിവയിൽ സഹായം.",
    },
    cardSummary: {
      en: "Study IGNOU degrees and postgraduate programmes with help on assignments and exam forms.",
      ml: "അസൈൻമെന്റുകൾക്കും പരീക്ഷാ ഫോമുകൾക്കും സഹായത്തോടെ IGNOU ഡിഗ്രിയും പിജിയും പഠിക്കാം.",
    },
    whoFor: [
      { en: "You passed Plus Two and want a degree while you work.", ml: "പ്ലസ് ടു കഴിഞ്ഞ്, ജോലിയോടൊപ്പം ഡിഗ്രി പഠിക്കാൻ ആഗ്രഹിക്കുന്നവർക്ക്." },
      { en: "You have a degree and want a PG for a promotion or further study.", ml: "ഡിഗ്രിയുണ്ട്, പ്രൊമോഷനോ തുടർപഠനത്തിനോ പിജി വേണ്ടവർക്ക്." },
      { en: "You want a central university's degree with fees that stay manageable.", ml: "താങ്ങാവുന്ന ഫീസിൽ ഒരു കേന്ദ്ര സർവകലാശാലയുടെ ഡിഗ്രി ആഗ്രഹിക്കുന്നവർക്ക്." },
    ],
    courses: [
      { name: { en: "BA English", ml: "BA ഇംഗ്ലീഷ്" }, body: "ignou", duration: Y(3), level: "degree" },
      { name: { en: "BA Sociology", ml: "BA സോഷ്യോളജി" }, body: "ignou", duration: Y(3), level: "degree" },
      { name: { en: "BCom", ml: "BCom" }, body: "ignou", duration: Y(3), level: "degree" },
      { name: { en: "BBA", ml: "BBA" }, body: "ignou", duration: Y(3), level: "degree" },
      { name: { en: "MA English", ml: "MA ഇംഗ്ലീഷ്" }, body: "ignou", duration: Y(2), level: "pg" },
      { name: { en: "MCom", ml: "MCom" }, body: "ignou", duration: Y(2), level: "pg" },
      { name: { en: "MBA", ml: "MBA" }, body: "ignou", duration: Y(2), level: "pg" },
    ],
    eligibility: [
      { fact: "ignouUg", label: { en: "Degree programmes", ml: "ഡിഗ്രി കോഴ്സുകൾ" } },
      { fact: "ignouPg", label: { en: "Postgraduate programmes", ml: "പിജി കോഴ്സുകൾ" } },
    ],
    documents: DEGREE_DOCUMENTS,
    keywords: ["IGNOU admission and assignments", "online degree Malayalam"],
  },
  "jain-university-online": {
    slug: "jain-university-online",
    name: { en: "Jain University online programmes", ml: "ജെയിൻ യൂണിവേഴ്സിറ്റി ഓൺലൈൻ കോഴ്സുകൾ" },
    cardName: { en: "JAIN Online programmes", ml: "ജെയിൻ ഓൺലൈൻ കോഴ്സുകൾ" },
    provider: { en: "JAIN (Deemed-to-be University), Online", ml: "ജെയിൻ (ഡീംഡ്-ടു-ബി യൂണിവേഴ്സിറ്റി), ഓൺലൈൻ" },
    bodies: ["jain"],
    levels: ["degree", "pg"],
    summary: {
      en: "BBA, BCom, BCA, MBA and MCA through JAIN Online, with mentoring from our team from admission to result.",
      ml: "ജെയിൻ ഓൺലൈൻ വഴി BBA, BCom, BCA, MBA, MCA. അഡ്മിഷൻ മുതൽ റിസൾട്ട് വരെ ഞങ്ങളുടെ ടീമിന്റെ മെന്ററിങ്.",
    },
    cardSummary: {
      en: "Study BBA, BCom, BCA, MBA or MCA online with team mentoring.",
      ml: "ടീമിന്റെ മെന്ററിങ്ങോടെ BBA, BCom, BCA, MBA അല്ലെങ്കിൽ MCA ഓൺലൈനായി പഠിക്കാം.",
    },
    whoFor: [
      { en: "You want an online degree from a university, studied around your work.", ml: "ജോലിക്കൊപ്പം ഒരു യൂണിവേഴ്സിറ്റിയിൽ നിന്ന് ഓൺലൈൻ ഡിഗ്രി ആഗ്രഹിക്കുന്നവർക്ക്." },
      { en: "You want a business or computer applications degree (BBA, BCom, BCA).", ml: "ബിസിനസ്, കമ്പ്യൂട്ടർ ആപ്ലിക്കേഷൻ ഡിഗ്രി (BBA, BCom, BCA) ആഗ്രഹിക്കുന്നവർക്ക്." },
      { en: "You have a degree and want an online MBA or MCA.", ml: "ഡിഗ്രിയുണ്ട്, ഓൺലൈൻ MBA അല്ലെങ്കിൽ MCA വേണ്ടവർക്ക്." },
    ],
    courses: [
      {
        name: { en: "BBA", ml: "BBA" },
        body: "jain",
        duration: Y(3),
        level: "degree",
        semesters: [
          { label: SEM(1), subjects: ["Financial Accounting 1", "Business Management", "General English", "Additional English", "Quantitative Technique 1", "Trends in Commerce"] },
          { label: SEM(2), subjects: ["Cost Accounting", "Business Economics", "General English", "Additional English", "Mind Management II", "PCL"] },
          { label: SEM(3), subjects: ["Marketing Management", "Human Resource Management", "Entrepreneurship Development", "Social Networking", "PCL"] },
          { label: SEM(4), subjects: ["Business Law", "Production and Operation Management", "Business Finance", "Internet Technology", "EVS", "Organizational Dynamics", "PCL"] },
          { label: SEM(5), subjects: ["Research Methodology", "Financial Market", "Consumer Behaviour", "Labour Law", "Security Analysis and Portfolio Management", "Contemporary HRM", "PCL"] },
          { label: SEM(6), subjects: ["Management Accounting", "Financial Analysis and Planning", "Advertising and Media Management", "Compensation Management", "Marketing for Entrepreneurs", "Leadership for Entrepreneurs", "PCL"] },
        ],
      },
      { name: { en: "BCom", ml: "BCom" }, body: "jain", duration: Y(3), level: "degree" },
      {
        name: { en: "BCA", ml: "BCA" },
        body: "jain",
        duration: Y(3),
        level: "degree",
        semesters: [
          { label: SEM(1), subjects: ["“C” Language Concepts", "Business Mathematics", "Information Technology and its Applications", "Remedial English Grammar", "Internet and E-Commerce", "Lab: C Programming", "Lab: Information Technology"] },
          { label: SEM(2), subjects: ["Introduction to Data Structures and Algorithms", "Statistical Methods", "DBMS and SQL Programming", "Phonetics and Applied Phonetics", "Operating System Principles", "Lab: Data Structures", "Lab: DBMS & SQL"] },
          { label: SEM(3), subjects: ["Programming with Java", "Management Concepts", "Programming in Python", "Computer Networks and Data Communication", "System Analysis and Design", "Lab: Java Programming", "Lab: Python Programming"] },
          { label: SEM(4), subjects: ["Object-Oriented Programming System", "Visual Basic Programming", "Web Technologies", "Computer and Digital Architecture", "Environmental Studies", "Lab: VB Programming", "Lab: Web Technologies"] },
          { label: SEM(5), subjects: ["Design and Analysis of Algorithms", "Introduction to Artificial Intelligence", ".NET Framework using VB.NET", "Advanced Java Programming", "Introduction to IoT", "Lab: .NET Framework using VB.NET", "Lab: Advanced Java Programming"] },
          { label: SEM(6), subjects: ["Introduction to Cloud Computing", "Cyber Security and Data Protection", "Machine Learning", "Data Warehousing and Mining", "Lab: Elective", "Project Work"] },
        ],
      },
      { name: { en: "MBA", ml: "MBA" }, body: "jain", duration: Y(2), level: "pg" },
      { name: { en: "MCA", ml: "MCA" }, body: "jain", duration: Y(2), level: "pg" },
    ],
    eligibility: [
      { fact: "jainUg", label: { en: "Degree programmes", ml: "ഡിഗ്രി കോഴ്സുകൾ" } },
      { fact: "jainPg", label: { en: "Postgraduate programmes", ml: "പിജി കോഴ്സുകൾ" } },
    ],
    documents: DEGREE_DOCUMENTS,
    keywords: ["Jain University online", "online BBA BCA Kerala"],
  },
  "subharti-university-online": {
    slug: "subharti-university-online",
    name: { en: "Subharti University (SVSU) degrees", ml: "സുഭാർതി യൂണിവേഴ്സിറ്റി (SVSU) ഡിഗ്രികൾ" },
    cardName: { en: "SVSU degrees", ml: "SVSU ഡിഗ്രികൾ" },
    provider: { en: "Swami Vivekanand Subharti University (SVSU), Meerut", ml: "സ്വാമി വിവേകാനന്ദ് സുഭാർതി യൂണിവേഴ്സിറ്റി (SVSU), മീററ്റ്" },
    bodies: ["svsu"],
    levels: ["degree"],
    summary: {
      en: "BBA, BCom and BA through Swami Vivekanand Subharti University (SVSU), with live classes in Malayalam and a mentor from admission to result.",
      ml: "സ്വാമി വിവേകാനന്ദ് സുഭാർതി യൂണിവേഴ്സിറ്റി (SVSU) വഴി BBA, BCom, BA. മലയാളത്തിൽ ലൈവ് ക്ലാസുകളും അഡ്മിഷൻ മുതൽ റിസൾട്ട് വരെ ഒരു മെന്ററും.",
    },
    cardSummary: {
      en: "Study BBA, BCom or BA online with Malayalam classes and mentor support.",
      ml: "മലയാളത്തിലെ ക്ലാസുകളും മെന്ററുടെ സഹായവും നേടി BBA, BCom, BA എന്നിവ പഠിക്കാം.",
    },
    whoFor: [
      { en: "You passed Plus Two and want a degree you can study from home.", ml: "പ്ലസ് ടു കഴിഞ്ഞ്, വീട്ടിലിരുന്ന് പഠിക്കാവുന്ന ഡിഗ്രി ആഗ്രഹിക്കുന്നവർക്ക്." },
      { en: "You work or live in the Gulf and need classes in the evening, with recordings.", ml: "ജോലിയുള്ളവർക്കും ഗൾഫിലുള്ളവർക്കും: വൈകുന്നേര ക്ലാസുകളും റെക്കോർഡിങ്ങുകളും." },
      { en: "You want a commerce or business degree (BCom, BBA).", ml: "കൊമേഴ്സ്, ബിസിനസ് ഡിഗ്രി (BCom, BBA) ആഗ്രഹിക്കുന്നവർക്ക്." },
    ],
    courses: [
      {
        name: { en: "BCom", ml: "BCom" },
        body: "svsu",
        duration: Y(3),
        level: "degree",
        semesters: [
          { label: SEM(1), subjects: ["English Communication (Theory)", "English Communication", "Financial Accounting", "Business Organization and Management", "Business Communication"] },
          { label: SEM(2), subjects: ["Environmental Science", "Business Law", "Business Maths and Statistics", "International Business", "Human Values and Professional Ethics"] },
          { label: SEM(3), subjects: ["Auditing", "Income Tax Law and Practice", "Company Law", "Personality Development & Communication Skill"] },
          { label: SEM(4), subjects: ["Research Methodology", "Corporate Accounting", "Cost Accounting", "Entrepreneurship for Small Business"] },
          { label: SEM(5), subjects: ["Organisational Behaviour", "Principles of Marketing", "Principles of Micro Economics", "Personal Selling and Salesmanship", "Summer Training Project Report"] },
          { label: SEM(6), subjects: ["Banker & Customer Relationship", "Banking and Insurance", "Material Management", "Cyber Crimes and Law", "Dissertation"] },
        ],
      },
      {
        name: { en: "BBA", ml: "BBA" },
        body: "svsu",
        duration: Y(3),
        level: "degree",
        semesters: [
          { label: SEM(1), subjects: ["Cyber Crimes and Law", "English Communication (Theory)", "Principles of Management and Organisational Structure", "Principles of Economics"] },
          { label: SEM(2), subjects: ["Business Statistics", "Environmental Science", "Financial Accounting", "Insurance and Risk Management"] },
          { label: SEM(3), subjects: ["Computer Applications in Business Management", "Macroeconomics", "Personality Development and Communication Skills", "Principles of Marketing", "Tax Planning"] },
          { label: SEM(4), subjects: ["Business Research", "Commodity and Stock Market", "Cost and Management Accounting", "Human Resources Management", "Indian Economy"] },
          { label: SEM(5), subjects: ["Legal Aspects of Business", "Quantitative Techniques", "Universal Human Values and Professional Ethics"] },
          { label: SEM(6), subjects: ["Business Environment", "Business Policy and Strategy", "Counselling and Negotiation", "Financial Accounting", "Working Capital Management"] },
        ],
      },
      { name: { en: "BA (Triple Main)", ml: "BA (ട്രിപ്പിൾ മെയിൻ)" }, body: "svsu", duration: Y(3), level: "degree" },
    ],
    eligibility: [{ fact: "svsuUg", label: { en: "Degree programmes", ml: "ഡിഗ്രി കോഴ്സുകൾ" } }],
    documents: DEGREE_DOCUMENTS,
    keywords: ["Subharti University online degree", "online BCom Kerala"],
  },
  "sngou-calicut-programs": {
    slug: "sngou-calicut-programs",
    name: { en: "Kerala universities: SNGOU and University of Calicut", ml: "കേരളത്തിലെ സർവകലാശാലകൾ: SNGOU, കാലിക്കറ്റ് സർവകലാശാല" },
    cardName: { en: "SNGOU and Calicut University", ml: "SNGOU, കാലിക്കറ്റ് സർവകലാശാല" },
    provider: { en: "Sreenarayanaguru Open University (SNGOU) and University of Calicut", ml: "ശ്രീനാരായണഗുരു ഓപ്പൺ യൂണിവേഴ്സിറ്റി (SNGOU), കാലിക്കറ്റ് സർവകലാശാല" },
    bodies: ["sngou", "calicut"],
    levels: ["degree", "pg"],
    summary: {
      en: "Degrees from Kerala's own universities: BA History and BA Sociology (Honours) from the University of Calicut, and SNGOU's degree and PG programmes, with classes in Malayalam.",
      ml: "കേരളത്തിലെ സ്വന്തം സർവകലാശാലകളിൽ നിന്നുള്ള ഡിഗ്രികൾ: കാലിക്കറ്റ് സർവകലാശാലയുടെ BA ഹിസ്റ്ററി, BA സോഷ്യോളജി, SNGOU-വിന്റെ ഓപ്പൺ യൂണിവേഴ്സിറ്റി കോഴ്സുകൾ; മലയാളത്തിൽ ക്ലാസുകൾ.",
    },
    cardSummary: {
      en: "Explore SNGOU and Calicut University degrees with online Malayalam classes.",
      ml: "മലയാളത്തിലെ ഓൺലൈൻ ക്ലാസുകളോടെ SNGOU, കാലിക്കറ്റ് സർവകലാശാല കോഴ്സുകൾ പഠിക്കാം.",
    },
    whoFor: [
      { en: "You want a degree from a Kerala university.", ml: "കേരളത്തിലെ ഒരു സർവകലാശാലയിൽ നിന്ന് ഡിഗ്രി ആഗ്രഹിക്കുന്നവർക്ക്." },
      { en: "You prefer humanities subjects like History or Sociology.", ml: "ഹിസ്റ്ററി, സോഷ്യോളജി പോലുള്ള വിഷയങ്ങൾ ഇഷ്ടമുള്ളവർക്ക്." },
      { en: "You want to study from home with classes in Malayalam.", ml: "മലയാളത്തിൽ ക്ലാസുകളോടെ വീട്ടിലിരുന്ന് പഠിക്കാൻ ആഗ്രഹിക്കുന്നവർക്ക്." },
    ],
    courses: [
      { name: { en: "BA History (Honours)", ml: "BA ഹിസ്റ്ററി (ഓണേഴ്സ്)" }, body: "calicut", duration: Y(4), level: "degree", note: { en: "Online, through the university's Centre for Distance and Online Education (CDOE).", ml: "സർവകലാശാലയുടെ സെന്റർ ഫോർ ഡിസ്റ്റൻസ് ആൻഡ് ഓൺലൈൻ എജ്യുക്കേഷൻ (CDOE) വഴി ഓൺലൈനായി." } },
      { name: { en: "BA Sociology (Honours)", ml: "BA സോഷ്യോളജി (ഓണേഴ്സ്)" }, body: "calicut", duration: Y(4), level: "degree", note: { en: "Online, through the university's Centre for Distance and Online Education (CDOE).", ml: "സർവകലാശാലയുടെ സെന്റർ ഫോർ ഡിസ്റ്റൻസ് ആൻഡ് ഓൺലൈൻ എജ്യുക്കേഷൻ (CDOE) വഴി ഓൺലൈനായി." } },
      {
        name: { en: "SNGOU four-year Honours degrees", ml: "SNGOU നാലു വർഷ ഓണേഴ്സ് ഡിഗ്രികൾ" },
        body: "sngou",
        duration: Y(4),
        level: "degree",
        note: { en: "BA English, BA History, BA Malayalam, BA Sociology, BBA and BCom.", ml: "BA ഇംഗ്ലീഷ്, BA ഹിസ്റ്ററി, BA മലയാളം, BA സോഷ്യോളജി, BBA, BCom." },
      },
      {
        name: { en: "SNGOU three-year degrees", ml: "SNGOU മൂന്നു വർഷ ഡിഗ്രികൾ" },
        body: "sngou",
        duration: Y(3),
        level: "degree",
        note: { en: "BA Afzal-ul-Ulama, Arabic, Hindi, Sanskrit, Economics, Philosophy, Political Science and Nano Entrepreneurship; BCA; BSc Data Science and Analytics.", ml: "BA അഫ്സൽ-ഉൽ-ഉലമ, അറബിക്, ഹിന്ദി, സംസ്കൃതം, ഇക്കണോമിക്സ്, ഫിലോസഫി, പൊളിറ്റിക്കൽ സയൻസ്, നാനോ എന്റർപ്രണർഷിപ്പ്; BCA; BSc ഡാറ്റ സയൻസ് & അനലിറ്റിക്സ്." },
      },
      {
        name: { en: "SNGOU postgraduate programmes", ml: "SNGOU പിജി കോഴ്സുകൾ" },
        body: "sngou",
        duration: Y(2),
        level: "pg",
        note: { en: "MA in Arabic, English, Hindi, Malayalam, Sanskrit, Economics, History, Philosophy, Political Science, Public Administration or Sociology; MCom; MBA; MCA.", ml: "അറബിക്, ഇംഗ്ലീഷ്, ഹിന്ദി, മലയാളം, സംസ്കൃതം, ഇക്കണോമിക്സ്, ഹിസ്റ്ററി, ഫിലോസഫി, പൊളിറ്റിക്കൽ സയൻസ്, പബ്ലിക് അഡ്മിനിസ്ട്രേഷൻ, സോഷ്യോളജി എന്നിവയിൽ MA; MCom; MBA; MCA." },
      },
    ],
    eligibility: [
      { fact: "sgouUg", label: { en: "SNGOU degree programmes", ml: "SNGOU ഡിഗ്രി കോഴ്സുകൾ" } },
      { fact: "calicutUg", label: { en: "University of Calicut BA", ml: "കാലിക്കറ്റ് BA" } },
    ],
    documents: DEGREE_DOCUMENTS,
    keywords: ["SNGOU admission", "Calicut University distance BA", "Kerala open university"],
  },
};

/**
 * The learner's route through any programme: eight steps from enquiry to
 * result with a named coordinator.
 */
export const END_TO_END: { id: string; title: L10n; body: L10n }[] = [
  { id: "admission", title: { en: "Admission", ml: "അഡ്മിഷൻ" }, body: { en: "We check which route fits you and help you apply.", ml: "നിങ്ങൾക്ക് യോജിച്ച വഴി ഏതാണെന്ന് നോക്കി, അപേക്ഷിക്കാൻ സഹായിക്കും." } },
  { id: "documents", title: { en: "Documents", ml: "രേഖകൾ" }, body: { en: "Your coordinator tells you exactly which documents the board or university needs. You never upload them on this website.", ml: "ബോർഡിനോ യൂണിവേഴ്സിറ്റിക്കോ വേണ്ട രേഖകൾ ഏതൊക്കെയെന്ന് കോർഡിനേറ്റർ പറഞ്ഞുതരും. ഈ വെബ്സൈറ്റിൽ ഒന്നും അപ്‌ലോഡ് ചെയ്യേണ്ടതില്ല." } },
  { id: "classes", title: { en: "Classes", ml: "ക്ലാസുകൾ" }, body: { en: "Live classes in Malayalam, and recorded replays when you miss one.", ml: "മലയാളത്തിൽ ലൈവ് ക്ലാസുകൾ. പങ്കെടുക്കാൻ കഴിയാത്തപ്പോൾ റെക്കോർഡഡ് ക്ലാസുകൾ." } },
  { id: "assignments", title: { en: "Assignments", ml: "അസൈൻമെന്റുകൾ" }, body: { en: "Help to understand and complete each assignment on time.", ml: "ഓരോ അസൈൻമെന്റും മനസ്സിലാക്കി സമയത്ത് പൂർത്തിയാക്കാൻ സഹായം." } },
  { id: "exam-forms", title: { en: "Exam forms", ml: "പരീക്ഷാ ഫോം" }, body: { en: "Reminders and help with exam registration before the deadline.", ml: "അവസാന തീയതിക്കു മുമ്പ് പരീക്ഷാ രജിസ്ട്രേഷനിൽ ഓർമപ്പെടുത്തലും സഹായവും." } },
  { id: "hall-ticket", title: { en: "Hall ticket and mock tests", ml: "ഹാൾ ടിക്കറ്റും മോക്ക് ടെസ്റ്റുകളും" }, body: { en: "Help downloading your hall ticket, plus previous-question analysis and mock tests.", ml: "ഹാൾ ടിക്കറ്റ് ഡൗൺലോഡ് ചെയ്യാൻ സഹായം, മുൻ ചോദ്യപേപ്പർ വിശകലനവും മോക്ക് ടെസ്റ്റുകളും." } },
  { id: "result", title: { en: "Result", ml: "റിസൾട്ട്" }, body: { en: "We help you check your result and understand what it means.", ml: "റിസൾട്ട് നോക്കാനും അത് മനസ്സിലാക്കാനും സഹായിക്കും." } },
  { id: "next-step", title: { en: "Next step", ml: "അടുത്ത ചുവട്" }, body: { en: "Plus Two after 10th, a degree after Plus Two, a PG after a degree: we plan it with you.", ml: "പത്താം ക്ലാസിനു ശേഷം പ്ലസ് ടു, പ്ലസ് ടുവിനു ശേഷം ഡിഗ്രി, ഡിഗ്രിക്കു ശേഷം പിജി: ഒരുമിച്ച് പ്ലാൻ ചെയ്യാം." } },
];

/** The method (from the academy's materials). */
export const METHOD: { title: L10n; body: L10n }[] = [
  { title: { en: "Live classes", ml: "ലൈവ് ക്ലാസുകൾ" }, body: { en: "Taught in Malayalam, every evening from 5 to 11 PM India time, Monday to Saturday.", ml: "മലയാളത്തിൽ, തിങ്കൾ മുതൽ ശനി വരെ എല്ലാ ദിവസവും വൈകിട്ട് 5 മുതൽ രാത്രി 11 വരെ (ഇന്ത്യൻ സമയം)." } },
  { title: { en: "Recorded replays", ml: "റെക്കോർഡഡ് ക്ലാസുകൾ" }, body: { en: "Missed a class? Watch it later on the learning portal.", ml: "ക്ലാസ് നഷ്ടപ്പെട്ടോ? പിന്നീട് പോർട്ടലിൽ കാണാം." } },
  { title: { en: "A mentor and a coordinator", ml: "ഒരു മെന്ററും ഒരു കോർഡിനേറ്ററും" }, body: { en: "A mentor for your academic questions, and a coordinator who knows your progress and checks in with you.", ml: "പഠന സംശയങ്ങൾക്ക് ഒരു മെന്റർ, നിങ്ങളുടെ പുരോഗതി അറിഞ്ഞ് ഇടയ്ക്കിടെ അന്വേഷിക്കുന്ന ഒരു കോർഡിനേറ്റർ." } },
  { title: { en: "Study materials", ml: "പഠന സാമഗ്രികൾ" }, body: { en: "Notes and study material for your subjects, on the portal.", ml: "നിങ്ങളുടെ വിഷയങ്ങൾക്കുള്ള നോട്ടുകളും പഠന സാമഗ്രികളും പോർട്ടലിൽ." } },
  { title: { en: "Previous-question analysis and mock tests", ml: "മുൻ ചോദ്യപേപ്പർ വിശകലനവും മോക്ക് ടെസ്റ്റുകളും" }, body: { en: "Learn what the exam asks, then practise under exam conditions.", ml: "പരീക്ഷ എന്താണ് ചോദിക്കുന്നതെന്ന് മനസ്സിലാക്കി, പരീക്ഷാ സാഹചര്യത്തിൽ പരിശീലിക്കാം." } },
  { title: { en: "Spoken English and skill programmes", ml: "സ്പോക്കൺ ഇംഗ്ലീഷും സ്കിൽ പ്രോഗ്രാമുകളും" }, body: { en: "Extra sessions on spoken English, presentations and digital skills, alongside your course.", ml: "കോഴ്സിനൊപ്പം സ്പോക്കൺ ഇംഗ്ലീഷ്, പ്രസന്റേഷൻ, ഡിജിറ്റൽ സ്കില്ലുകൾ എന്നിവയിൽ അധിക സെഷനുകൾ." } },
];

/** How a new learner meets their coordinator and mentor (How We Teach). */
export const COORDINATOR: L10n[] = [
  {
    en: "The day your admission is confirmed, our team assigns you a coordinator. There is no form to fill and nothing to choose: we match each new learner with a coordinator who has room to give them proper attention, and that person stays with you until your result.",
    ml: "അഡ്മിഷൻ ഉറപ്പാകുന്ന ദിവസം തന്നെ ഞങ്ങളുടെ ടീം നിങ്ങൾക്ക് ഒരു കോർഡിനേറ്ററെ നിശ്ചയിക്കും. ഫോം പൂരിപ്പിക്കേണ്ട, ഒന്നും തിരഞ്ഞെടുക്കേണ്ട: ഓരോ പുതിയ പഠിതാവിനും നന്നായി ശ്രദ്ധിക്കാൻ സമയമുള്ള ഒരു കോർഡിനേറ്ററെ ഞങ്ങൾ കണ്ടെത്തും. റിസൾട്ട് വരെ ആ വ്യക്തി കൂടെയുണ്ടാകും.",
  },
  {
    en: "Your coordinator introduces themselves on WhatsApp, adds you to your batch, and walks you through the portal, the timetable and your first class. From then on they are the one person who knows where you are: reminders before every deadline, a call when you go quiet, and a familiar voice when things get hard.",
    ml: "കോർഡിനേറ്റർ WhatsApp-ൽ സ്വയം പരിചയപ്പെടുത്തി, നിങ്ങളെ ബാച്ചിൽ ചേർത്ത്, പോർട്ടലും ടൈംടേബിളും ആദ്യ ക്ലാസും പരിചയപ്പെടുത്തും. അന്നുമുതൽ നിങ്ങൾ എവിടെ എത്തിയെന്ന് അറിയുന്ന ഒരാൾ: ഓരോ ഡെഡ്‌ലൈനിനും മുൻപ് ഓർമ്മപ്പെടുത്തൽ, കുറച്ചു ദിവസം കാണാതായാൽ ഒരു വിളി, ബുദ്ധിമുട്ടുള്ളപ്പോൾ പരിചിതമായ ഒരു ശബ്ദം.",
  },
  {
    en: "Every learner also has a mentor for academic questions: a subject doubt, an assignment, how to answer in the exam. Your coordinator keeps you on track; your mentor helps you learn.",
    ml: "പഠന സംശയങ്ങൾക്ക് ഓരോ പഠിതാവിനും ഒരു മെന്ററും ഉണ്ട്: വിഷയത്തിലെ സംശയം, അസൈൻമെന്റ്, പരീക്ഷയിൽ എങ്ങനെ ഉത്തരമെഴുതണം. കോർഡിനേറ്റർ നിങ്ങളെ ട്രാക്കിൽ നിർത്തും; മെന്റർ പഠിക്കാൻ സഹായിക്കും.",
  },
];

/** Programme slugs that a body runs (for partners and approvals pages). */
export const programmesOf = (body: BodyId) => PROGRAMME_SLUGS.filter((s) => programmes[s].bodies.includes(body));
