/**
 * Every public page of the site (language-neutral paths). The single list
 * used by the sitemap, the redirect-target check and the e2e sweep.
 * 27 pages in spec v2 §3/§8, plus the share page (noindex) and articles.
 */
import { PROGRAMME_SLUGS } from "./programmes";
import { LEVEL_SLUGS } from "./levels";
import { BOARDS, COURSES, KERALA_PATH, boardPath, coursePath } from "./courses";

export const STATIC_ROUTES = [
  "/",
  "/about",
  "/our-team",
  "/how-we-teach",
  "/results-reviews",
  "/virtual-campus",
  "/contact",
  "/courses",
  ...PROGRAMME_SLUGS.map((s) => `/courses/${s}`),
  ...LEVEL_SLUGS.map((s) => `/courses/${s}`),
  ...COURSES.map(coursePath),
  ...BOARDS.map(boardPath),
  KERALA_PATH,
  "/fees",
  "/free-demo-class",
  "/resources",
  "/notifications",
  "/student-portal",
  "/gulf-nri-admissions",
  "/kerala-centers",
  "/partners",
  "/blog",
  "/approvals-validity",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
] as const;
