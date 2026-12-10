/**
 * Course pages under /courses/<slug>, two kinds sharing one route:
 *  - Programme pages (spec v2 §3, phase 4): one board or university each.
 *    Every rule shows a checked-on date and its source. Our relationship
 *    with each board or university and its status wording live on
 *    /approvals-validity (rule 4). No fee amounts: fees are discussed with a
 *    counsellor (academy decision, 2026-12-06). ExecProgramme renders the
 *    page and its breadcrumb and Course JSON-LD.
 *  - Level pages (/courses/10th, plus-two, degree, pg): every board and
 *    university at one level, from src/content/levels.ts (LevelPage). The
 *    level slugs never collide with PROGRAMME_SLUGS.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROGRAMME_SLUGS, programmes, type ProgrammeSlug } from "@/content/programmes";
import { LEVEL_SLUGS, LEVELS, isLevelSlug } from "@/content/levels";
import { localePath, LANGS } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { ExecProgramme } from "@/components/x/Programme";
import { LevelPage } from "@/components/x/LevelPage";

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => [...PROGRAMME_SLUGS, ...LEVEL_SLUGS].map((slug) => ({ lang, slug })));

const isSlug = (s: string): s is ProgrammeSlug => (PROGRAMME_SLUGS as readonly string[]).includes(s);

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[slug]">): Promise<Metadata> {
  const lang = await langOf(params);
  const { slug } = await params;
  if (isLevelSlug(slug)) {
    const info = LEVELS[slug];
    const title = lang === "ml" ? `${info.full.ml}: മലയാളത്തിൽ ഓൺലൈനായി പഠിക്കാം` : `${info.full.en}: study online in Malayalam`;
    return pageMeta(lang, `/courses/${slug}`, title, info.promise[lang]);
  }
  if (!isSlug(slug)) notFound();
  const p = programmes[slug];
  return pageMeta(lang, `/courses/${slug}`, p.name[lang], p.summary[lang]);
}

export default async function Programme({ params }: PageProps<"/[lang]/courses/[slug]">) {
  const lang = await langOf(params);
  const { slug } = await params;
  if (isLevelSlug(slug)) return <LevelPage lang={lang} level={slug} />;
  if (!isSlug(slug)) notFound();
  return <ExecProgramme lang={lang} slug={slug} demoHref={localePath(lang, "/free-demo-class")} />;
}
