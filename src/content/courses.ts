/**
 * Course detail pages (/courses/degree/<slug>, /courses/pg/<slug>). All the
 * text lives in content/courses.json (from the academy's admission brochure);
 * src/components/x/CoursePage.tsx renders every page from it.
 *
 * Malayalam marked NEEDS_MALAYALAM_REVIEW falls back to the English, tagged
 * lang="en" where it is rendered (see `tr`). Durations are never stored here:
 * a university card shows the duration only when the same course is already
 * listed for that university in programmes.ts (its `siteCourse`).
 */
import raw from "../../content/courses.json";
import type { L10n, Lang } from "@/i18n/config";
import type { BodyId } from "./bodies";
import type { rules } from "@/lib/checker/engine";
import { levelCourses } from "./levels";
import { programmes, type ProgrammeSlug } from "./programmes";

export type CourseLevel = "degree" | "pg";

export interface CourseUniversity {
  id: string;
  /** Link to bodies.ts, or null when the university is not listed there yet. */
  body: BodyId | null;
  name: L10n;
  /** English name of the existing course card on the site, or null for a new offering. */
  siteCourse: string | null;
  /** For a new offering: duration from the university's own website, with its source and check date. */
  duration?: L10n;
  /** A short sourced note about how this university offers the course. */
  note?: L10n;
  source?: string;
  checkedOn?: string;
}

/** A fact taken from an official website: shown with its source link and the date it was checked. */
export interface Sourced<T> {
  value: T;
  sources: string[];
  checkedOn: string;
}

export interface CourseDetail {
  slug: string;
  level: CourseLevel;
  name: L10n;
  summary: L10n;
  about: L10n;
  chipsKind: "careers" | "useful" | "ideal";
  chips: L10n[];
  universities: CourseUniversity[];
  related: string[];
  faq: { q: L10n; a: L10n }[];
}

export type SchoolLevel = "10th" | "plus-two";

/** A board page for 10th or Plus Two. Its text comes from programmes.ts, rules.v1.json and the level page. */
export interface BoardDetail {
  slug: string;
  level: SchoolLevel;
  body: BodyId;
  programme: ProgrammeSlug;
  name: L10n;
  /** English names of the existing course cards this page covers. */
  siteCourses: string[];
  facts: (keyof typeof rules.facts)[];
  /** The same board's Plus Two page (10th only). */
  nextBoard: string | null;
  siblings: string[];
  /** Admission documents, from the board's official website. */
  documents?: Sourced<L10n[]>;
}

type Data = typeof raw;
export const COURSE_DATA = raw as Omit<Data, "courses" | "boards"> & { courses: CourseDetail[]; boards: BoardDetail[] };
export const ML_REVIEW = COURSE_DATA.marker;
export const COURSES = COURSE_DATA.courses;
export const BOARDS = COURSE_DATA.boards;

/** The Kerala Government Plus One + Plus Two programme page (content in keralaState). */
export const KERALA_SLUG = "kerala-state";
export const KERALA_PATH = `/courses/plus-two/${KERALA_SLUG}`;

export const findBoard = (level: string, slug: string) => BOARDS.find((b) => b.level === level && b.slug === slug);
export const boardPath = (b: Pick<BoardDetail, "level" | "slug">) => `/courses/${b.level}/${b.slug}`;
/** Courses on this board's page, straight from programmes.ts. */
export const boardCourses = (b: BoardDetail) => programmes[b.programme].courses.filter((c) => c.body === b.body && b.siteCourses.includes(c.name.en));
/** The board page for an existing 10th / Plus Two card, if there is one. */
export const boardForCard = (level: SchoolLevel, body: BodyId, courseNameEn: string) =>
  BOARDS.find((b) => b.level === level && b.body === body && b.siteCourses.includes(courseNameEn));

/** Text in the page language; `fallback` is true when the Malayalam still needs review. */
export function tr(v: L10n, lang: Lang): { text: string; fallback: boolean } {
  if (lang === "ml" && (!v.ml || v.ml === ML_REVIEW)) return { text: v.en, fallback: true };
  return { text: v[lang], fallback: false };
}
export const tx = (v: L10n, lang: Lang) => tr(v, lang).text;

export const coursesAt = (level: CourseLevel) => COURSES.filter((c) => c.level === level);
export const findCourse = (level: string, slug: string) => COURSES.find((c) => c.level === level && c.slug === slug);
export const courseBySlug = (slug: string) => COURSES.find((c) => c.slug === slug);
export const coursePath = (c: CourseDetail) => `/courses/${c.level}/${c.slug}`;

/** Duration the site already shows for this course at this university, if any. */
export function siteDuration(c: CourseDetail, u: CourseUniversity): L10n | null {
  if (u.duration) return u.duration;
  if (!u.siteCourse || !u.body) return null;
  const hit = levelCourses(c.level).find((x) => x.course.body === u.body && x.course.name.en === u.siteCourse);
  return hit?.course.duration ?? null;
}

/** The detail page for an existing level-page card (programmes.ts course), if there is one. */
export function courseForCard(level: CourseLevel, body: BodyId, courseNameEn: string): CourseDetail | undefined {
  return coursesAt(level).find((c) => c.universities.some((u) => u.body === body && u.siteCourse === courseNameEn));
}

/** Offerings from the brochure that have no card on the level page yet. */
export const newOfferings = (level: CourseLevel) =>
  coursesAt(level).flatMap((c) => c.universities.filter((u) => !u.siteCourse).map((u) => ({ course: c, university: u })));

/** WhatsApp greeting naming the course (and the university, when chosen). */
export function courseWaText(lang: Lang, c: CourseDetail, u?: CourseUniversity) {
  const tpl = u ? COURSE_DATA.whatsappText : COURSE_DATA.whatsappTextCourse;
  return tx(tpl, lang)
    .replace("{course}", tx(c.name, lang))
    .replace("{university}", u ? tx(u.name, lang) : "");
}

/** "IGNOU and Subharti University" in the page language. */
export function uniList(c: CourseDetail, lang: Lang) {
  const n = c.universities.map((u) => tx(u.name, lang));
  if (n.length < 2) return n.join("");
  return lang === "ml" ? n.join(", ") : `${n.slice(0, -1).join(", ")} and ${n.at(-1)}`;
}
