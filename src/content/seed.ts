/**
 * Seed content (spec §1 + the live site, fetched 2026-12-05).
 *
 * Status policy:
 *  - "verified" only for facts the client marked Verified in spec §1.
 *  - Everything copied from the live site is "draft" until a human confirms it
 *    is still accurate and consented. Draft records never publish.
 */
import liveStories from "./data/stories.live-site.json";
import {
  BoardOrUniversity,
  Fact,
  Mentor,
  Program,
  Story,
  type Provenance,
} from "./schema";

const SPEC = "Website Master Agent Spec v1 §1 (education-only per v2)";
const LIVE_DA = "live site https://livetosmile.in/digital-academy/";
const FETCHED = "2026-12-05";

const verifiedBySpec: Provenance = {
  status: "verified",
  source: SPEC,
  lastChecked: FETCHED,
};

const liveDraft = (note: string): Provenance => ({
  status: "draft",
  source: LIVE_DA,
  lastChecked: FETCHED,
  note,
});

import { WHATSAPP_DISPLAY } from "./contact";
export { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from "./contact";

export const facts: Fact[] = [
  {
    key: "what",
    label: "What",
    value:
      "Mentoring-led digital academy for NIOS, IGNOU and UGC-DEB online degrees",
    provenance: verifiedBySpec,
  },
  {
    key: "base",
    label: "Base",
    value: "Udma, Kasaragod, Kerala; operating since 2020",
    provenance: verifiedBySpec,
  },
  {
    key: "learners",
    label: "Learners served",
    value: "School discontinuers, working adults, homemakers, GCC Malayalis",
    provenance: verifiedBySpec,
  },
  {
    key: "method",
    label: "Method",
    value:
      "Live classes, recorded LMS replays, 1:1 coordinator follow-up, study-habit coaching, exam preparation and mock tests",
    provenance: verifiedBySpec,
  },
  {
    key: "contact",
    label: "Contact",
    value: `${WHATSAPP_DISPLAY} (WhatsApp help desk for admissions and partners)`,
    provenance: verifiedBySpec,
  },
].map((f) => Fact.parse(f));

export const providers: BoardOrUniversity[] = [
  { slug: "nios", name: "NIOS", kind: "board" },
  { slug: "ignou", name: "IGNOU", kind: "university" },
  { slug: "jain-online", name: "Jain University (online)", kind: "university" },
  { slug: "subharti", name: "Swami Vivekanand Subharti University (SVSU)", kind: "university" },
  { slug: "teamlease", name: "TeamLease", kind: "pathway" },
].map((p) =>
  BoardOrUniversity.parse({
    ...p,
    approvalWording: null,
    logoPermission: false,
    provenance: {
      status: "draft",
      source: SPEC,
      lastChecked: FETCHED,
      note: "Track is verified; partner/approval status must be confirmed on /approvals-validity by a human. No logo permission recorded.",
    },
  }),
);

/**
 * Programs as listed on the live Digital Academy page. Durations and
 * eligibility are copied verbatim but kept draft: e.g. "6 months" for NIOS
 * courses needs checking against the current NIOS scheme before publishing.
 */
export const programs: Program[] = [
  {
    slug: "nios-10th-secondary",
    name: "NIOS Secondary (10th)",
    provider: "nios",
    level: "secondary",
    durationText: "6 months",
    eligibilityText: "8th Certificate / Self attested Declaration",
  },
  {
    slug: "nios-plus-two-commerce",
    name: "NIOS Senior Secondary (+2) Commerce",
    provider: "nios",
    level: "senior-secondary",
    streams: ["Commerce"],
    durationText: "6 months",
    eligibilityText: "10/ SSLC",
  },
  {
    slug: "nios-plus-two-humanities",
    name: "NIOS Senior Secondary (+2) Humanities",
    provider: "nios",
    level: "senior-secondary",
    streams: ["Humanities"],
    durationText: "6 months",
    eligibilityText: "10/ SSLC",
  },
  {
    slug: "ba-psychology",
    name: "BA Psychology",
    provider: "unconfirmed",
    level: "undergraduate",
    durationText: "3 Years",
    eligibilityText: "Plus Two",
  },
  {
    slug: "ba-sociology",
    name: "BA Sociology",
    provider: "unconfirmed",
    level: "undergraduate",
    durationText: "3 Years",
    eligibilityText: "Plus Two",
  },
  {
    slug: "ba-english",
    name: "BA English",
    provider: "unconfirmed",
    level: "undergraduate",
    durationText: "3 Years",
    eligibilityText: "Plus Two",
  },
  {
    slug: "bcom",
    name: "B Com",
    provider: "unconfirmed",
    level: "undergraduate",
    durationText: "3 Years",
    eligibilityText: "Plus Two",
  },
  {
    slug: "mba",
    name: "MBA",
    provider: "unconfirmed",
    level: "postgraduate",
    durationText: "2 year",
    eligibilityText: "Any Degree Course",
  },
].map((p) =>
  Program.parse({
    streams: [],
    feeText: null,
    ...p,
    provenance: liveDraft(
      "Copied from live site. Confirm university, duration and eligibility against the official prospectus; spec §1 also lists NIOS +2 Science, IGNOU MA/MBA/MAPC, Jain, Subharti and TeamLease, which the live page does not show.",
    ),
  }),
);

/**
 * People named on the live site. Spec §1 names the Academic Director and a
 * Director. The live site also lists Ahammed Shareen as "Director"; each
 * leader's title must be confirmed (G06) before it is published.
 */
export const mentors: Mentor[] = [
  {
    slug: "irfad-mayippadi",
    name: "Irfad Mayippadi",
    role: "Academic Director",
    provenance: { ...verifiedBySpec },
  },
  {
    slug: "abdul-rahman-erol",
    name: "Abdul Rahman Erol",
    role: "Director",
    provenance: { ...verifiedBySpec },
  },
  {
    slug: "ahammed-shareen",
    name: "Ahammed Shareen",
    role: "Director",
    provenance: liveDraft(
      "Listed on live site; not named in spec. Confirm title (G06).",
    ),
  },
].map((m) =>
  Mentor.parse({ bio: null, photo: null, consentOnFile: false, ...m }),
);

const learnerTypesFor = (programLabel: string): Story["learnerTypes"] =>
  /10th|\+2/i.test(programLabel) ? ["school-restart"] : ["working-adult"];

export const stories: Story[] = liveStories.map((s) =>
  Story.parse({
    slug: s.name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, ""),
    name: s.name,
    programLabel: s.programLabel,
    learnerTypes: learnerTypesFor(s.programLabel),
    quote: s.quote,
    lang: /[ഀ-ൿ]/.test(s.quote) ? "ml" : "en",
    consentOnFile: false,
    provenance: liveDraft(
      "Published on the live site since 2022. Needs written consent on file for reuse on the new site (spec §13) and confirmation the learner type tags are right.",
    ),
  }),
);
