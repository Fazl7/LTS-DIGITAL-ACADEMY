/**
 * Colour palettes (spec v2 §4). Colour is independent of art direction:
 * any direction can wear any palette. Components use CSS variables only,
 * never hex values, so changing the palette here changes the whole site.
 *
 * Starter hexes (primary, accent, background, ink) come from the brief.
 * Everything else was derived here and is contrast-tested in
 * palettes.test.ts. Accents (gold/orange) are FILLS with dark text on them,
 * never text on the light background; `highlight` is the text-safe accent.
 */
export const PALETTES = ["kerala-green", "campus-blue", "lagoon-teal", "sunrise-coral"] as const;
export type PaletteId = (typeof PALETTES)[number];

export interface Tokens {
  bg: string;
  bg2: string;          // second gradient stop (= bg when flat)
  surface: string;      // cards, inputs
  ink: string;          // body text
  muted: string;        // secondary text (still AA)
  line: string;         // borders, path line, chip edges: 3:1 non-text
  rule: string;         // decorative hairlines only
  primary: string;      // buttons, links, selected states
  primaryInk: string;   // text on primary
  accent: string;       // warm fill: badges, path figure, highlights
  accentInk: string;    // text/icons on accent
  highlight: string;    // text-safe warm emphasis on bg/surface
  focus: string;        // focus ring
  success: string;      // text-safe; always paired with an icon/word
  warning: string;
  error: string;
}

export interface Palette {
  id: PaletteId;
  name: string;
  feel: string;
  light: Tokens;
  dark: Tokens;
}

const shared = { success: "#1C6B34", warning: "#8A4B00", error: "#B3261E" };
const sharedDark = { success: "#7AD196", warning: "#FFC35C", error: "#FF9A90" };

export const palettes: Record<PaletteId, Palette> = {
  "kerala-green": {
    id: "kerala-green",
    name: "Kerala Green",
    feel: "Rooted, calm, trustworthy",
    light: {
      bg: "#FFF8EA", bg2: "#EEF5EC", surface: "#FFFFFF", ink: "#1D2A27", muted: "#4A5A55",
      line: "#5E716B", rule: "#EADFC8", primary: "#0F5C4D", primaryInk: "#FFFFFF",
      accent: "#F2B134", accentInk: "#1D2A27", highlight: "#8A5A00", focus: "#0F5C4D", ...shared,
    },
    dark: {
      bg: "#0F1A17", bg2: "#132420", surface: "#172521", ink: "#EEF3F0", muted: "#B4C3BD",
      line: "#7F948D", rule: "#24352F", primary: "#6CCDB1", primaryInk: "#0F1A17",
      accent: "#F2B134", accentInk: "#1D2A27", highlight: "#F2B134", focus: "#F2B134", ...sharedDark,
    },
  },
  "campus-blue": {
    id: "campus-blue",
    name: "Campus Blue",
    feel: "Institutional, reliable",
    light: {
      bg: "#F5F8FF", bg2: "#F5F8FF", surface: "#FFFFFF", ink: "#14213D", muted: "#4A5675",
      line: "#5B6A8F", rule: "#DCE3F3", primary: "#1F3A93", primaryInk: "#FFFFFF",
      accent: "#FFB703", accentInk: "#14213D", highlight: "#8A5300", focus: "#1F3A93", ...shared,
    },
    dark: {
      bg: "#0E1528", bg2: "#0E1528", surface: "#161F38", ink: "#EDF1FA", muted: "#B1BCD6",
      line: "#7E8BB0", rule: "#26304D", primary: "#A3B8FF", primaryInk: "#0E1528",
      accent: "#FFB703", accentInk: "#14213D", highlight: "#FFC43D", focus: "#FFB703", ...sharedDark,
    },
  },
  "lagoon-teal": {
    id: "lagoon-teal",
    name: "Lagoon Teal",
    feel: "Fresh, modern, friendly",
    light: {
      bg: "#F1FAFB", bg2: "#F1FAFB", surface: "#FFFFFF", ink: "#12343B", muted: "#42606A",
      line: "#5A7A84", rule: "#D5E9EC", primary: "#0B6B7D", primaryInk: "#FFFFFF",
      accent: "#F59F00", accentInk: "#12343B", highlight: "#8A4F00", focus: "#0B6B7D", ...shared,
    },
    dark: {
      bg: "#0C1C20", bg2: "#0C1C20", surface: "#13282D", ink: "#EAF5F6", muted: "#A9C3C8",
      line: "#73969D", rule: "#1F383E", primary: "#66D2E3", primaryInk: "#0C1C20",
      accent: "#F59F00", accentInk: "#12343B", highlight: "#FFB938", focus: "#F59F00", ...sharedDark,
    },
  },
  "sunrise-coral": {
    id: "sunrise-coral",
    name: "Sunrise Coral",
    feel: "Warm, energetic, hopeful",
    light: {
      bg: "#FFF7F0", bg2: "#FFF7F0", surface: "#FFFFFF", ink: "#1F2933", muted: "#4F5B66",
      line: "#66717C", rule: "#F0E2D6", primary: "#1B4965", primaryInk: "#FFFFFF",
      accent: "#E8590C", accentInk: "#111111", highlight: "#B03F00", focus: "#1B4965", ...shared,
    },
    dark: {
      bg: "#111A22", bg2: "#111A22", surface: "#1A2631", ink: "#F1F4F7", muted: "#B6C0CA",
      line: "#7F8D9A", rule: "#26333F", primary: "#93C4E6", primaryInk: "#111A22",
      accent: "#F07A3A", accentInk: "#111111", highlight: "#FF9A62", focus: "#F07A3A", ...sharedDark,
    },
  },
};

/** The palette the site uses. Set by the Phase 2 decision (docs/DECISIONS.md). */
export const SITE_PALETTE: PaletteId = "kerala-green";

/* ---------- contrast pairs the Colour Lab and tests check ---------- */

export type Need = "text" | "ui";
export interface Pair { fg: keyof Tokens; bg: keyof Tokens; need: Need; what: string }

export const PAIRS: Pair[] = [
  { fg: "ink", bg: "bg", need: "text", what: "Body text on page" },
  { fg: "ink", bg: "surface", need: "text", what: "Body text on cards" },
  { fg: "muted", bg: "bg", need: "text", what: "Secondary text on page" },
  { fg: "muted", bg: "surface", need: "text", what: "Secondary text on cards" },
  { fg: "primary", bg: "bg", need: "text", what: "Links on page" },
  { fg: "primary", bg: "surface", need: "text", what: "Links on cards" },
  { fg: "primaryInk", bg: "primary", need: "text", what: "Button text" },
  { fg: "accentInk", bg: "accent", need: "text", what: "Text on accent badge" },
  { fg: "highlight", bg: "bg", need: "text", what: "Warm emphasis text" },
  { fg: "highlight", bg: "surface", need: "text", what: "Warm emphasis on cards" },
  { fg: "success", bg: "surface", need: "text", what: "Success message" },
  { fg: "warning", bg: "surface", need: "text", what: "Warning message" },
  { fg: "error", bg: "surface", need: "text", what: "Error message" },
  { fg: "ink", bg: "bg2", need: "text", what: "Body text on gradient end" },
  { fg: "muted", bg: "bg2", need: "text", what: "Secondary text on gradient end" },
  { fg: "primary", bg: "bg2", need: "text", what: "Links on gradient end" },
  { fg: "line", bg: "bg2", need: "ui", what: "Borders on gradient end" },
  { fg: "line", bg: "bg", need: "ui", what: "Borders and path line" },
  { fg: "line", bg: "surface", need: "ui", what: "Input borders on cards" },
  { fg: "focus", bg: "bg", need: "ui", what: "Focus ring" },
  { fg: "focus", bg: "surface", need: "ui", what: "Focus ring on cards" },
  { fg: "primary", bg: "bg", need: "ui", what: "Button edge on page" },
];

export const MIN: Record<Need, number> = { text: 4.5, ui: 3 };

/* ---------- WCAG 2.x contrast ---------- */

function channel(c: number) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}
export function luminance(hex: string): number {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/* ---------- CSS generation ---------- */

const kebab = (k: string) => k.replace(/[A-Z0-9]/g, (c) => `-${c.toLowerCase()}`);
export const tokenVars = (t: Tokens) =>
  Object.entries(t).map(([k, v]) => `--${kebab(k)}:${v};`).join("");

/**
 * CSS for one palette, scoped to `[data-palette]`. Dark follows the OS;
 * `data-theme` forces a mode. Both modes are designed, not inverted.
 */
export function paletteCss(id: PaletteId, scope = `[data-palette="${id}"]`): string {
  const { light, dark } = palettes[id];
  return [
    `${scope}{${tokenVars(light)}color-scheme:light}`,
    `@media (prefers-color-scheme:dark){${scope}:not([data-theme="light"]){${tokenVars(dark)}color-scheme:dark}}`,
    `${scope}[data-theme="dark"]{${tokenVars(dark)}color-scheme:dark}`,
  ].join("\n");
}

export function tokensAsCss(t: Tokens): string {
  return Object.entries(t).map(([k, v]) => `  --${kebab(k)}: ${v};`).join("\n");
}
