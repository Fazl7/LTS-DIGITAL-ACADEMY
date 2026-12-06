/**
 * Per-page metadata with canonical + hreflang (spec v2 §8 SEO).
 * `path` is language-neutral ("/about").
 */
import type { Metadata, Viewport } from "next";
import { SITE_SKIN, SKIN_THEME_COLOR } from "@/design/skin";
import { localePath, type Lang } from "./config";

export const SITE_URL = (process.env.SITE_URL ?? "https://livetosmile.in").replace(/\/$/, "");
export const SITE_NAME = "Live to Smile Digital Academy";

/** Search engines see the site only when INDEXING=on (launch, phase 10). */
export const indexable = () => process.env.INDEXING === "on";

export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: localePath(lang, path),
      languages: { "en-IN": localePath("en", path), "ml-IN": localePath("ml", path), "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: localePath(lang, path),
      locale: lang === "ml" ? "ml_IN" : "en_IN",
    },
    robots: indexable() ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: SKIN_THEME_COLOR[SITE_SKIN].light },
    { media: "(prefers-color-scheme: dark)", color: SKIN_THEME_COLOR[SITE_SKIN].dark },
  ],
};
