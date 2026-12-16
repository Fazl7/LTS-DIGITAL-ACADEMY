/**
 * Detail pages under a level, all from content/courses.json:
 *  - /courses/degree/<course>, /courses/pg/<course>: one page per course (CoursePage).
 *  - /courses/10th/<board>, /courses/plus-two/<board>: one page per board (BoardPage).
 * Programme pages (/courses/<programme>) have no children.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { BOARDS, COURSES, COURSE_DATA, KERALA_PATH, KERALA_SLUG, boardPath, coursePath, findBoard, findCourse, tx, uniList } from "@/content/courses";
import { programmes } from "@/content/programmes";
import { CoursePage } from "@/components/x/CoursePage";
import { BoardPage } from "@/components/x/BoardPage";
import { KeralaPage } from "@/components/x/KeralaPage";

export const revalidate = 3600;
export const dynamicParams = false;
/**
 * Every { lang, slug, course } is listed here, "bottom up". The parent
 * /courses/[slug] renders dynamically, so it does not hand its params down;
 * filtering on a parent param built zero pages, and with dynamicParams off
 * every course page was a 404 in production.
 */
export const generateStaticParams = () =>
  LANGS.flatMap((lang) => [
    ...COURSES.map((c) => ({ lang, slug: c.level, course: c.slug })),
    ...BOARDS.map((b) => ({ lang, slug: b.level, course: b.slug })),
    { lang, slug: "plus-two", course: KERALA_SLUG },
  ]);

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[slug]/[course]">): Promise<Metadata> {
  const lang = await langOf(params);
  const { slug, course } = await params;
  if (slug === "plus-two" && course === KERALA_SLUG) {
    const k = COURSE_DATA.keralaState;
    return pageMeta(lang, KERALA_PATH, tx(COURSE_DATA.labels.boardMetaTitle, lang).replace("{course}", tx(k.name, lang)), tx(k.lead, lang));
  }
  const b = findBoard(slug, course);
  if (b) return pageMeta(lang, boardPath(b), tx(COURSE_DATA.labels.boardMetaTitle, lang).replace("{course}", tx(b.name, lang)), programmes[b.programme].summary[lang]);
  const c = findCourse(slug, course);
  if (!c) notFound();
  const title = tx(COURSE_DATA.labels.metaTitle, lang).replace("{course}", tx(c.name, lang)).replace("{universities}", uniList(c, lang));
  return pageMeta(lang, coursePath(c), title, tx(c.about, lang));
}

export default async function CourseDetailPage({ params }: PageProps<"/[lang]/courses/[slug]/[course]">) {
  const lang = await langOf(params);
  const { slug, course } = await params;
  if (slug === "plus-two" && course === KERALA_SLUG) return <KeralaPage lang={lang} />;
  const b = findBoard(slug, course);
  if (b) return <BoardPage lang={lang} board={b} />;
  const c = findCourse(slug, course);
  if (!c) notFound();
  return <CoursePage lang={lang} course={c} />;
}
