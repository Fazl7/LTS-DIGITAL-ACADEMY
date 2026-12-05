import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { checkCopy } from "./copy-guard";
import { checkedOnLabel, publishable } from "./publish";
import { facts, mentors, programs, providers, stories } from "@/content/seed";

const REPO = join(__dirname, "..", "..", "..");

// Files that legitimately contain banned words: the guard itself, its tests,
// legacy URL slugs we answer with 410, the assistant's guard, prompt and
// safety tests (which name banned phrases to forbid them), and build output.
const SKIP = /node_modules|[\\/]\.next[\\/]|[\\/]\.git[\\/]|test-results|copy-guard\.ts|content\.test\.ts|live-urls\.txt|redirect-map\.json|package-lock\.json|lib[\\/]assistant[\\/](guards\.ts|prompt\.ts|assistant(\.live)?\.test\.ts)/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (SKIP.test(p)) return [];
    if (statSync(p).isDirectory()) return walk(p);
    return /\.(ts|tsx|json|md|css|txt|mjs|yml)$/.test(p) ? [p] : [];
  });
}

describe("copy guard", () => {
  it("catches the banned phrases", () => {
    expect(checkCopy("100% pass guaranteed!")).toHaveLength(2);
    expect(checkCopy("Only 3 seats left")).toHaveLength(1);
    expect(checkCopy("Courses for dropouts")).toHaveLength(1);
    expect(checkCopy("Free counselling session")).toHaveLength(1);
    expect(checkCopy("Our psychological centre")).toHaveLength(1);
    expect(checkCopy("Kerala's leading academy", { superlatives: true })).toHaveLength(1);
    expect(checkCopy("IGNOU MA Psychology (MAPC)")).toHaveLength(0);
    expect(checkCopy("Finish your Plus Two online with a mentor")).toHaveLength(0);
  });

  const files = walk(REPO);
  it("scans the whole repo", () => expect(files.length).toBeGreaterThan(30));

  it.each(files.map((f) => [relative(REPO, f)]))("%s is education-only, dignified and promise-free", (rel) => {
    const text = readFileSync(join(REPO, rel), "utf8");
    // Learner-facing source must not hard-code superlatives (rule 3).
    const superlatives = /^src[\\/](app|components|content[\\/]copy)/.test(rel);
    expect(checkCopy(text, { superlatives })).toEqual([]);
  });
});

describe("content provenance", () => {
  const all = [...facts, ...providers, ...programs, ...mentors, ...stories];

  it("every record has a source", () => {
    all.forEach((r) => expect(r.provenance.source.length).toBeGreaterThan(0));
  });

  it("draft records never publish", () => {
    expect(publishable(stories)).toEqual([]);
    expect(publishable(programs)).toEqual([]);
    expect(publishable(facts).length).toBe(facts.length);
  });

  it("no fee is shown without a verified, dated record", () => {
    programs.forEach((p) => {
      if (p.feeText) {
        expect(p.provenance.status).toBe("verified");
        expect(p.provenance.lastChecked).not.toBeNull();
      }
    });
  });

  it("no story publishes without consent", () => {
    stories.forEach((s) => {
      if (s.provenance.status === "verified") expect(s.consentOnFile).toBe(true);
    });
  });

  it("formats checked-on dates", () => {
    expect(checkedOnLabel({ lastChecked: "2026-12-05" })).toBe("Checked on 5 Dec 2026");
    expect(checkedOnLabel({ lastChecked: null })).toBe("Not yet checked");
  });
});
