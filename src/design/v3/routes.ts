/**
 * The Grounded & Executive UI was approved on 2026-12-05 and now covers
 * every public page. V3_PATHS lists the pages with a bespoke layout; every
 * other page gets the same look through the shared building blocks in
 * src/components/site/ui.tsx. Review pages (/prototypes) keep their own look.
 */
export const V3_PATHS = ["/", "/courses/nios-10th-secondary"] as const;

export const UI_HEADER = "x-lts-ui";
export const PALETTE_HEADER = "x-lts-palette";

/** Language-neutral path ("/ml/courses/x" -> "/courses/x"). */
export const neutralPath = (path: string) => (path === "/ml" ? "/" : path.startsWith("/ml/") ? path.slice(3) : path.replace(/^\/en(?=\/|$)/, "") || "/");

export const isV3Path = (path: string) => !neutralPath(path).startsWith("/prototypes");
