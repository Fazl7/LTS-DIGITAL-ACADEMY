/**
 * Self-hosted, subsetted fonts (next/font downloads at build time and serves
 * them from our own origin). All are SIL Open Font License 1.1 via Google
 * Fonts (per their Google Fonts listings; confirm each licence file before
 * launch, gap G09). Each direction uses one display and
 * one text face; Malayalam glyphs come from a face designed for Malayalam.
 * Latin faces are listed first so the browser only fetches the Malayalam
 * file (via unicode-range) when Malayalam text is on the page.
 * preload is off: with three directions in one build, preloading would ship
 * every face to every page (measured 763KB of fonts, 2026-12-05).
 * The locked direction's faces (Quiet Morning: Noto Serif Malayalam, Manjari)
 * use display "optional" since phase 6: a late swap shifted every content
 * page (Lighthouse CLS 0.33). On a slow first load the system font stays;
 * the web font is used from cache on the next page.
 */
import {
  Allura,
  Anek_Malayalam,
  Baloo_Chettan_2,
  Fraunces,
  Instrument_Serif,
  Inter,
  Manjari,
  Outfit,
  Noto_Sans_Malayalam,
  Noto_Serif_Malayalam,
  Plus_Jakarta_Sans,
  Source_Serif_4,
} from "next/font/google";
import type { Direction } from "./tokens";

const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--f-fraunces", display: "swap", preload: false });
const balooChettan = Baloo_Chettan_2({ subsets: ["malayalam"], weight: "variable", variable: "--f-baloo", display: "swap", preload: false });
const manjari = Manjari({ subsets: ["latin", "malayalam"], weight: ["400", "700"], variable: "--f-manjari", display: "optional", preload: false });
const anek = Anek_Malayalam({ subsets: ["latin", "malayalam"], weight: "variable", axes: ["wdth"], variable: "--f-anek", display: "swap", preload: false });
const notoSans = Noto_Sans_Malayalam({ subsets: ["latin", "malayalam"], weight: "variable", variable: "--f-noto-sans", display: "swap", preload: false });
// UI overhaul: a rounded, friendly display face (Latin + Malayalam) and a highly legible text face.
const balooV3 = Baloo_Chettan_2({ subsets: ["latin", "malayalam"], weight: "variable", variable: "--f-baloo-v3", display: "swap", preload: false });
const notoSerif = Noto_Serif_Malayalam({ subsets: ["latin", "malayalam"], weight: "variable", variable: "--f-noto-serif", display: "optional", preload: false });

export const directionFonts: Record<Direction, { className: string; display: string; text: string; credit: string }> = {
  "warm-notebook": {
    className: `${fraunces.variable} ${balooChettan.variable} ${manjari.variable}`,
    display: "var(--f-fraunces), var(--f-baloo), serif",
    text: "var(--f-manjari), system-ui, sans-serif",
    credit: "Fraunces (soft) + Baloo Chettan 2 for Malayalam display; Manjari text",
  },
  "clear-campus": {
    className: `${anek.variable} ${notoSans.variable}`,
    display: "var(--f-anek), system-ui, sans-serif",
    text: "var(--f-noto-sans), system-ui, sans-serif",
    credit: "Anek Malayalam display; Noto Sans Malayalam text",
  },
  "quiet-morning": {
    className: `${notoSerif.variable} ${manjari.variable}`,
    display: "var(--f-noto-serif), serif",
    text: "var(--f-manjari), system-ui, sans-serif",
    credit: "Noto Serif Malayalam display; Manjari text (Gayathri was tried first: its Latin spacing broke words apart at body size)",
  },
};

/** UI overhaul fonts: Baloo Chettan 2 display, Noto Sans Malayalam text (both SIL OFL 1.1). */
export const v3Fonts = {
  className: `${balooV3.variable} ${notoSans.variable}`,
  display: "var(--f-baloo-v3), system-ui, sans-serif",
  text: "var(--f-noto-sans), system-ui, sans-serif",
};

/* Grounded & Executive: Plus Jakarta Sans (display + UI), Instrument Serif italic for accent words; Malayalam from Noto Sans Malayalam. All SIL OFL 1.1. */
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: "variable", variable: "--f-jakarta", display: "swap", preload: true });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--f-instrument", display: "swap", preload: false });
export const execFonts = {
  className: `${jakarta.variable} ${instrument.variable} ${notoSans.variable}`,
  display: "var(--f-jakarta), var(--f-noto-sans), system-ui, sans-serif",
  text: "var(--f-jakarta), var(--f-noto-sans), system-ui, sans-serif",
};

/* Sunny skin (src/design/skin.ts): Outfit for headings and nav, Inter for body and UI; Malayalam from Noto Sans Malayalam. All SIL OFL 1.1. */
const outfit = Outfit({ subsets: ["latin"], weight: "variable", variable: "--f-outfit", display: "swap", preload: true });
const inter = Inter({ subsets: ["latin"], weight: "variable", variable: "--f-inter", display: "swap", preload: true });
export const sunnyFonts = {
  className: `${outfit.variable} ${inter.variable} ${notoSans.variable}`,
  display: "var(--f-outfit), var(--f-noto-sans), system-ui, sans-serif",
  text: "var(--f-inter), var(--f-noto-sans), system-ui, sans-serif",
};

/* Convocation skin (src/design/skin.ts): Source Serif 4 for Latin headlines (a formal, academic serif;
   its optical-size axis redraws the letters for the size they are shown at, so headlines stay crisp on
   a phone and refined on a desktop), Noto Serif Malayalam for Malayalam headlines, Inter + Noto Sans
   Malayalam for text, Allura script for the brand tagline only. All SIL OFL 1.1.
   Source Serif 4 is listed first so Latin glyphs never fall to the Malayalam face.
   (Anton, the first headline face, was too heavy and condensed: replaced 2026-12-07.) */
const sourceSerif = Source_Serif_4({ subsets: ["latin"], weight: "variable", axes: ["opsz"], variable: "--f-source-serif", display: "swap", preload: true });
const notoSerifConvo = Noto_Serif_Malayalam({ subsets: ["malayalam"], weight: "variable", variable: "--f-noto-serif-ml", display: "swap", preload: false });
const allura = Allura({ subsets: ["latin"], weight: "400", variable: "--f-allura", display: "swap", preload: false });
export const convocationFonts = {
  className: `${sourceSerif.variable} ${notoSerifConvo.variable} ${inter.variable} ${notoSans.variable} ${allura.variable}`,
  display: "var(--f-source-serif), var(--f-noto-serif-ml), Georgia, serif",
  text: "var(--f-inter), var(--f-noto-sans), system-ui, sans-serif",
};
