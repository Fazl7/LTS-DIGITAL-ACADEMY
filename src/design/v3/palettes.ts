/**
 * UI overhaul palettes (spec "UI overhaul": Sunny Learn, Fresh Campus,
 * Bold Scholar). Bright, light by default; dark is designed, not inverted.
 *
 * Each palette starts from the brief's six hexes (primary, accent,
 * highlight, fresh, background, ink). Every other token is derived here
 * so it can be checked: text-safe versions of the bright colours (darkened
 * toward ink until 4.5:1), tints for full-width colour bands, and the dark
 * theme. palettes.test.ts checks every pair in PAIRS against WCAG AA.
 *
 * Rule from the brief: accent, highlight and fresh are FILLS with dark ink
 * on them. As text, only their "-text" versions are used.
 */
export const V3_PALETTES = ["grounded-executive", "sunny-learn", "fresh-campus", "bold-scholar"] as const;
export type V3PaletteId = (typeof V3_PALETTES)[number];

/** Locked for the before-and-after demo (docs/DECISIONS.md D-018). The Colour Lab switches live. */
export const V3_SITE_PALETTE: V3PaletteId = "grounded-executive";

export interface V3Seed {
  id: V3PaletteId;
  name: string;
  feel: string;
  primary: string;
  accent: string;
  highlight: string;
  fresh: string;
  bg: string;
  ink: string;
}

export const V3_SEEDS: Record<V3PaletteId, V3Seed> = {
  // From the new logo (public/images/Digital Academy new logo.png): navy charcoal, lavender, sand, slate, crisp white.
  "grounded-executive": { id: "grounded-executive", name: "Grounded & Executive", feel: "Deep navy, crisp white, warm sand, muted lavender", primary: "#1F2430", accent: "#CDB892", highlight: "#A99BC9", fresh: "#4A5163", bg: "#FFFFFF", ink: "#1F2430" },
  "sunny-learn": { id: "sunny-learn", name: "Sunny Learn", feel: "Bright, friendly, optimistic", primary: "#2563EB", accent: "#FF8A00", highlight: "#FFD166", fresh: "#2EC4B6", bg: "#FFFBF2", ink: "#1B1F3B" },
  "fresh-campus": { id: "fresh-campus", name: "Fresh Campus", feel: "Fresh, modern, calm energy", primary: "#0EA5A4", accent: "#FF6B6B", highlight: "#FFD93D", fresh: "#6C5CE7", bg: "#F4FBFA", ink: "#12343B" },
  "bold-scholar": { id: "bold-scholar", name: "Bold Scholar", feel: "Confident, ambitious, vivid", primary: "#6D28D9", accent: "#FF7A59", highlight: "#FACC15", fresh: "#22C55E", bg: "#FAF7FF", ink: "#1E1B4B" },
};

export interface V3Tokens {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string; // 3:1 UI edges
  rule: string; // decorative hairlines only
  primary: string; // fill: buttons, selected
  primaryInk: string; // text on primary
  primaryText: string; // links and emphasis
  primaryTint: string; // band background
  accent: string;
  accentInk: string;
  accentText: string;
  accentTint: string;
  highlight: string;
  highlightInk: string;
  highlightTint: string;
  fresh: string;
  freshInk: string;
  freshText: string;
  freshTint: string;
  focus: string;
  success: string;
  warning: string;
  error: string;
  shadow: string; // rgb triplet for soft shadows
}

/* ---------------- colour maths (WCAG 2.x) ---------------- */

const hexToRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgbToHex = (c: number[]) => `#${c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
export const mix = (a: string, b: string, t: number) => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex(A.map((v, i) => v + (B[i] - v) * t));
};
const channel = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
export const luminance = (hex: string) => {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
export const contrast = (a: string, b: string) => {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/** Move `c` toward `toward` in small steps until it reaches `min` contrast on every background. */
export function safeOn(c: string, toward: string, bgs: string[], min = 4.5): string {
  for (let k = 0; k <= 1.0001; k += 0.02) {
    const m = mix(c, toward, k);
    if (bgs.every((b) => contrast(m, b) >= min)) return m;
  }
  return toward;
}
/** Text colour for a fill: white if it reaches 4.5:1, otherwise ink. */
const inkFor = (fill: string, ink: string) => (contrast("#FFFFFF", fill) >= 4.5 ? "#FFFFFF" : ink);
/** Whichever of dark or white reads better on the fill. */
const bestInk = (fill: string, darkInk: string) => (contrast(darkInk, fill) >= contrast("#FFFFFF", fill) ? darkInk : "#FFFFFF");

/* ---------------- derive ---------------- */

function light(s: V3Seed): V3Tokens {
  const surface = "#FFFFFF";
  const tint = (c: string, t = 0.86) => mix(c, "#FFFFFF", t);
  const primaryTint = tint(s.primary, 0.9);
  const accentTint = tint(s.accent);
  const highlightTint = tint(s.highlight, 0.7);
  const freshTint = tint(s.fresh);
  const bands = [s.bg, surface, primaryTint, accentTint, highlightTint, freshTint];
  // Buttons: the brief's primary if white text reaches AA on it, else darkened until it does.
  const primary = contrast("#FFFFFF", s.primary) >= 4.5 ? s.primary : safeOn(s.primary, "#000000", ["#FFFFFF"]);
  return {
    bg: s.bg,
    surface,
    ink: s.ink,
    muted: safeOn(mix(s.ink, s.bg, 0.42), s.ink, bands),
    line: safeOn(mix(s.ink, s.bg, 0.55), s.ink, [s.bg, surface, primaryTint], 3),
    rule: mix(s.ink, s.bg, 0.88),
    primary,
    primaryInk: inkFor(primary, s.ink),
    primaryText: safeOn(s.primary, s.ink, bands),
    primaryTint,
    accent: s.accent,
    accentInk: s.ink,
    accentText: safeOn(s.accent, s.ink, bands),
    accentTint,
    highlight: s.highlight,
    highlightInk: s.ink,
    highlightTint,
    fresh: s.fresh,
    freshInk: inkFor(s.fresh, s.ink),
    freshText: safeOn(s.fresh, s.ink, bands),
    freshTint,
    focus: safeOn(s.primary, s.ink, [s.bg, surface], 3),
    success: safeOn("#1F9D55", s.ink, [surface, s.bg]),
    warning: safeOn("#B25E00", s.ink, [surface, s.bg]),
    error: safeOn("#D92D20", s.ink, [surface, s.bg]),
    shadow: hexToRgb(s.ink).join(" "),
  };
}

function dark(s: V3Seed): V3Tokens {
  const bg = mix(s.ink, "#000000", 0.35);
  const surface = mix(s.ink, "#FFFFFF", 0.05);
  const ink = mix(s.bg, "#FFFFFF", 0.3);
  const tint = (c: string) => mix(c, surface, 0.8);
  const primaryTint = tint(s.primary);
  const accentTint = tint(s.accent);
  const highlightTint = tint(s.highlight);
  const freshTint = tint(s.fresh);
  const bands = [bg, surface, primaryTint, accentTint, highlightTint, freshTint];
  const primary = safeOn(s.primary, "#FFFFFF", [bg], 4.5);
  return {
    bg,
    surface,
    ink,
    muted: safeOn(mix(ink, bg, 0.35), ink, bands),
    line: safeOn(mix(ink, bg, 0.55), ink, [bg, surface], 3),
    rule: mix(ink, bg, 0.85),
    primary,
    primaryInk: bg,
    primaryText: safeOn(s.primary, "#FFFFFF", bands),
    primaryTint,
    accent: s.accent,
    accentInk: mix(s.ink, "#000000", 0.35),
    accentText: safeOn(s.accent, "#FFFFFF", bands),
    accentTint,
    highlight: s.highlight,
    highlightInk: mix(s.ink, "#000000", 0.35),
    highlightTint,
    fresh: s.fresh,
    freshInk: bestInk(s.fresh, mix(s.ink, "#000000", 0.35)),
    freshText: safeOn(s.fresh, "#FFFFFF", bands),
    freshTint,
    focus: s.highlight,
    success: safeOn("#5BD88A", "#FFFFFF", [surface, bg]),
    warning: safeOn("#FFB54D", "#FFFFFF", [surface, bg]),
    error: safeOn("#FF8A80", "#FFFFFF", [surface, bg]),
    shadow: "0 0 0",
  };
}

export const v3Palettes: Record<V3PaletteId, { seed: V3Seed; light: V3Tokens; dark: V3Tokens }> = Object.fromEntries(
  V3_PALETTES.map((id) => [id, { seed: V3_SEEDS[id], light: light(V3_SEEDS[id]), dark: dark(V3_SEEDS[id]) }]),
) as Record<V3PaletteId, { seed: V3Seed; light: V3Tokens; dark: V3Tokens }>;

/* ---------------- pairs checked by the Colour Lab and the tests ---------------- */

export interface V3Pair {
  fg: keyof V3Tokens;
  bg: keyof V3Tokens;
  min: 4.5 | 3;
  what: string;
}

const textOn = (bg: keyof V3Tokens, label: string): V3Pair[] => [
  { fg: "ink", bg, min: 4.5, what: `Body text on ${label}` },
  { fg: "muted", bg, min: 4.5, what: `Secondary text on ${label}` },
  { fg: "primaryText", bg, min: 4.5, what: `Links on ${label}` },
];

export const V3_PAIRS: V3Pair[] = [
  ...textOn("bg", "page"),
  ...textOn("surface", "cards"),
  ...textOn("primaryTint", "blue band"),
  ...textOn("accentTint", "orange band"),
  ...textOn("highlightTint", "yellow band"),
  ...textOn("freshTint", "mint band"),
  { fg: "primaryInk", bg: "primary", min: 4.5, what: "Button text" },
  { fg: "accentInk", bg: "accent", min: 4.5, what: "Text on accent fill" },
  { fg: "highlightInk", bg: "highlight", min: 4.5, what: "Text on highlight fill" },
  { fg: "freshInk", bg: "fresh", min: 4.5, what: "Text on fresh fill" },
  { fg: "accentText", bg: "bg", min: 4.5, what: "Accent as text on page" },
  { fg: "accentText", bg: "accentTint", min: 4.5, what: "Accent text on orange band" },
  { fg: "freshText", bg: "bg", min: 4.5, what: "Fresh as text on page" },
  { fg: "freshText", bg: "freshTint", min: 4.5, what: "Fresh text on mint band" },
  { fg: "success", bg: "surface", min: 4.5, what: "Success message" },
  { fg: "warning", bg: "surface", min: 4.5, what: "Warning message" },
  { fg: "error", bg: "surface", min: 4.5, what: "Error message" },
  { fg: "line", bg: "bg", min: 3, what: "Input and card edges on page" },
  { fg: "line", bg: "surface", min: 3, what: "Input edges on cards" },
  { fg: "focus", bg: "bg", min: 3, what: "Focus ring on page" },
  { fg: "focus", bg: "surface", min: 3, what: "Focus ring on cards" },
  { fg: "primary", bg: "bg", min: 3, what: "Button edge on page" },
];

/** CSS custom properties for one palette, light by default, dark on request. */
export function v3Css(id: V3PaletteId, scope = `[data-ui="v3"][data-v3-palette="${id}"]`): string {
  const vars = (t: V3Tokens) =>
    Object.entries(t)
      .map(([k, v]) => `--${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}:${v};`)
      .join("");
  const p = v3Palettes[id];
  return `${scope}{${vars(p.light)}color-scheme:light}${scope}[data-theme="dark"]{${vars(p.dark)}color-scheme:dark}`;
}
