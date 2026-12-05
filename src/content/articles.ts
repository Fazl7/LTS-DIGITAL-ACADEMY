/**
 * The 15-article cluster (spec v2 §8 "Content engine"). Each article shows
 * its sources, reviewer and last-checked date. Only `status: "published"`
 * articles (a named human reviewer + date) are visible to visitors; drafts
 * and outlines show only where gaps show (dev, preview, ?gaps=1).
 *
 * Facts inside articles come from the sourced rules file or official pages;
 * keywords are from spec §8 and need the research pass in the launch
 * checklist (search volumes were not measured).
 */
import type { L10n } from "@/i18n/config";
import { rules } from "@/lib/checker/engine";

export interface Article {
  slug: string;
  title: L10n;
  keyword: string;
  pillar: "nios" | "ignou" | "universities" | "gulf" | "study-skills";
  summary: L10n;
  /** Outline (draft headings). */
  outline: string[];
  /** Full body paragraphs (English source). Empty = outline only. */
  body: { h?: string; p: string }[];
  sources: string[];
  status: "outline" | "draft" | "published";
  reviewer: string | null;
  lastChecked: string | null;
}

const f = rules.facts;

export const ARTICLES: Article[] = [
  {
    slug: "nios-transfer-of-credit",
    title: { en: "NIOS transfer of credit (TOC): carry over subjects you already passed", ml: "NIOS ട്രാൻസ്ഫർ ഓഫ് ക്രെഡിറ്റ് (TOC): ജയിച്ച വിഷയങ്ങൾ മാറ്റിയെടുക്കാം" },
    keyword: "transfer of credit NIOS",
    pillar: "nios",
    summary: { en: "If you passed some subjects at another board, you may not have to study them again.", ml: "മറ്റൊരു ബോർഡിൽ ചില വിഷയങ്ങൾ ജയിച്ചിട്ടുണ്ടെങ്കിൽ അവ വീണ്ടും പഠിക്കേണ്ടി വരില്ല." },
    outline: ["What TOC is", "How many subjects", "How recent they must be", "Documents to ask about", "When TOC doesn't fit"],
    body: [
      { p: "Transfer of Credit (TOC) lets you carry subjects you already passed at another recognised board into NIOS, so you study only what is left." },
      { h: "How many subjects", p: f.niosTocMaxSubjects.text },
      { h: "How recent", p: `${f.niosTocWindowYears.text} ${f.niosTocWindowYears.conflict ?? ""}`.trim() },
      { h: "Before you apply", p: "Rules change and sources sometimes differ. A mentor checks your marks list against the current NIOS rules with you before you apply. You never need to upload documents on this website." },
    ],
    sources: [...new Set([...f.niosTocMaxSubjects.sources, ...f.niosTocWindowYears.sources])],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "nios-10th-kerala",
    title: { en: "NIOS 10th in Kerala: who can join and how it works", ml: "കേരളത്തിൽ NIOS 10-ാം ക്ലാസ്: ആർക്കൊക്കെ, എങ്ങനെ" },
    keyword: "NIOS 10th Kerala",
    pillar: "nios",
    summary: { en: "Minimum age, what you need, and how classes and exams work.", ml: "കുറഞ്ഞ പ്രായം, വേണ്ടവ, ക്ലാസുകളും പരീക്ഷകളും എങ്ങനെ." },
    outline: ["Who can join", "Subjects", "Exams and centres", "Studying in Malayalam", "Next step after 10th"],
    body: [
      { h: "Who can join", p: `${f.niosSecondaryMinAge.text} ${f.niosSecondaryMinAge.conflict ?? ""}`.trim() },
      { p: "Subjects, durations and exam centres must be confirmed for the current session (gap G17)." },
    ],
    sources: f.niosSecondaryMinAge.sources,
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "nios-plus-two-kerala",
    title: { en: "NIOS Plus Two in Kerala: streams, eligibility and exams", ml: "കേരളത്തിൽ NIOS പ്ലസ് ടു: സ്ട്രീമുകൾ, യോഗ്യത, പരീക്ഷ" },
    keyword: "NIOS Plus Two Kerala",
    pillar: "nios",
    summary: { en: "Science, Commerce or Humanities through NIOS, after 10th.", ml: "10-ാം ക്ലാസിനു ശേഷം NIOS വഴി സയൻസ്, കൊമേഴ്സ്, ഹ്യുമാനിറ്റീസ്." },
    outline: ["Who can join", "Choosing a stream", "TOC from Kerala Plus Two", "Exams", "After Plus Two"],
    body: [{ h: "Who can join", p: f.niosSeniorSecondaryMinAge.text }],
    sources: f.niosSeniorSecondaryMinAge.sources,
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  { slug: "nios-tma-guide", title: { en: "NIOS TMA guide: how to write and submit assignments", ml: "NIOS TMA ഗൈഡ്: അസൈൻമെന്റുകൾ എഴുതാനും സമർപ്പിക്കാനും" }, keyword: "NIOS TMA guide", pillar: "nios", summary: { en: "What a TMA is, deadlines and common mistakes.", ml: "TMA എന്താണ്, അവസാന തീയതികൾ, സാധാരണ തെറ്റുകൾ." }, outline: ["What a TMA is", "Where to find the questions", "Writing tips", "Submitting", "Deadlines (from the official notice)"], body: [], sources: ["https://www.nios.ac.in/"], status: "outline", reviewer: null, lastChecked: null },
  { slug: "kerala-sslc-say-or-nios", title: { en: "Missed some SSLC subjects? SAY exam or NIOS", ml: "SSLC-യിൽ ചില വിഷയങ്ങൾ ബാക്കിയോ? SAY പരീക്ഷയോ NIOS-ഓ" }, keyword: "SSLC SAY exam or NIOS", pillar: "nios", summary: { en: "When the SAY exam is quicker and cheaper, and when NIOS fits better.", ml: "SAY പരീക്ഷ എപ്പോൾ വേഗവും ചെലവ് കുറഞ്ഞതും, NIOS എപ്പോൾ യോജിക്കും." }, outline: ["SAY in brief", "NIOS with TOC", "Which to choose", "Ask a mentor"], body: [{ p: f.keralaSslcSayMaxSubjects.text }, { p: f.keralaSslcSayMaxSubjects.conflict ?? "" }], sources: f.keralaSslcSayMaxSubjects.sources, status: "draft", reviewer: null, lastChecked: rules.lastChecked },
  { slug: "nios-for-gulf-students", title: { en: "NIOS for Gulf students: studying from the UAE, Saudi and beyond", ml: "ഗൾഫിലുള്ളവർക്ക് NIOS" }, keyword: "NIOS for Gulf students", pillar: "gulf", summary: { en: "Classes across time zones, exam centres and attestation questions.", ml: "സമയമേഖലകൾക്കപ്പുറം ക്ലാസുകൾ, പരീക്ഷാ കേന്ദ്രങ്ങൾ, അറ്റസ്റ്റേഷൻ." }, outline: ["Time zones and recordings", "Overseas exam centres (official list)", "Attestation: ask first", "Talk to a mentor"], body: [], sources: ["https://www.nios.ac.in/"], status: "outline", reviewer: null, lastChecked: null },
  { slug: "ignou-admission-guide", title: { en: "IGNOU admission: a step-by-step guide", ml: "IGNOU അഡ്മിഷൻ: ഓരോ ഘട്ടമായി" }, keyword: "IGNOU admission and assignments", pillar: "ignou", summary: { en: "Choosing a programme, applying, and what happens next.", ml: "കോഴ്സ് തിരഞ്ഞെടുക്കൽ, അപേക്ഷ, പിന്നെ എന്ത്." }, outline: ["Choosing a programme", "Admission cycles (official dates)", "Documents", "After admission"], body: [], sources: ["https://ignou.ac.in/"], status: "outline", reviewer: null, lastChecked: null },
  { slug: "ignou-assignments", title: { en: "IGNOU assignments: format, submission and marks", ml: "IGNOU അസൈൻമെന്റുകൾ: ഫോർമാറ്റ്, സമർപ്പണം, മാർക്ക്" }, keyword: "IGNOU assignments", pillar: "ignou", summary: { en: "How assignments count and how to submit them on time.", ml: "അസൈൻമെന്റുകൾ എങ്ങനെ കണക്കാക്കുന്നു, സമയത്ത് എങ്ങനെ സമർപ്പിക്കാം." }, outline: ["Why they matter", "Format", "Submission", "Checking status"], body: [], sources: ["https://ignou.ac.in/"], status: "outline", reviewer: null, lastChecked: null },
  { slug: "ignou-exam-form-hall-ticket", title: { en: "IGNOU exam form and hall ticket: what to do and when", ml: "IGNOU പരീക്ഷാ ഫോമും ഹാൾ ടിക്കറ്റും" }, keyword: "IGNOU hall ticket", pillar: "ignou", summary: { en: "Exam registration and downloading your hall ticket.", ml: "പരീക്ഷാ രജിസ്ട്രേഷനും ഹാൾ ടിക്കറ്റ് ഡൗൺലോഡും." }, outline: ["Exam form", "Hall ticket", "Exam day", "Results"], body: [], sources: ["https://ignou.ac.in/"], status: "outline", reviewer: null, lastChecked: null },
  { slug: "online-degree-malayalam", title: { en: "Online degree in Malayalam: what to check before you join", ml: "മലയാളത്തിൽ ഓൺലൈൻ ഡിഗ്രി: ചേരും മുമ്പ് ഉറപ്പാക്കേണ്ടവ" }, keyword: "online degree Malayalam", pillar: "universities", summary: { en: "Recognition, study support, fees and exams: a checklist.", ml: "അംഗീകാരം, പഠന സഹായം, ഫീസ്, പരീക്ഷ: ഒരു ചെക്ക്‌ലിസ്റ്റ്." }, outline: ["Is it recognised for your purpose", "How classes work", "Fees in full", "Exams", "Questions to ask"], body: [], sources: ["https://deb.ugc.ac.in/"], status: "outline", reviewer: null, lastChecked: null },
  { slug: "ugc-deb-online-degree-check", title: { en: "How to check an online degree on the UGC-DEB list", ml: "UGC-DEB പട്ടികയിൽ ഓൺലൈൻ ഡിഗ്രി എങ്ങനെ പരിശോധിക്കാം" }, keyword: "UGC-DEB online degree", pillar: "universities", summary: { en: "Find the university and programme on the regulator's own list.", ml: "റെഗുലേറ്ററുടെ പട്ടികയിൽ യൂണിവേഴ്സിറ്റിയും കോഴ്സും കണ്ടെത്താം." }, outline: ["Why it matters", "Where the list is", "What to look for (year, programme, mode)", "If it isn't listed"], body: [], sources: ["https://deb.ugc.ac.in/"], status: "outline", reviewer: null, lastChecked: null },
  { slug: "degree-after-plus-two-working-adults", title: { en: "A degree after Plus Two while you work", ml: "ജോലിക്കൊപ്പം പ്ലസ് ടുവിന് ശേഷം ഡിഗ്രി" }, keyword: "degree while working Kerala", pillar: "universities", summary: { en: "Choosing a programme and a study routine that fits a job.", ml: "ജോലിക്ക് യോജിച്ച കോഴ്സും പഠനരീതിയും." }, outline: ["Your goal first", "Programme options", "A weekly routine", "Support that helps"], body: [], sources: [], status: "outline", reviewer: null, lastChecked: null },
  { slug: "study-routine-for-working-adults", title: { en: "A study routine for working adults and homemakers", ml: "ജോലിക്കാർക്കും വീട്ടമ്മമാർക്കും ഒരു പഠനരീതി" }, keyword: "study tips for adult learners", pillar: "study-skills", summary: { en: "Small daily habits that add up to a pass.", ml: "ചെറിയ ദിവസേനയുള്ള ശീലങ്ങൾ." }, outline: ["Twenty minutes a day", "Using recordings well", "Revision before exams", "Mock tests"], body: [], sources: [], status: "outline", reviewer: null, lastChecked: null },
  { slug: "mock-tests-exam-preparation", title: { en: "Exam preparation and mock tests: how to use them", ml: "പരീക്ഷാ തയ്യാറെടുപ്പും മോക്ക് ടെസ്റ്റുകളും" }, keyword: "NIOS exam preparation", pillar: "study-skills", summary: { en: "Practise under exam conditions and learn from each attempt.", ml: "പരീക്ഷാ സാഹചര്യത്തിൽ പരിശീലിക്കാം." }, outline: ["Why mock tests", "Timing yourself", "Reviewing mistakes", "The week before"], body: [], sources: [], status: "outline", reviewer: null, lastChecked: null },
  { slug: "certificate-attestation-gulf", title: { en: "Certificate attestation for Gulf jobs: questions to ask first", ml: "ഗൾഫ് ജോലിക്കുള്ള സർട്ടിഫിക്കറ്റ് അറ്റസ്റ്റേഷൻ: ആദ്യം ചോദിക്കേണ്ടവ" }, keyword: "certificate attestation Gulf NIOS", pillar: "gulf", summary: { en: "Ask your employer and the embassy what they accept before you choose a course.", ml: "കോഴ്സ് തിരഞ്ഞെടുക്കും മുമ്പ് തൊഴിലുടമയോടും എംബസിയോടും ചോദിക്കുക." }, outline: ["Why ask first", "Who to ask", "What we can help with", "What we can't promise"], body: [], sources: [], status: "outline", reviewer: null, lastChecked: null },
];

export const publishedArticles = () => ARTICLES.filter((a) => a.status === "published" && a.reviewer && a.lastChecked);
