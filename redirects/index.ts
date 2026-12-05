/**
 * Legacy livetosmile.in URLs -> academy IA (spec v2 §1, §8).
 * - "redirect": 301 to a page in the new IA.
 * - "gone": out-of-scope or demo content. Answered with 410 by src/proxy.ts,
 *   never redirected into academy pages.
 * - "review": a human decides (gap G15).
 * Activated at launch by LEGACY_REDIRECTS=on.
 */
import map from "./redirect-map.json";

export interface NextRedirect {
  source: string;
  destination: string;
  permanent: true;
}

const strip = (p: string) => p.replace(/\/$/, "") || "/";

export function legacyRedirects(): NextRedirect[] {
  return map.entries
    .filter((e) => e.action === "redirect" && e.to && strip(e.from) !== e.to)
    .map((e) => ({ source: strip(e.from), destination: e.to!, permanent: true as const }));
}

/** Paths (no trailing slash) that must answer 410 Gone. */
export const GONE_PATHS: ReadonlySet<string> = new Set(
  map.entries.filter((e) => e.action === "gone").map((e) => strip(e.from)),
);
