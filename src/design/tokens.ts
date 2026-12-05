/**
 * Art directions (spec §5): type, shape and path style only.
 * Colour lives in palettes.ts, so any direction can wear any palette.
 */
export const DIRECTIONS = ["warm-notebook", "clear-campus", "quiet-morning"] as const;
export type Direction = (typeof DIRECTIONS)[number];

export const DIRECTION_NAMES: Record<Direction, string> = {
  "warm-notebook": "Warm Notebook",
  "clear-campus": "Clear Campus",
  "quiet-morning": "Quiet Morning",
};

/** The direction the site uses. Set by the Phase 2 decision (docs/DECISIONS.md). */
export const SITE_DIRECTION: Direction = "quiet-morning";

export const isDirection = (d: unknown): d is Direction =>
  typeof d === "string" && (DIRECTIONS as readonly string[]).includes(d);
