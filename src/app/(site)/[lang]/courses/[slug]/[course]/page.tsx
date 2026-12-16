/**
 * Course detail pages: /courses/degree/<course> and /courses/pg/<course>.
 * Content from content/courses.json, rendered by CoursePage. Only the two
 * university levels have course pages; every other /courses/<slug> has none.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { COURSES, COURSE_DATA, coursePath, findCourse, tx, uniList } from "@/content/courses";
import { CoursePage } from "@/components/x/CoursePage";

export const revalidate = 3600;
export const dynamicParams = false;
/** Runs once per parent { lang, slug }: only "degree" and "pg" get course pages. */
export const generateStaticParams = ({ params }: { params: { lang: string; slug: string } }) =>
  COURSES.filter((c) => c.level === params.slug).map((c) => ({ course: c.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[slug]/[course]">): Promise<Metadata> {
  const lang = await langOf(params);
  const { slug, course } = await params;
  const c = findCourse(slug, course);
  if (!c) notFound();
  const title = tx(COURSE_DATA.labels.metaTitle, lang).replace("{course}", tx(c.name, lang)).replace("{universities}", uniList(c, lang));
  return pageMeta(lang, coursePath(c), title, tx(c.about, lang));
}

export default async function CourseDetailPage({ params }: PageProps<"/[lang]/courses/[slug]/[course]">) {
  const lang = await langOf(params);
  const { slug, course } = await params;
  const c = findCourse(slug, course);
  if (!c) notFound();
  return <CoursePage lang={lang} course={c} />;
}
