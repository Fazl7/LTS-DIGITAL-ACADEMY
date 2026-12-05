/**
 * Spec §13 "Gaps to fill before launch", plus gaps found while building.
 * The site never invents these. Each shows as a labelled gap slot to the
 * team only (dev, preview builds, ?gaps=1), never to visitors.
 */
export interface Gap {
  id: string;
  title: string;
  /** Build phase that cannot finish without it. */
  blocks?: string;
  /** The file, folder or setting that closes it (shown in gap slots and docs/GAPS.md). */
  where?: string;
}

export const GAPS: Gap[] = [
  { id: "G01", title: "Fees, EMI options and payment gateway", blocks: "/fees, calculator, payments", where: "content/fees/<programme>.json; payment gateway is a decision" },
  { id: "G02", title: "Batch timings and help-desk hours, including Gulf slots", blocks: "hours badge, demo booking", where: "content/hours.json, content/batches.json" },
  { id: "G03", title: "Student count, start year, pass figures, and permission to publish them", blocks: "proof strip, 'leading' headline", where: "content/student-count.json, content/results.json, content/reviews.json" },
  { id: "G04", title: "Convocation photos and testimonials with written consent (the 7 live-site stories are in content/stories/, held until consent is recorded; Anas Shihabudheen is in the sitemap but not shown)", blocks: "stories, gallery", where: "content/media/convocations/<year>/, content/stories/<first-name>.json" },
  { id: "G05", title: "Approval and validity wording for NIOS, IGNOU, Jain, SVSU and TeamLease, plus permission to use logos", blocks: "phase 8, logo strip", where: "src/content/programmes.ts (approval wording, human-verified); logos only with written permission" },
  { id: "G06", title: "Mentor and leadership photos, bios, consent; confirm each leader's title", blocks: "/our-team, /about", where: "content/team/<name>.json + content/media/team/" },
  { id: "G07", title: "Full address, map pin and hours for Udma", blocks: "/contact, LocalBusiness JSON-LD", where: "src/content/contact.ts" },
  { id: "G08", title: "Existing LMS or app details and login method ([LMS_PLATFORM])", blocks: "/student-portal", where: "LMS_URL setting" },
  { id: "G09", title: "Brand assets: logo, colours, typefaces ([BRAND_ASSETS]). A logo would add a fifth palette", blocks: "final palette", where: "send logo files; palette in src/design/palettes.ts" },
  { id: "G11", title: "Privacy, terms and refund text ([LEGAL_CONTENT], DPDP Act review)", blocks: "phase 8", where: "src/app/(site)/[lang]/privacy-policy, terms, refund-policy pages" },
  { id: "G12", title: "Assistant budget and data-retention rules", blocks: "phase 7", where: "ASSISTANT_DAILY_USD setting" },
  { id: "G13", title: "Languages beyond Malayalam and English", where: "decision" },
  { id: "G14", title: "Domain decision ([DOMAIN]: stay on livetosmile.in?). Old non-academic URLs return 410", blocks: "redirects live", where: "redirects/ (decision)" },
  { id: "G15", title: "12 legacy URLs need a human decision: theme demo posts or real articles? (redirects/redirect-map.json, action 'review')", blocks: "redirect map", where: "redirects/redirect-map.json; content/resources.json" },
  { id: "G16", title: "Checker rules v1.0.0-draft need a mentor's sign-off. Sources disagree on the TOC window and the NIOS age cut-off date", blocks: "phase 5", where: "src/content/checker/ rules (mentor sign-off)" },
  { id: "G17", title: "Course durations and which university runs each programme (live site lists BA Psychology, BA Sociology, BA English, BCom, MBA without a university)", where: "src/content/programmes.ts" },
  { id: "G18", title: "Native Malayalam review of all copy (current Malayalam is an agent draft)", where: "src/content/copy/ (native review)" },
  { id: "G19", title: "Header button label \"Free Demo & Guidance\" confirmed", where: "src/content/copy/site.ts" },
];
