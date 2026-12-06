/**
 * Programme page (spec v2 §3, phase 4). Every rule shows a checked-on date
 * and its source. Our relationship with each board or university and its
 * status wording live on /approvals-validity (rule 4). No fee amounts: fees
 * are discussed with a counsellor (academy decision, 2026-12-06).
 * ExecProgramme renders the page and its breadcrumb and Course JSON-LD.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROGRAMME_SLUGS, programmes, type ProgrammeSlug } from "@/content/programmes";
import { localePath, LANGS } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { ExecProgramme } from "@/components/x/Programme";

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => PROGRAMME_SLUGS.map((slug) => ({ lang, slug })));

const isSlug = (s: string): s is ProgrammeSlug => (PROGRAMME_SLUGS as readonly string[]).includes(s);

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[slug]">): Promise<Metadata> {
  const lang = await langOf(params);
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const p = programmes[slug];
  return pageMeta(lang, `/courses/${slug}`, p.name[lang], p.summary[lang]);
}

export default async function Programme({ params }: PageProps<"/[lang]/courses/[slug]">) {
  const lang = await langOf(params);
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  return <ExecProgramme lang={lang} slug={slug} demoHref={localePath(lang, "/free-demo-class")} />;
}
