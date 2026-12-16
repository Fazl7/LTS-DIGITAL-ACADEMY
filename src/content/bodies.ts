/**
 * The boards and universities whose programmes we guide learners through,
 * and our exact relationship with each (confirmed by the academy, 2026-12-06):
 *  - BOSSE and Jamia Urdu, Aligarh: Live to Smile is an authorised study centre.
 *  - NIOS, IGNOU, Jain Online, SVSU, SNGOU and the University of Calicut:
 *    Live to Smile is an independent support provider. Admission, exams and
 *    the certificate are the board's or university's own.
 *  - Andhra University: independent support provider (confirmed by the
 *    academy, 2026-12-16; status line checked on its website the same day).
 * TeamLease is no longer listed (removed by the academy, 2026-12-06).
 *
 * Status lines are facts as each body's own website states them, with the
 * link and the date they were checked. Logos are from each body's official
 * website and are shown only to identify the body.
 */
import type { L10n } from "@/i18n/config";

export const BODY_IDS = ["nios", "bosse", "jamia-urdu", "ignou", "jain", "svsu", "sngou", "calicut", "andhra"] as const;
export type BodyId = (typeof BODY_IDS)[number];
export type Relationship = "study-centre" | "support";

export interface Body {
  id: BodyId;
  name: L10n;
  /** Short name for marquees and lists. */
  short: string;
  kind: "board" | "university";
  relationship: Relationship;
  /** Official homepage. */
  official: string;
  /** Other official pages (admissions, eligibility). */
  pages: string[];
  /** Logo file in /public, or null to show the name only. */
  logo: string | null;
  /** Status as the body's own website states it. */
  status: L10n;
  statusSources: string[];
  checkedOn: string;
}

const CHECKED = "2026-12-06";

export const bodies: Record<BodyId, Body> = {
  nios: {
    id: "nios",
    name: { en: "National Institute of Open Schooling (NIOS)", ml: "നാഷണൽ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് ഓപ്പൺ സ്കൂളിങ് (NIOS)" },
    short: "NIOS",
    kind: "board",
    relationship: "support",
    official: "https://nios.ac.in/",
    pages: ["https://sdmis.nios.ac.in/", "https://dq4kzxd7fbbni.cloudfront.net/static/dist/images/pdf/academic_prospectus/Academic_Prospectus_2026-27.pdf"],
    logo: "/images/bodies/nios.png",
    status: {
      en: "NIOS was established in November 1989 by the Ministry of Education, Government of India, as an autonomous organisation, and works under its Department of School Education and Literacy. It runs Secondary (10th) and Senior Secondary (12th) courses through open schooling.",
      ml: "1989 നവംബറിൽ കേന്ദ്ര വിദ്യാഭ്യാസ മന്ത്രാലയം സ്വയംഭരണ സ്ഥാപനമായി സ്ഥാപിച്ചതാണ് NIOS; മന്ത്രാലയത്തിന്റെ സ്കൂൾ വിദ്യാഭ്യാസ-സാക്ഷരതാ വകുപ്പിനു കീഴിൽ പ്രവർത്തിക്കുന്നു. ഓപ്പൺ സ്കൂളിങ് വഴി സെക്കൻഡറി (10), സീനിയർ സെക്കൻഡറി (12) കോഴ്സുകൾ നടത്തുന്നു.",
    },
    statusSources: ["https://nios.ac.in/"],
    checkedOn: CHECKED,
  },
  bosse: {
    id: "bosse",
    name: { en: "Board of Open Schooling and Skill Education (BOSSE), Sikkim", ml: "ബോർഡ് ഓഫ് ഓപ്പൺ സ്കൂളിങ് ആൻഡ് സ്കിൽ എജ്യുക്കേഷൻ (BOSSE), സിക്കിം" },
    short: "BOSSE",
    kind: "board",
    relationship: "study-centre",
    official: "https://www.bosse.ac.in/",
    pages: ["https://www.bosse.ac.in/admission/", "https://www.bosse.ac.in/recognition-and-approvals/"],
    logo: "/images/bodies/bosse.png",
    status: {
      en: "BOSSE was established under Act No. 14 of 2020 of the Sikkim Legislative Assembly. Its recognition page lists the Ministry of Education's list of school boards, inclusion by NIOS, COBSE membership, AIU equivalence and DigiLocker. It offers Secondary (10th) and Senior Secondary (12th) courses.",
      ml: "സിക്കിം നിയമസഭയുടെ 2020-ലെ നമ്പർ 14 നിയമപ്രകാരം സ്ഥാപിതമായതാണ് BOSSE. വിദ്യാഭ്യാസ മന്ത്രാലയത്തിന്റെ സ്കൂൾ ബോർഡ് പട്ടിക, NIOS-ന്റെ അംഗീകാരം, COBSE അംഗത്വം, AIU തുല്യത, DigiLocker എന്നിവ അതിന്റെ അംഗീകാര പേജിൽ നൽകിയിട്ടുണ്ട്. സെക്കൻഡറി (10), സീനിയർ സെക്കൻഡറി (12) കോഴ്സുകൾ നൽകുന്നു.",
    },
    statusSources: ["https://www.bosse.ac.in/recognition-and-approvals/", "https://www.bosse.ac.in/wp-content/uploads/2024/09/Act-No-14.pdf"],
    checkedOn: CHECKED,
  },
  "jamia-urdu": {
    id: "jamia-urdu",
    name: { en: "Jamia Urdu, Aligarh", ml: "ജാമിഅ ഉർദു, അലിഗഢ്" },
    short: "Jamia Urdu Aligarh",
    kind: "board",
    relationship: "study-centre",
    official: "https://www.jamiaurdualigarh.com/",
    pages: ["https://juaonline.in/", "https://juaonline.in/10th-adeeb-secondary", "https://juaonline.in/12th-adeeb-e-mahir-secondary"],
    logo: "/images/bodies/jamia-urdu.png",
    status: {
      en: "Jamia Urdu, Aligarh conducts the Adeeb (High School level) and Adeeb-e-Mahir (Intermediate level) courses. Its own website states that its courses are recognised by the Government of India under Ministry of Home Affairs Office Memorandum No. 14021/2/78-Estt.(D) of 28 June 1978. Ask a counsellor how this applies to your goal.",
      ml: "ജാമിഅ ഉർദു, അലിഗഢ് അദീബ് (ഹൈസ്കൂൾ തലം), അദീബ്-എ-മാഹിർ (ഇന്റർമീഡിയറ്റ് തലം) കോഴ്സുകൾ നടത്തുന്നു. 1978 ജൂൺ 28-ലെ ആഭ്യന്തര മന്ത്രാലയ ഓഫീസ് മെമ്മോറാണ്ടം നമ്പർ 14021/2/78-Estt.(D) പ്രകാരം കോഴ്സുകൾക്ക് കേന്ദ്ര സർക്കാർ അംഗീകാരമുണ്ടെന്ന് അതിന്റെ വെബ്സൈറ്റ് പറയുന്നു. നിങ്ങളുടെ ലക്ഷ്യത്തിന് ഇത് എങ്ങനെ ബാധകമാകുമെന്ന് കൗൺസിലറോട് ചോദിക്കാം.",
    },
    statusSources: ["https://juaonline.in/"],
    checkedOn: CHECKED,
  },
  ignou: {
    id: "ignou",
    name: { en: "Indira Gandhi National Open University (IGNOU)", ml: "ഇന്ദിരാഗാന്ധി നാഷണൽ ഓപ്പൺ യൂണിവേഴ്സിറ്റി (IGNOU)" },
    short: "IGNOU",
    kind: "university",
    relationship: "support",
    official: "https://www.ignou.ac.in/",
    pages: ["https://www.ignou.ac.in/viewFile/services/common_prospectus/Common-Prospectus-July-2026-V-L-1-3.pdf"],
    logo: "/images/bodies/ignou.png",
    status: {
      en: "IGNOU is a central open university, accredited NAAC A++. Its prospectus states that IGNOU is exempted from the UGC (ODL and Online Programme) Regulations (letter of 9 August 2019), that its programmes are at par with those approved by the UGC-Distance Education Bureau, and that its awards are recognised by all member institutions of the AIU.",
      ml: "NAAC A++ അക്രഡിറ്റേഷനുള്ള കേന്ദ്ര ഓപ്പൺ സർവകലാശാലയാണ് IGNOU. UGC (ODL, ഓൺലൈൻ) ചട്ടങ്ങളിൽ നിന്ന് IGNOU-വിന് ഒഴിവുണ്ടെന്നും (2019 ഓഗസ്റ്റ് 9-ലെ കത്ത്), കോഴ്സുകൾ UGC-DEB അംഗീകരിച്ചവയ്ക്ക് തുല്യമാണെന്നും, AIU അംഗ സ്ഥാപനങ്ങളെല്ലാം അതിന്റെ ബിരുദങ്ങൾ അംഗീകരിക്കുന്നുവെന്നും പ്രോസ്പെക്ടസ് പറയുന്നു.",
    },
    statusSources: ["https://www.ignou.ac.in/viewFile/services/common_prospectus/Common-Prospectus-July-2026-V-L-1-3.pdf"],
    checkedOn: CHECKED,
  },
  jain: {
    id: "jain",
    name: { en: "JAIN (Deemed-to-be University), Online", ml: "ജെയിൻ (ഡീംഡ്-ടു-ബി യൂണിവേഴ്സിറ്റി), ഓൺലൈൻ" },
    short: "Jain Online",
    kind: "university",
    relationship: "support",
    official: "https://onlinejain.com/",
    pages: ["https://onlinejain.com/all-programs", "https://applyasc.onlinejain.com/", "https://www.jainuniversity.ac.in/"],
    logo: "/images/bodies/jain.png",
    status: {
      en: "JAIN (Deemed-to-be University), Bengaluru is accredited by NAAC with an A++ grade. Its online programmes are listed as UGC-entitled, and its BBA, MBA, BCA and MCA programmes as approved by AICTE.",
      ml: "ബെംഗളൂരുവിലെ ജെയിൻ (ഡീംഡ്-ടു-ബി യൂണിവേഴ്സിറ്റി)ക്ക് NAAC A++ ഗ്രേഡുണ്ട്. ഓൺലൈൻ കോഴ്സുകൾ UGC-entitled ആയും BBA, MBA, BCA, MCA എന്നിവ AICTE അംഗീകൃതമായും അവർ നൽകുന്നു.",
    },
    statusSources: ["https://onlinejain.com/"],
    checkedOn: CHECKED,
  },
  svsu: {
    id: "svsu",
    name: { en: "Swami Vivekanand Subharti University (SVSU), Meerut", ml: "സ്വാമി വിവേകാനന്ദ് സുഭാർതി യൂണിവേഴ്സിറ്റി (SVSU), മീററ്റ്" },
    short: "Subharti University (SVSU)",
    kind: "university",
    relationship: "support",
    official: "https://subharti.org/",
    pages: ["https://subhartidde.com/", "https://subhartionline.in/"],
    logo: "/images/bodies/svsu.png",
    status: {
      en: "Swami Vivekanand Subharti University, Meerut states that it is approved by the University Grants Commission (UGC) and accredited NAAC A. It offers programmes through its Centre for Distance and Online Education, listed as UGC-DEB approved.",
      ml: "മീററ്റിലെ സ്വാമി വിവേകാനന്ദ് സുഭാർതി യൂണിവേഴ്സിറ്റി UGC അംഗീകൃതവും NAAC A അക്രഡിറ്റേഷനുള്ളതുമാണെന്ന് പറയുന്നു. UGC-DEB അംഗീകൃതമായി നൽകിയിട്ടുള്ള കോഴ്സുകൾ അതിന്റെ ഡിസ്റ്റൻസ് & ഓൺലൈൻ എജ്യുക്കേഷൻ കേന്ദ്രം വഴി നടത്തുന്നു.",
    },
    statusSources: ["https://subharti.org/", "https://subhartionline.in/"],
    checkedOn: CHECKED,
  },
  sngou: {
    id: "sngou",
    name: { en: "Sreenarayanaguru Open University (SNGOU), Kerala", ml: "ശ്രീനാരായണഗുരു ഓപ്പൺ യൂണിവേഴ്സിറ്റി (SGOU), കേരളം" },
    short: "SNGOU",
    kind: "university",
    relationship: "support",
    official: "https://sgou.ac.in/",
    pages: ["https://sgou.ac.in/admission", "https://sgou.ac.in/programmes"],
    logo: "/images/bodies/sngou.png",
    status: {
      en: "Sreenarayanaguru Open University was established by the Government of Kerala as a State Open University (Ordinance 45 of 2020, then Act 1 of 2021). The UGC included it in its list of universities under Section 2(f) of the UGC Act (letter of 7 May 2021), and its prospectus states that all its academic programmes are approved by the UGC-DEB.",
      ml: "കേരള സർക്കാർ സംസ്ഥാന ഓപ്പൺ സർവകലാശാലയായി സ്ഥാപിച്ചതാണ് ശ്രീനാരായണഗുരു ഓപ്പൺ യൂണിവേഴ്സിറ്റി (2020-ലെ ഓർഡിനൻസ് നമ്പർ 45, തുടർന്ന് 2021-ലെ നിയമം നമ്പർ 1). UGC നിയമത്തിന്റെ 2(f) വകുപ്പ് പ്രകാരമുള്ള സർവകലാശാലകളുടെ പട്ടികയിൽ UGC ഉൾപ്പെടുത്തി (2021 മേയ് 7-ലെ കത്ത്). എല്ലാ കോഴ്സുകളും UGC-DEB അംഗീകൃതമാണെന്ന് പ്രോസ്പെക്ടസ് പറയുന്നു.",
    },
    statusSources: ["https://d198y4z1gpgoxg.cloudfront.net/uploads/newmedia/V9Qo8Jem16UD0M9hrsFY8OvkNgxJO7pKThOp5Tun.pdf"],
    checkedOn: CHECKED,
  },
  calicut: {
    id: "calicut",
    name: { en: "University of Calicut", ml: "കാലിക്കറ്റ് സർവകലാശാല" },
    short: "University of Calicut",
    kind: "university",
    relationship: "support",
    official: "https://cdoe.uoc.ac.in/",
    pages: ["https://cdoe.uoc.ac.in/programmes/", "https://cdoe.uoc.ac.in/wp-content/uploads/2026/07/UG-Prospectus-2026-August-FINAL.pdf", "https://uoc.ac.in/"],
    logo: "/images/bodies/calicut.png",
    status: {
      en: "The University of Calicut is a state university of Kerala, accredited NAAC A+ (CGPA 3.45, valid to 20 September 2027). Its Centre for Distance and Online Education (CDOE) offers UGC-entitled online programmes that it describes as equivalent to regular university degrees.",
      ml: "കേരളത്തിലെ സംസ്ഥാന സർവകലാശാലയാണ് കാലിക്കറ്റ് സർവകലാശാല; NAAC A+ (CGPA 3.45, 2027 സെപ്റ്റംബർ 20 വരെ). അതിന്റെ സെന്റർ ഫോർ ഡിസ്റ്റൻസ് ആൻഡ് ഓൺലൈൻ എജ്യുക്കേഷൻ (CDOE) റെഗുലർ ബിരുദത്തിന് തുല്യമെന്ന് അവർ പറയുന്ന UGC-entitled ഓൺലൈൻ കോഴ്സുകൾ നൽകുന്നു.",
    },
    statusSources: ["https://cdoe.uoc.ac.in/"],
    checkedOn: CHECKED,
  },
  andhra: {
    id: "andhra",
    name: { en: "Andhra University, Visakhapatnam", ml: "ആന്ധ്ര യൂണിവേഴ്സിറ്റി, വിശാഖപട്ടണം" },
    short: "Andhra University",
    kind: "university",
    relationship: "support",
    official: "https://www.andhrauniversity.edu.in/",
    pages: ["https://www.andhrauniversity.edu.in/colleges/col-ausde.php", "https://andhrauniversity.edu.in/file-desk/cdoe/circulars/Elgibility.pdf"],
    logo: null,
    status: {
      en: "Andhra University was established in 1926 by the Madras University Act and is accredited NAAC A++ (score 3.74, awarded in 2023, valid to 2030). Its Centre for Distance and Online Education lists its distance programmes as entitled by the Distance Education Bureau, UGC.",
      // Malayalam translation pending review (docs/COURSE-PAGES.md); English shown until then.
      ml: "Andhra University was established in 1926 by the Madras University Act and is accredited NAAC A++ (score 3.74, awarded in 2023, valid to 2030). Its Centre for Distance and Online Education lists its distance programmes as entitled by the Distance Education Bureau, UGC.",
    },
    statusSources: ["https://www.andhrauniversity.edu.in/", "https://andhrauniversity.edu.in/file-desk/cdoe/circulars/Elgibility.pdf"],
    checkedOn: "2026-12-16",
  },
};

/** How we describe our relationship, everywhere it appears. */
export const RELATIONSHIP: Record<Relationship, { label: L10n; body: (name: string, lang: "en" | "ml") => string }> = {
  "study-centre": {
    label: { en: "Authorised study centre", ml: "അംഗീകൃത പഠന കേന്ദ്രം" },
    body: (name, lang) =>
      lang === "ml"
        ? `ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി ${name}-ന്റെ അംഗീകൃത പഠന കേന്ദ്രമാണ്. പരീക്ഷകളും സർട്ടിഫിക്കറ്റും ${name} ആണ് നടത്തുന്നതും നൽകുന്നതും.`
        : `Live to Smile Digital Academy is an authorised study centre of ${name}. The exams and the certificate are conducted and issued by ${name}.`,
  },
  support: {
    label: { en: "Independent learner support", ml: "സ്വതന്ത്ര പഠന സഹായം" },
    body: (name, lang) =>
      lang === "ml"
        ? `ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി ഒരു സ്വതന്ത്ര പഠന സഹായ സ്ഥാപനമാണ്: അഡ്മിഷൻ, ക്ലാസുകൾ, അസൈൻമെന്റുകൾ, പരീക്ഷാ തയ്യാറെടുപ്പ് എന്നിവയിൽ ഞങ്ങൾ സഹായിക്കുന്നു. അഡ്മിഷനും പരീക്ഷയും സർട്ടിഫിക്കറ്റും ${name}-ന്റേതാണ്. ഞങ്ങൾ ${name}-ന്റെ ഭാഗമോ പഠന കേന്ദ്രമോ അല്ല.`
        : `Live to Smile Digital Academy is an independent support provider: we help you with admission, classes, assignments and exam preparation. Admission, exams and the certificate are ${name}'s own. We are not part of ${name} and not its study centre.`,
  },
};

/** Intrinsic sizes of the logo files in public/images/bodies (width, height). */
export const LOGO_SIZE: Record<BodyId, [number, number]> = {
  nios: [455, 96],
  bosse: [431, 96],
  "jamia-urdu": [373, 78],
  ignou: [250, 77],
  jain: [250, 62],
  svsu: [515, 96],
  sngou: [95, 96],
  calicut: [282, 54],
  andhra: [96, 96], // no logo file yet: the name is shown
};
