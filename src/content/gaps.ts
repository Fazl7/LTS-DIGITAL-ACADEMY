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
  { id: "G01", title: "Closed 2026-12-06: no fee amounts on the site; counsellor call/WhatsApp per programme; UPI or bank transfer only", where: "src/app/(site)/[lang]/fees" },
  { id: "G02", title: "Closed 2026-12-06: classes 5-11 PM IST Mon-Sat for every programme, office Mon-Sat 9-5, demos any time", where: "content/hours.json, content/batches.json" },
  { id: "G03", title: "Per-batch pass figures (exam session, appeared, passed). Milestones and the overall ~70% pass rate were supplied 2026-12-06", blocks: "batch table on /results-reviews", where: "content/results.json" },
  { id: "G04", title: "Photos of live classes and the study centre for the virtual campus page", blocks: "/virtual-campus gallery", where: "content/media/<kind>/" },
  { id: "G05", title: "Closed 2026-12-06: approval wording sourced from official sites for every body; logos from official sites", where: "src/content/bodies.ts" },
  { id: "G06", title: "Closed 2026-12-06: founding story supplied by the academy", where: "src/content/academy.ts" },
  { id: "G07", title: "Closed 2026-12-06: Udma address, map pin and office hours", where: "src/content/contact.ts" },
  { id: "G08", title: "Learnyst sign-in link for the student portal (email and password login)", blocks: "/student-portal button", where: "LMS_URL setting" },
  { id: "G09", title: "Brand logo files (vector) if the academy wants its own logo in the header instead of the wordmark", where: "public/; palette in src/design/palettes.ts" },
  { id: "G11", title: "Lawyer review of the privacy, terms and refund pages (drafted 2026-12-06 from the academy's decisions)", blocks: "launch", where: "src/app/(site)/[lang]/privacy-policy, terms, refund-policy pages" },
  { id: "G12", title: "Analytics: whether to use any, and which (no analytics run until decided). Assistant is scripted, no AI, chats not stored", where: "decision; src/lib/analytics.ts" },
  { id: "G13", title: "Closed: English and Malayalam only", where: "decision" },
  { id: "G14", title: "Closed 2026-12-06: the academy site launches on livetosmile.in so old links redirect", where: "redirects/" },
  { id: "G15", title: "Closed 2026-12-06: the 12 unclear legacy URLs are decided (4 redirect, 8 return 410)", where: "redirects/redirect-map.json" },
  { id: "G16", title: "Ahammed Shareen to review and date the eligibility rules and the 15 guides before they are marked reviewed and published", blocks: "eligibility notes marked draft, blog", where: "src/content/checker/rules.v1.json, src/content/articles.ts" },
  { id: "G17", title: "Closed 2026-12-06: universities and courses taken from the ONLINE DEGREE brochure", where: "src/content/programmes.ts" },
  { id: "G18", title: "Closed 2026-12-06: Malayalam published as is", where: "src/content/copy/" },
  { id: "G19", title: "Closed 2026-12-06: header button says \"Free Demo & Guidance\"", where: "src/content/copy/site.ts" },
];
