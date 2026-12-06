import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import map from "./redirect-map.json";
import { GONE_PATHS, legacyRedirects } from "./index";

const live = readFileSync(join(__dirname, "live-urls.txt"), "utf8").trim().split(/\r?\n/);
// The 28 routes in the IA (spec v2 §8, plus BOSSE/Jamia and SNGOU/Calicut). A redirect may only point at one of these.
const IA = new Set([
  "/", "/about", "/our-team", "/how-we-teach", "/results-reviews", "/virtual-campus", "/contact", "/courses", "/fees",
  "/courses/nios-10th-secondary", "/courses/nios-plus-two", "/courses/ignou-programs",
  "/courses/jain-university-online", "/courses/subharti-university-online",
  "/courses/bosse-jamia-urdu", "/courses/sngou-calicut-programs",
  "/free-demo-class", "/resources", "/notifications", "/student-portal",
  "/gulf-nri-admissions", "/kerala-centers", "/partners", "/blog", "/approvals-validity",
  "/privacy-policy", "/terms", "/refund-policy",
]);

describe("legacy URL map (spec §12, phase 1)", () => {
  it("maps every live URL exactly once", () => {
    const froms = map.entries.map((e) => e.from);
    expect(new Set(froms).size).toBe(froms.length);
    expect([...froms].sort()).toEqual([...live].sort());
  });

  it("only redirects into the new information architecture", () => {
    for (const e of map.entries.filter((e) => e.action === "redirect")) {
      expect(IA.has(e.to!), `${e.from} -> ${e.to}`).toBe(true);
    }
  });

  it("has exactly 28 IA routes", () => expect(IA.size).toBe(28));

  it("leaves nothing waiting for review", () => {
    expect(map.entries.filter((e) => e.action === "review")).toEqual([]);
  });

  it("answers out-of-scope pages with 410, never a redirect into academy pages (spec v2 §1)", () => {
    for (const e of map.entries.filter((e) => /article|enneagram|couple|career-interest|consultancy|services|lessons/.test(e.from))) {
      expect(e.action, e.from).toBe("gone");
      expect(GONE_PATHS.has(e.from.replace(/\/$/, ""))).toBe(true);
    }
  });

  it("emits permanent redirects without trailing-slash loops", () => {
    for (const r of legacyRedirects()) {
      expect(r.permanent).toBe(true);
      expect(r.source).not.toBe(r.destination);
    }
  });
});

import { STATIC_ROUTES } from "../src/content/routes";

describe("redirect targets", () => {
  it("every 301 lands on a page that exists in the new site", () => {
    const pages = new Set<string>(STATIC_ROUTES);
    const missing = legacyRedirects().filter((r) => !pages.has(r.destination.split("#")[0].split("?")[0]));
    expect(missing).toEqual([]);
  });
});
