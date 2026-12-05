/**
 * Which articles a visitor may see. Published = named reviewer + date.
 * Where gaps show (dev, preview, ?gaps=1) drafts and outlines are listed too, marked.
 */
import { showGaps } from "@/lib/gaps";
import { ARTICLES, publishedArticles, type Article } from "./articles";

export const visibleArticles = async (): Promise<Article[]> => ((await showGaps()) ? ARTICLES : publishedArticles());
export const findArticle = async (slug: string) => (await visibleArticles()).find((a) => a.slug === slug) ?? null;
export const isPublished = (a: Article) => a.status === "published" && !!a.reviewer && !!a.lastChecked;

export const PILLARS: Record<Article["pillar"], { en: string; ml: string }> = {
  nios: { en: "NIOS", ml: "NIOS" },
  ignou: { en: "IGNOU", ml: "IGNOU" },
  universities: { en: "Online degrees", ml: "ഓൺലൈൻ ഡിഗ്രി" },
  gulf: { en: "Gulf learners", ml: "ഗൾഫിലുള്ളവർക്ക്" },
  "study-skills": { en: "Study skills", ml: "പഠനരീതി" },
};
