/**
 * XML sitemap (spec v2 §8): every public page in English and Malayalam with
 * hreflang alternates, plus published articles only. Empty until launch
 * (INDEXING=on), so a staging build never invites crawling.
 */
import type { MetadataRoute } from "next";
import { localePath } from "@/i18n/config";
import { SITE_URL, indexable } from "@/i18n/meta";
import { STATIC_ROUTES } from "@/content/routes";
import { publishedArticles } from "@/content/articles";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable()) return [];
  const entry = (path: string, lastModified?: string): MetadataRoute.Sitemap[number][] =>
    (["en", "ml"] as const).map((lang) => ({
      url: SITE_URL + localePath(lang, path),
      lastModified,
      alternates: { languages: { "en-IN": SITE_URL + localePath("en", path), "ml-IN": SITE_URL + localePath("ml", path) } },
    }));
  return [
    ...STATIC_ROUTES.flatMap((p) => entry(p)),
    ...publishedArticles().flatMap((a) => entry(`/blog/${a.slug}`, a.lastChecked ?? undefined)),
  ];
}
