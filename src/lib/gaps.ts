/**
 * When labelled gap slots are shown (spec "Content folders and gap
 * markers"): in development, in preview builds, and on the live site when
 * the address has ?gaps=1. Never to normal visitors.
 *
 * src/proxy.ts decides once per request and passes the answer to pages in
 * a request header it controls (any copy sent by a browser is dropped).
 */
import { headers } from "next/headers";

export const GAPS_HEADER = "x-lts-gaps";
export const GAPS_COOKIE = "lts-gaps";

/** Builds that always show gaps: `next dev`, and preview deployments. */
export const gapsBuild = () =>
  process.env.NODE_ENV === "development" || process.env.SITE_ENV === "preview" || process.env.VERCEL_ENV === "preview";

/** Pure: should this request show gaps? `param` is ?gaps, `cookie` the remembered choice. */
export function wantsGaps({ build, param, cookie }: { build: boolean; param: string | null; cookie: string | undefined }): boolean {
  if (param === "0") return false;
  return build || param === "1" || cookie === "1";
}

/** Server components: is this request showing gaps? */
export async function showGaps(): Promise<boolean> {
  try {
    return (await headers()).get(GAPS_HEADER) === "1";
  } catch {
    // Outside a request (build-time prerender): never.
    return false;
  }
}
