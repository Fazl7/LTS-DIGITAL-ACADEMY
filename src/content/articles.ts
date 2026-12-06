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
    title: { en: "NIOS 10th in Kerala: who can join and how it works", ml: "കേരളത്തിൽ NIOS പത്താം ക്ലാസ്: ആർക്കൊക്കെ, എങ്ങനെ" },
    keyword: "NIOS 10th Kerala",
    pillar: "nios",
    summary: { en: "Minimum age, what you need, and how classes and exams work.", ml: "കുറഞ്ഞ പ്രായം, വേണ്ടവ, ക്ലാസുകളും പരീക്ഷകളും എങ്ങനെ." },
    outline: ["Who can join", "Subjects", "Assignments and exams", "Studying in Malayalam", "Next step after 10th"],
    body: [
      { p: "The National Institute of Open Schooling (NIOS) is the Government of India's open school. Its Secondary (10th) certificate is a full Class 10 qualification, so it is a common route for people in Kerala who left school early, failed SSLC, or need a 10th certificate for a job or for going abroad." },
      { h: "Who can join", p: f.niosSecondaryMinAge.text },
      { h: "Subjects", p: "You study five subjects, including at least one language, chosen from the NIOS list. If you passed some subjects at another board within the allowed window, Transfer of Credit (TOC) may let you carry them over so you study fewer." },
      { h: "Assignments and exams", p: "Each subject has a Tutor Marked Assignment (TMA) that counts towards your result. Public exams are held twice a year, in March/April and October/November, at NIOS exam centres. Exam fees and TMA deadlines are announced in official NIOS notifications; we list the current ones on our notifications page." },
      { h: "Studying in Malayalam", p: "Our live classes run in Malayalam from 5 to 11 PM IST, Monday to Saturday, and every class is recorded. Your mentor helps you plan your subjects and your coordinator keeps track of registration, TMA and exam-form dates for you." },
      { h: "Next step after 10th", p: "After NIOS 10th you can go on to NIOS Plus Two, a Kerala Higher Secondary or another board's Plus Two, and later a degree." },
    ],
    sources: [...f.niosSecondaryMinAge.sources, "https://www.nios.ac.in/"],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "nios-plus-two-kerala",
    title: { en: "NIOS Plus Two in Kerala: streams, eligibility and exams", ml: "കേരളത്തിൽ NIOS പ്ലസ് ടു: സ്ട്രീമുകൾ, യോഗ്യത, പരീക്ഷ" },
    keyword: "NIOS Plus Two Kerala",
    pillar: "nios",
    summary: { en: "Science, Commerce or Humanities through NIOS, after 10th.", ml: "പത്താം ക്ലാസിനു ശേഷം NIOS വഴി സയൻസ്, കൊമേഴ്സ്, ഹ്യുമാനിറ്റീസ്." },
    outline: ["Who can join", "Choosing subjects", "TOC from Kerala Plus Two", "Exams", "After Plus Two"],
    body: [
      { h: "Who can join", p: f.niosSeniorSecondaryMinAge.text },
      { h: "Choosing subjects", p: "NIOS does not fix streams the way schools do. You pick five subjects, including a language, and the combination decides what you can study next. If you want a particular degree later, tell your mentor first so the subjects match its requirements." },
      { h: "TOC from Kerala Plus Two", p: `If you failed some Plus Two subjects in Kerala, you may not need to start again. ${f.niosTocMaxSubjects.text} ${f.niosTocWindowYears.text}` },
      { h: "Exams", p: "Each subject has a TMA and a public exam, held in March/April and October/November. Practical subjects also have a practical exam. Dates and fees come from official NIOS notifications." },
      { h: "After Plus Two", p: "An NIOS Senior Secondary pass is accepted for admission to degree programmes, including the online and distance degrees we support at IGNOU, JAIN Online, Subharti, SNGOU and Calicut CDOE. Always check the specific programme's eligibility." },
    ],
    sources: [...new Set([...f.niosSeniorSecondaryMinAge.sources, ...f.niosTocMaxSubjects.sources])],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "nios-tma-guide",
    title: { en: "NIOS TMA guide: how to write and submit assignments", ml: "NIOS TMA ഗൈഡ്: അസൈൻമെന്റുകൾ എഴുതാനും സമർപ്പിക്കാനും" },
    keyword: "NIOS TMA guide",
    pillar: "nios",
    summary: { en: "What a TMA is, deadlines and common mistakes.", ml: "TMA എന്താണ്, അവസാന തീയതികൾ, സാധാരണ തെറ്റുകൾ." },
    outline: ["What a TMA is", "Where to find the questions", "Writing tips", "Submitting", "Deadlines (from the official notice)"],
    body: [
      { h: "What a TMA is", p: "A Tutor Marked Assignment (TMA) is a set of questions for each subject. Your TMA marks are shown on your marksheet alongside the exam, so a good TMA helps your result." },
      { h: "Where to find the questions", p: "NIOS publishes the TMA questions for each session on its website. Make sure you use the questions for your exam session and your medium." },
      { h: "Writing tips", p: "Write in your own words and in your own handwriting. Answer every question, keep to the word limits, and write your name, enrolment number and subject on each page. Copied answers can be rejected." },
      { h: "Submitting", p: "Follow the method given in the official notification for your session; in recent sessions TMAs have been scanned and uploaded online. Keep a copy of what you uploaded and the confirmation." },
      { h: "Deadlines", p: "For the March/April 2027 exams, NIOS Notification 49/2026 asks learners to upload TMAs by 31 January 2027. Your coordinator reminds you before the deadline." },
    ],
    sources: ["https://cdn.nios.ac.in/cms/documents/2026/Nov/19/1795063186_Notificaton__49_2026_Uploading_of_TMA.pdf", "https://www.nios.ac.in/"],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "kerala-sslc-say-or-nios",
    title: { en: "Missed some SSLC subjects? SAY exam or NIOS", ml: "SSLC-യിൽ ചില വിഷയങ്ങൾ ബാക്കിയോ? SAY പരീക്ഷയോ NIOS-ഓ" },
    keyword: "SSLC SAY exam or NIOS",
    pillar: "nios",
    summary: { en: "When the SAY exam is quicker and cheaper, and when NIOS fits better.", ml: "SAY പരീക്ഷ എപ്പോൾ വേഗവും ചെലവ് കുറഞ്ഞതും, NIOS എപ്പോൾ യോജിക്കും." },
    outline: ["SAY in brief", "NIOS with TOC", "Which to choose", "Ask a mentor"],
    body: [
      { h: "SAY in brief", p: `${f.keralaSslcSayMaxSubjects.text} ${f.keralaSslcSayMaxSubjects.conflict ?? ""}`.trim() },
      { h: "NIOS with TOC", p: `If the SAY window has passed or you failed more subjects than SAY allows, NIOS Secondary is another way to get a 10th certificate. ${f.niosTocMaxSubjects.text}` },
      { h: "Which to choose", p: "If you are eligible for SAY this year, it is usually the quickest route because you write only the subjects you missed. NIOS fits better when SAY is not open to you, when years have passed, or when you need flexible study around work." },
      { h: "Ask a mentor", p: "Send us your marks list on WhatsApp and a mentor will tell you which route fits, free of charge." },
    ],
    sources: [...new Set([...f.keralaSslcSayMaxSubjects.sources, ...f.niosTocMaxSubjects.sources])],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "nios-for-gulf-students",
    title: { en: "NIOS for Gulf students: studying from the UAE, Saudi and beyond", ml: "ഗൾഫിലുള്ളവർക്ക് NIOS" },
    keyword: "NIOS for Gulf students",
    pillar: "gulf",
    summary: { en: "Classes across time zones, exam centres and attestation questions.", ml: "സമയമേഖലകൾക്കപ്പുറം ക്ലാസുകൾ, പരീക്ഷാ കേന്ദ്രങ്ങൾ, അറ്റസ്റ്റേഷൻ." },
    outline: ["Time zones and recordings", "Exam centres (official list)", "Attestation: ask first", "Talk to a mentor"],
    body: [
      { h: "Time zones and recordings", p: "Our live classes run from 5 to 11 PM IST, which is 3:30 to 9:30 PM in the UAE. Many Gulf learners join the 9 to 11 PM IST batch after work, and every class is recorded so you can catch up on your day off." },
      { h: "Exam centres", p: "NIOS publishes its exam centre list for each session, including any centres outside India. Check the official list for your session before you register, and plan your travel if you need to sit the exam in India." },
      { h: "Attestation: ask first", p: "If you need your certificate attested for a job or visa, ask your employer and the embassy what they accept before you start. We help you understand the steps but cannot promise an outcome that another authority decides." },
      { h: "Talk to a mentor", p: "Our UAE helpdesk answers on WhatsApp and phone. A mentor helps you choose subjects and your coordinator handles the dates." },
    ],
    sources: ["https://www.nios.ac.in/"],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "ignou-admission-guide",
    title: { en: "IGNOU admission: a step-by-step guide", ml: "IGNOU അഡ്മിഷൻ: ഓരോ ഘട്ടമായി" },
    keyword: "IGNOU admission and assignments",
    pillar: "ignou",
    summary: { en: "Choosing a programme, applying, and what happens next.", ml: "കോഴ്സ് തിരഞ്ഞെടുക്കൽ, അപേക്ഷ, പിന്നെ എന്ത്." },
    outline: ["Choosing a programme", "Who can apply", "Admission cycles", "Documents", "After admission"],
    body: [
      { h: "Choosing a programme", p: "IGNOU offers bachelor's, master's, diploma and certificate programmes in open and distance and online modes. Start from what you need the degree for, a job, a promotion or further study, and pick the programme that fits." },
      { h: "Who can apply", p: `${f.ignouUg.text} ${f.ignouPg.text}` },
      { h: "Admission cycles", p: "Most programmes admit twice a year, for the January and July sessions. IGNOU announces the dates on its website; continuing learners re-register for each new year or semester (for the January 2027 session, re-registration is open until 31 January 2027)." },
      { h: "Documents", p: "You apply on IGNOU's own admission portal with a photo, signature, and your qualifying certificates. Never share your documents with anyone who is not IGNOU or your academy coordinator." },
      { h: "After admission", p: "You receive an enrolment number and access to study material. Then come assignments, exam forms and term-end exams, which our coordinators track for you." },
    ],
    sources: [...new Set([...f.ignouUg.sources, "https://onlinerr.ignou.ac.in/", "https://ignou.ac.in/"])],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "ignou-assignments",
    title: { en: "IGNOU assignments: format, submission and marks", ml: "IGNOU അസൈൻമെന്റുകൾ: ഫോർമാറ്റ്, സമർപ്പണം, മാർക്ക്" },
    keyword: "IGNOU assignments",
    pillar: "ignou",
    summary: { en: "How assignments count and how to submit them on time.", ml: "അസൈൻമെന്റുകൾ എങ്ങനെ കണക്കാക്കുന്നു, സമയത്ത് എങ്ങനെ സമർപ്പിക്കാം." },
    outline: ["Why they matter", "Format", "Submission", "Checking status"],
    body: [
      { h: "Why they matter", p: "Assignments are part of IGNOU's continuous evaluation. For most courses you must submit them to be allowed into the term-end exam, and the marks count towards your final grade." },
      { h: "Format", p: "Download the assignment questions for your session from IGNOU's website. Write by hand unless told otherwise, put your enrolment number, course code and study centre on the cover page, and answer in your own words." },
      { h: "Submission", p: "Submit to your regional centre or study centre in the way and by the date IGNOU announces for your session. Keep the receipt or acknowledgement." },
      { h: "Checking status", p: "Assignment status and marks appear on IGNOU's student services pages after they are evaluated. If something is missing, your coordinator helps you follow it up with the regional centre." },
    ],
    sources: ["https://ignou.ac.in/"],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "ignou-exam-form-hall-ticket",
    title: { en: "IGNOU exam form and hall ticket: what to do and when", ml: "IGNOU പരീക്ഷാ ഫോമും ഹാൾ ടിക്കറ്റും" },
    keyword: "IGNOU hall ticket",
    pillar: "ignou",
    summary: { en: "Exam registration and downloading your hall ticket.", ml: "പരീക്ഷാ രജിസ്ട്രേഷനും ഹാൾ ടിക്കറ്റ് ഡൗൺലോഡും." },
    outline: ["Exam form", "Hall ticket", "Exam day", "Results"],
    body: [
      { h: "Exam form", p: "Before each term-end exam (June and December) you fill in the exam form online and pay the exam fee for the courses you will write. Late fees apply after the first deadline." },
      { h: "Hall ticket", p: "IGNOU releases hall tickets online a week or two before the exams. Download it with your enrolment number and check your courses, centre and photo." },
      { h: "Exam day", p: "Carry the hall ticket and your IGNOU identity card. The December 2026 term-end exams run from 25 November 2026 to 14 January 2027 under the revised date sheet." },
      { h: "Results", p: "Results and grade cards are published on IGNOU's website. If a result looks wrong, re-evaluation and photocopy requests have their own deadlines." },
    ],
    sources: ["https://www.ignou.ac.in/viewFile/SED/notification/Revised-Datesheet-Dec26-30-11-26.pdf", "https://ignou.ac.in/"],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "online-degree-malayalam",
    title: { en: "Online degree in Malayalam: what to check before you join", ml: "മലയാളത്തിൽ ഓൺലൈൻ ഡിഗ്രി: ചേരും മുമ്പ് ഉറപ്പാക്കേണ്ടവ" },
    keyword: "online degree Malayalam",
    pillar: "universities",
    summary: { en: "Recognition, study support, fees and exams: a checklist.", ml: "അംഗീകാരം, പഠന സഹായം, ഫീസ്, പരീക്ഷ: ഒരു ചെക്ക്‌ലിസ്റ്റ്." },
    outline: ["Is it recognised for your purpose", "How classes work", "Fees in full", "Exams", "Questions to ask"],
    body: [
      { h: "Is it recognised for your purpose", p: "Check that the university is entitled by UGC-DEB to offer that programme in that mode for your admission year. Then ask whoever will use the degree, an employer, a PSC or a foreign authority, whether they accept it." },
      { h: "How classes work", p: "The degree is awarded by the university. An academy like ours helps you study: live Malayalam classes, recordings, a mentor and a coordinator who tracks your dates." },
      { h: "Fees in full", p: "Ask for the full fee, including what goes to the university, and the payment dates. We explain this before you join and take payment by UPI or bank transfer only." },
      { h: "Exams", p: "Ask how and where exams are held, online or at a centre, and how often." },
      { h: "Questions to ask", p: "Which university awards the degree? Is it on the UGC-DEB list for this year? What exactly does the academy do, and what does the university do? Who do I call if something goes wrong?" },
    ],
    sources: ["https://deb.ugc.ac.in/"],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "ugc-deb-online-degree-check",
    title: { en: "How to check an online degree on the UGC-DEB list", ml: "UGC-DEB പട്ടികയിൽ ഓൺലൈൻ ഡിഗ്രി എങ്ങനെ പരിശോധിക്കാം" },
    keyword: "UGC-DEB online degree",
    pillar: "universities",
    summary: { en: "Find the university and programme on the regulator's own list.", ml: "റെഗുലേറ്ററുടെ പട്ടികയിൽ യൂണിവേഴ്സിറ്റിയും കോഴ്സും കണ്ടെത്താം." },
    outline: ["Why it matters", "Where the list is", "What to look for", "If it isn't listed"],
    body: [
      { h: "Why it matters", p: "In India, universities need UGC-DEB entitlement to offer degrees in open and distance learning (ODL) or online mode. A degree from a programme that was not entitled may not be accepted." },
      { h: "Where the list is", p: "The Distance Education Bureau publishes the lists of entitled universities and programmes on deb.ugc.ac.in, by academic year and mode." },
      { h: "What to look for", p: "Find the university, then check that your exact programme appears for your admission year and in the right mode (ODL or online). Note the date you checked." },
      { h: "If it isn't listed", p: "Do not join until the university or the academy shows you where it is listed. Our approvals page links to the official source for every board and university we support." },
    ],
    sources: ["https://deb.ugc.ac.in/"],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "degree-after-plus-two-working-adults",
    title: { en: "A degree after Plus Two while you work", ml: "ജോലിക്കൊപ്പം പ്ലസ് ടുവിന് ശേഷം ഡിഗ്രി" },
    keyword: "degree while working Kerala",
    pillar: "universities",
    summary: { en: "Choosing a programme and a study routine that fits a job.", ml: "ജോലിക്ക് യോജിച്ച കോഴ്സും പഠനരീതിയും." },
    outline: ["Your goal first", "Programme options", "A weekly routine", "Support that helps"],
    body: [
      { h: "Your goal first", p: "A promotion, a government exam, a job abroad or simply finishing what you started: the goal decides the subject and the university." },
      { h: "Programme options", p: "We support bachelor's and master's programmes at IGNOU, JAIN Online, Subharti University, Sreenarayanaguru Open University and the University of Calicut CDOE, including BA, BCom, BBA, BCA, MBA and MCA. Each has its own eligibility; most bachelor's degrees need a Plus Two pass." },
      { h: "A weekly routine", p: "Classes run from 5 to 11 PM IST, Monday to Saturday, and are recorded. Many working learners attend two or three evenings a week and watch the rest on their day off." },
      { h: "Support that helps", p: "Your mentor helps with subjects and exam preparation; your coordinator keeps track of registration, assignments and exam forms so you don't miss a date." },
    ],
    sources: [...new Set([...f.ignouUg.sources, ...f.jainUg.sources, ...f.sgouUg.sources])],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "study-routine-for-working-adults",
    title: { en: "A study routine for working adults and homemakers", ml: "ജോലിക്കാർക്കും വീട്ടമ്മമാർക്കും ഒരു പഠനരീതി" },
    keyword: "study tips for adult learners",
    pillar: "study-skills",
    summary: { en: "Small daily habits that add up to a pass.", ml: "ചെറിയ ദിവസേനയുള്ള ശീലങ്ങൾ." },
    outline: ["Twenty minutes a day", "Using recordings well", "Revision before exams", "Mock tests"],
    body: [
      { h: "Twenty minutes a day", p: "Short, regular study beats long sessions you can't keep up. Pick a fixed time, after the children sleep or before work, and study one topic." },
      { h: "Using recordings well", p: "If you miss a live class, watch the recording within two days while the topic is fresh. Pause and write short notes in your own words." },
      { h: "Revision before exams", p: "Start revising a month before the exam. Go back to your notes and the questions your teacher marked as important." },
      { h: "Mock tests", p: "Write at least one full paper under exam time for each subject, then go through the mistakes with your mentor." },
    ],
    sources: [],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "mock-tests-exam-preparation",
    title: { en: "Exam preparation and mock tests: how to use them", ml: "പരീക്ഷാ തയ്യാറെടുപ്പും മോക്ക് ടെസ്റ്റുകളും" },
    keyword: "NIOS exam preparation",
    pillar: "study-skills",
    summary: { en: "Practise under exam conditions and learn from each attempt.", ml: "പരീക്ഷാ സാഹചര്യത്തിൽ പരിശീലിക്കാം." },
    outline: ["Why mock tests", "Timing yourself", "Reviewing mistakes", "The week before"],
    body: [
      { h: "Why mock tests", p: "A mock test shows what you know under exam pressure, not just what you recognise when reading." },
      { h: "Timing yourself", p: "Sit the full paper in the real time limit, with no notes and no phone. Note where you ran out of time." },
      { h: "Reviewing mistakes", p: "Sort each mistake: didn't know it, misread the question, or ran out of time. Each needs a different fix, and your mentor can help with the first." },
      { h: "The week before", p: "Stop learning new topics. Revise, sleep well, check your hall ticket and centre, and keep your documents ready." },
    ],
    sources: [],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
  {
    slug: "certificate-attestation-gulf",
    title: { en: "Certificate attestation for Gulf jobs: questions to ask first", ml: "ഗൾഫ് ജോലിക്കുള്ള സർട്ടിഫിക്കറ്റ് അറ്റസ്റ്റേഷൻ: ആദ്യം ചോദിക്കേണ്ടവ" },
    keyword: "certificate attestation Gulf NIOS",
    pillar: "gulf",
    summary: { en: "Ask your employer and the embassy what they accept before you choose a course.", ml: "കോഴ്സ് തിരഞ്ഞെടുക്കും മുമ്പ് തൊഴിലുടമയോടും എംബസിയോടും ചോദിക്കുക." },
    outline: ["Why ask first", "Who to ask", "What we can help with", "What we can't promise"],
    body: [
      { h: "Why ask first", p: "Attestation rules differ by country, by employer and by the type of certificate. Asking before you choose a course saves time and money." },
      { h: "Who to ask", p: "Your employer or sponsor, the embassy or consulate of the country, and the board or university that issues the certificate." },
      { h: "What we can help with", p: "We explain which board or university awards your certificate, point you to its official pages, and help you gather the documents it issues." },
      { h: "What we can't promise", p: "Attestation and acceptance are decided by government authorities and employers, not by the academy. We never promise an outcome we don't control." },
    ],
    sources: [],
    status: "draft",
    reviewer: null,
    lastChecked: rules.lastChecked,
  },
];

export const publishedArticles = () => ARTICLES.filter((a) => a.status === "published" && a.reviewer && a.lastChecked);
