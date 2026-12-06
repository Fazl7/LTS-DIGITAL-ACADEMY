/**
 * Skins for the live UI (html[data-ui="x"]). Same pages and markup; a skin
 * changes colour, type and component styling only.
 *
 * - "grounded": Grounded & Executive (navy, sand, lavender; Plus Jakarta Sans).
 *   Styles: src/app/exec.css. Snapshot tag: ui-grounded-executive.
 * - "sunny": warm yellow, black and green (Outfit + Inter).
 *   Styles: src/app/sunny.css, layered on top of exec.css.
 *
 * To switch back, change SITE_SKIN. Nothing else needs to change.
 */
export const SKINS = ["grounded", "sunny"] as const;
export type Skin = (typeof SKINS)[number];

export const SITE_SKIN: Skin = "sunny";

/** Browser UI colour (address bar on phones) per skin. */
export const SKIN_THEME_COLOR: Record<Skin, { light: string; dark: string }> = {
  grounded: { light: "#1F2430", dark: "#14171F" },
  sunny: { light: "#FDD335", dark: "#0B0B0B" },
};
