import { describe, expect, it } from "vitest";
import { V3_PAIRS, V3_PALETTES, V3_SEEDS, contrast, v3Css, v3Palettes } from "./palettes";

describe("UI overhaul palettes: WCAG AA", () => {
  for (const id of V3_PALETTES) {
    for (const theme of ["light", "dark"] as const) {
      it.each(V3_PAIRS.map((p) => [p.what, p]))(`${id} ${theme}: %s`, (_what, p) => {
        const t = v3Palettes[id][theme];
        expect(contrast(t[p.fg], t[p.bg])).toBeGreaterThanOrEqual(p.min);
      });
    }
  }

  it("keeps the brief's hexes where they already pass", () => {
    const s = v3Palettes["sunny-learn"].light;
    expect(s.primary).toBe(V3_SEEDS["sunny-learn"].primary);
    expect(s.accent).toBe("#FF8A00");
    expect(s.bg).toBe("#FFFBF2");
    expect(s.ink).toBe("#1B1F3B");
  });

  it("darkens Fresh Campus teal for buttons (the brief's teal is 3.03:1 with white)", () => {
    expect(contrast("#FFFFFF", "#0EA5A4")).toBeLessThan(4.5);
    expect(contrast(v3Palettes["fresh-campus"].light.primaryInk, v3Palettes["fresh-campus"].light.primary)).toBeGreaterThanOrEqual(4.5);
  });

  it("emits CSS variables for light and dark", () => {
    const css = v3Css("bold-scholar");
    expect(css).toContain("--primary-text:");
    expect(css).toContain('[data-theme="dark"]');
  });
});
