/**
 * Languages (spec v2 rule 6). English lives at clean URLs (/about) so every
 * live URL keeps its address; Malayalam lives under /ml (/ml/about). Both are
 * real, server-rendered, indexable pages linked with hreflang.
 * Internally every page is app/(site)/[lang]/…; next.config rewrites map
 * /about -> /en/about.
 */
export const LANGS = ["en", "ml"] as const;
export type Lang = (typeof LANGS)[number];

export const isLang = (x: unknown): x is Lang => x === "en" || x === "ml";

/** Public URL for a path in a language. `path` starts with "/". */
export function localePath(lang: Lang, path: string): string {
  const clean = path === "" ? "/" : path;
  if (lang === "en") return clean;
  return clean === "/" ? "/ml" : `/ml${clean}`;
}

export const HTML_LANG: Record<Lang, string> = { en: "en-IN", ml: "ml-IN" };

/** Machine/agent-drafted Malayalam stays marked until a native speaker signs off (G18). */
export const ML_REVIEWED = false;

/** Pick the string for a language from a {en, ml} pair. */
export type L10n<T = string> = { en: T; ml: T };
export const t = <T,>(v: L10n<T>, lang: Lang): T => v[lang];
