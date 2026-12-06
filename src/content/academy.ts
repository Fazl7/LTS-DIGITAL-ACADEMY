/**
 * The academy's own figures and founding story, as supplied by the academy
 * on 2026-12-06 ("Live to Smile Digital Academy: Our Story"). Source:
 * academy records. Update here when the academy sends new figures.
 */
import type { L10n } from "@/i18n/config";

export const ACADEMY_FACTS = {
  mentors: 20,
  staff: 27,
  teachers: 51,
  scholarships: 16,
  convocations: 17,
  /** Approximate, across batches. */
  passRatePercent: 70,
  asOf: "2026-12-06",
  source: { en: "Academy records, supplied 2026-12-06", ml: "അക്കാദമി രേഖകൾ, 2026-12-06" } as L10n,
};

export const STORY: { h: L10n; p: L10n[] }[] = [
  {
    h: { en: "How it began", ml: "എങ്ങനെ തുടങ്ങി" },
    p: [
      {
        en: "Live to Smile Digital Academy was established in 2020 as an academy for psychology studies, with Annamalai University among its first university programmes. As more and more learners came to us, it grew into a full online academy.",
        ml: "2020-ൽ സൈക്കോളജി പഠനത്തിനുള്ള ഒരു അക്കാദമിയായാണ് ലിവ് ടു സ്മൈൽ ഡിജിറ്റൽ അക്കാദമി തുടങ്ങിയത്; ആദ്യ യൂണിവേഴ്സിറ്റി പ്രോഗ്രാമുകളിൽ ഒന്ന് അണ്ണാമലൈ യൂണിവേഴ്സിറ്റിയുടേതായിരുന്നു. കൂടുതൽ പഠിതാക്കൾ എത്തിയതോടെ അത് ഒരു സമ്പൂർണ ഓൺലൈൻ അക്കാദമിയായി വളർന്നു.",
      },
      {
        en: "The belief behind it was simple: a missed classroom should not mean a missed future. Many people had been left behind by circumstance: people who left school early, working adults, homemakers, and learners who cannot easily travel. Each of them still wanted a certificate, a better job, or the pride of finishing what they started.",
        ml: "അതിനു പിന്നിലെ വിശ്വാസം ലളിതമായിരുന്നു: നഷ്ടപ്പെട്ട ക്ലാസ് മുറി നഷ്ടപ്പെട്ട ഭാവിയാകരുത്. സാഹചര്യങ്ങൾ കൊണ്ട് പിന്നിലായിപ്പോയ ഒരുപാട് പേരുണ്ട്: നേരത്തെ സ്കൂൾ വിടേണ്ടി വന്നവർ, ജോലി ചെയ്യുന്നവർ, വീട്ടമ്മമാർ, എളുപ്പം യാത്ര ചെയ്യാൻ കഴിയാത്തവർ. അവർക്കോരോരുത്തർക്കും ഇപ്പോഴും ഒരു സർട്ടിഫിക്കറ്റ്, മെച്ചപ്പെട്ട ജോലി, തുടങ്ങിവെച്ചത് പൂർത്തിയാക്കിയതിന്റെ അഭിമാനം വേണം.",
      },
    ],
  },
  {
    h: { en: "The LTS Experience", ml: "LTS അനുഭവം" },
    p: [
      {
        en: "A virtual campus and end-to-end hand-holding, from admission to completion, make the LTS Experience. Learners get online classes, patient mentoring, and a team beside them at every step.",
        ml: "ഒരു വെർച്വൽ ക്യാമ്പസും അഡ്മിഷൻ മുതൽ പഠനം പൂർത്തിയാകുന്നതു വരെ കൈപിടിച്ചുള്ള കൂട്ടും: അതാണ് LTS അനുഭവം. ഓൺലൈൻ ക്ലാസുകൾ, ക്ഷമയോടെയുള്ള മെന്ററിങ്, ഓരോ ചുവടിലും കൂടെയുള്ള ഒരു ടീം.",
      },
    ],
  },
];

/** Undated highlights from the academy's story (dated ones live in content/milestones.json). */
export const HIGHLIGHTS: { h: L10n; p: L10n }[] = [
  {
    h: { en: "Growing into a full online academy", ml: "സമ്പൂർണ ഓൺലൈൻ അക്കാദമിയിലേക്ക്" },
    p: {
      en: "To meet rising demand, the academy expanded to NIOS secondary and higher secondary, IGNOU degrees and postgraduate courses, and online university programmes with Annamalai University, Jain and Subharti.",
      ml: "ആവശ്യം കൂടിയതോടെ NIOS സെക്കൻഡറി, ഹയർ സെക്കൻഡറി, IGNOU ഡിഗ്രി, പിജി കോഴ്സുകൾ, അണ്ണാമലൈ, ജെയിൻ, സുഭാർതി യൂണിവേഴ്സിറ്റികളുടെ ഓൺലൈൻ പ്രോഗ്രാമുകൾ എന്നിവയിലേക്ക് അക്കാദമി വളർന്നു.",
    },
  },
  {
    h: { en: "A strong community", ml: "ശക്തമായ ഒരു കൂട്ടായ്മ" },
    p: {
      en: `A team of ${ACADEMY_FACTS.mentors} mentors, ${ACADEMY_FACTS.staff} staff and ${ACADEMY_FACTS.teachers} teachers works with learners, and ${ACADEMY_FACTS.scholarships} scholarships have gone to deserving students.`,
      ml: `${ACADEMY_FACTS.mentors} മെന്റർമാരും ${ACADEMY_FACTS.staff} സ്റ്റാഫും ${ACADEMY_FACTS.teachers} അധ്യാപകരും പഠിതാക്കൾക്കൊപ്പമുണ്ട്; അർഹരായ വിദ്യാർത്ഥികൾക്ക് ${ACADEMY_FACTS.scholarships} സ്കോളർഷിപ്പുകൾ നൽകി.`,
    },
  },
  {
    h: { en: "Thousands of learners", ml: "ആയിരക്കണക്കിന് പഠിതാക്കൾ" },
    p: {
      en: `Batch after batch has been guided through their studies, with a pass rate close to ${ACADEMY_FACTS.passRatePercent}%.`,
      ml: `ബാച്ചുകൾക്കു പിന്നാലെ ബാച്ചുകളെ പഠനത്തിലൂടെ നയിച്ചു; വിജയശതമാനം ഏകദേശം ${ACADEMY_FACTS.passRatePercent}%.`,
    },
  },
  {
    h: { en: `${ACADEMY_FACTS.convocations} convocations`, ml: `${ACADEMY_FACTS.convocations} കോൺവൊക്കേഷനുകൾ` },
    p: {
      en: "Graduates have been honoured at convocations held across districts of Kerala and in the UAE, celebrating every learner who completed their programme.",
      ml: "കേരളത്തിലെ വിവിധ ജില്ലകളിലും UAE-യിലുമായി നടന്ന കോൺവൊക്കേഷനുകളിൽ, പഠനം പൂർത്തിയാക്കിയ ഓരോരുത്തരെയും ആദരിച്ചു.",
    },
  },
  {
    h: { en: "Success stories", ml: "വിജയകഥകൾ" },
    p: {
      en: "Hundreds of learners have told us they found jobs, earned promotions, or went from homemaker to professional.",
      ml: "ജോലി ലഭിച്ചതായും പ്രൊമോഷൻ നേടിയതായും വീട്ടമ്മയിൽ നിന്ന് പ്രൊഫഷണലായി മാറിയതായും നൂറുകണക്കിന് പഠിതാക്കൾ ഞങ്ങളോട് പറഞ്ഞിട്ടുണ്ട്.",
    },
  },
];

export const HEADING: { h: L10n; p: L10n[]; motto: L10n } = {
  h: { en: "Where we are heading", ml: "ഞങ്ങൾ എങ്ങോട്ട്" },
  p: [
    {
      en: "Live to Smile began as a small academy with one promise. Today thousands of learners have been guided through their studies and celebrated on stage, and the academy is ready to carry that promise to more states and countries.",
      ml: "ഒരു വാഗ്ദാനവുമായി തുടങ്ങിയ ഒരു ചെറിയ അക്കാദമിയാണ് ലിവ് ടു സ്മൈൽ. ഇന്ന് ആയിരക്കണക്കിന് പഠിതാക്കളെ പഠനത്തിലൂടെ നയിച്ച്, വേദിയിൽ ആദരിച്ചു; ആ വാഗ്ദാനം കൂടുതൽ സംസ്ഥാനങ്ങളിലേക്കും രാജ്യങ്ങളിലേക്കും എത്തിക്കാൻ അക്കാദമി ഒരുങ്ങുന്നു.",
    },
  ],
  motto: { en: "Live to Smile: because every learner deserves a second chance to finish.", ml: "ലിവ് ടു സ്മൈൽ: കാരണം, തുടങ്ങിയത് പൂർത്തിയാക്കാൻ ഓരോ പഠിതാവും ഒരു രണ്ടാം അവസരം അർഹിക്കുന്നു." },
};
