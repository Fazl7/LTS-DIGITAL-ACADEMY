/**
 * Skins for the live UI (html[data-ui="x"]). Same pages and markup; a skin
 * changes colour, type and component styling only.
 *
 * - "grounded": Grounded & Executive (navy, sand, lavender; Plus Jakarta Sans).
 *   Styles: src/app/exec.css. Snapshot tag: ui-grounded-executive.
 * - "sunny": warm yellow, black and green (Outfit + Inter).
 *   Styles: src/app/sunny.css, layered on top of exec.css.
 * - "convocation": "Convocation Day". Smile yellow, ink black and admission-
 *   poster maroon, taken from the academy's Instagram and Facebook. Source Serif 4 +
 *   Noto Serif Malayalam headlines, Inter text, Allura script for the tagline.
 *   Matte finish (2026-12-07): matte gold, soft white, no glows or blur.
 *   Dark-led: it always renders in dark mode (the theme toggle is hidden).
 *   Styles: src/app/convocation.css, layered on top of exec.css.
 *
 * To switch, change SITE_SKIN. Nothing else needs to change.
 */
export const SKINS = ["grounded", "sunny", "convocation"] as const;
export type Skin = (typeof SKINS)[number];

export const SITE_SKIN = "convocation" as Skin;

/** Browser UI colour (address bar on phones) per skin. */
export const SKIN_THEME_COLOR: Record<Skin, { light: string; dark: string }> = {
  grounded: { light: "#1F2430", dark: "#14171F" },
  sunny: { light: "#FDD335", dark: "#0B0B0B" },
  convocation: { light: "#35100F", dark: "#35100F" },
};

/** Skins that are designed dark-first: the page is always served in dark mode. */
export const SKIN_FORCE_DARK: Record<Skin, boolean> = { grounded: false, sunny: false, convocation: true };

/** Skins that show the round call button above the WhatsApp button. */
export const SKIN_CALL_FAB: Record<Skin, boolean> = { grounded: false, sunny: true, convocation: true };
