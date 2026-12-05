import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MIN, PAIRS, PALETTES, contrast, palettes } from "./palettes";

describe.each(PALETTES)("%s", (id) => {
  describe.each(["light", "dark"] as const)("%s", (mode) => {
    const t = palettes[id][mode];
    it.each(PAIRS.map((p) => [`${p.what} (${p.fg} on ${p.bg})`, p] as const))("%s meets AA", (_, p) => {
      expect(contrast(t[p.fg], t[p.bg])).toBeGreaterThanOrEqual(MIN[p.need]);
    });
  });

  it("dark mode is designed, not pure black", () => {
    expect(palettes[id].dark.bg.toUpperCase()).not.toBe("#000000");
    expect(palettes[id].dark.surface).not.toBe(palettes[id].dark.bg);
  });
});

it("contrast() matches known values", () => {
  expect(contrast("#000000", "#FFFFFF")).toBeCloseTo(21, 0);
  expect(contrast("#777777", "#FFFFFF")).toBeCloseTo(4.48, 1);
});

/** Spec v2 §4 rule 3: tokens only, no hard-coded hex in components. */
describe("no hard-coded colours in components", () => {
  const root = join(__dirname, "..");
  const walk = (d: string): string[] =>
    readdirSync(d).flatMap((n) => {
      const p = join(d, n);
      return statSync(p).isDirectory() ? walk(p) : /\.(tsx|css)$/.test(p) ? [p] : [];
    });
  const files = [...walk(join(root, "components")), ...walk(join(root, "app"))].filter(
    // Allowed: the favicon SVG and prototype-only tooling bars.
    (f) => !/icon\.svg|colour-lab|ReviewBar/.test(f),
  );
  it.each(files.map((f) => [f.replace(root, "src")]))("%s", (rel) => {
    const text = readFileSync(join(root, rel.replace(/^src/, "")), "utf8")
      .split("\n")
      .filter((l) => !l.includes("hex-allowed"))
      .join("\n");
    expect(text.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) ?? []).toEqual([]);
  });
});
