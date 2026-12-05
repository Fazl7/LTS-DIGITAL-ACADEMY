import { describe, expect, it } from "vitest";
import {
  ATTEMPTED,
  BOARD,
  LAST,
  PENDING,
  answersFromParams,
  recommend,
  rules,
  type Answers,
} from "./engine";

describe("rules file", () => {
  it("references only routes, reasons, milestones and cautions that exist", () => {
    for (const d of rules.decisions) {
      expect(rules.routes[d.route], d.id).toBeDefined();
      d.reasons.forEach((r) => expect(rules.reasons[r], `${d.id}:${r}`).toBeDefined());
      d.alternatives?.forEach((r) => expect(rules.routes[r], `${d.id}:${r}`).toBeDefined());
    }
    for (const r of Object.values(rules.routes)) {
      r.milestones.forEach((m) => expect(rules.milestones[m], m).toBeDefined());
    }
    for (const r of Object.values(rules.reasons)) {
      if (r.fact) expect(rules.facts[r.fact], r.fact).toBeDefined();
    }
    for (const ids of Object.values(rules.goalCautions)) {
      ids.forEach((c) => expect(rules.cautions[c], c).toBeDefined());
    }
  });

  it("stays draft until a human verifies it", () => {
    // Flip this expectation in the same commit a mentor signs the rules off.
    expect(rules.status).toBe("draft");
  });
});

describe("recommend()", () => {
  it("returns null until step 1 is answered", () => {
    expect(recommend({})).toBeNull();
  });

  it("waits for all of step 2 when subjects are pending", () => {
    expect(recommend({ last: "10-pending" })).toBeNull();
    expect(recommend({ last: "10-pending", pending: "2", board: "cbse" })).toBeNull();
  });

  it("gives every possible step-1/step-2 combination an answer", () => {
    for (const last of LAST) {
      const combos: Answers[] =
        last === "10-pending" || last === "12-pending"
          ? PENDING.flatMap((pending) =>
              BOARD.flatMap((board) => ATTEMPTED.map((attempted) => ({ last, pending, board, attempted }))),
            )
          : [{ last }];
      for (const a of combos) {
        const r = recommend(a);
        expect(r, JSON.stringify(a)).not.toBeNull();
      }
    }
  });

  it("always reminds the learner that a mentor will confirm (no promises)", () => {
    for (const last of LAST) {
      const a: Answers = { last, pending: "1", board: "other", attempted: "older" };
      expect(recommend(a)!.cautions[0]).toMatch(/mentor will confirm/i);
    }
  });

  it("is honest when the Kerala SAY exam is cheaper or faster than our own course", () => {
    const r = recommend({ last: "10-pending", pending: "2", board: "kerala", attempted: "this-year" })!;
    expect(r.route.id).toBe("kerala-sslc-say");
    expect(r.cheaperOrFasterElsewhere).toBe(true);
    expect(r.alternatives.map((x) => x.id)).toContain("nios-secondary-toc");
  });

  it("does not suggest SSLC SAY beyond its 3-subject limit", () => {
    const r = recommend({ last: "10-pending", pending: "4+", board: "kerala", attempted: "this-year" })!;
    expect(r.route.id).toBe("nios-secondary-toc");
  });

  it("offers credit transfer for recent attempts at other boards", () => {
    const r = recommend({ last: "12-pending", pending: "2", board: "cbse", attempted: "within-5" })!;
    expect(r.route.id).toBe("nios-senior-secondary-toc");
    expect(r.route.milestones.map((m) => m.id)).toContain("toc");
    expect(r.reasons[0].sources.length).toBeGreaterThan(0);
  });

  it("does not promise credit transfer for older attempts", () => {
    const r = recommend({ last: "10-pending", pending: "1", board: "kerala", attempted: "older" })!;
    expect(r.route.id).toBe("nios-secondary");
    expect(r.route.milestones.map((m) => m.id)).not.toContain("toc");
  });

  it("routes uncertainty to a human instead of guessing", () => {
    expect(recommend({ last: "unsure" })!.route.id).toBe("talk-first");
  });

  it("adds recognition and attestation cautions for government and Gulf goals", () => {
    expect(recommend({ last: "12", goal: "govt-exam" })!.cautions.join(" ")).toMatch(/Approvals page/);
    expect(recommend({ last: "12", goal: "gulf" })!.cautions.join(" ")).toMatch(/attestation/);
  });

  it("speaks Malayalam when asked", () => {
    const r = recommend({ last: "10" }, "ml")!;
    expect(r.route.name).toMatch(/[ഀ-ൿ]/);
    expect(r.route.milestones[0].label).toMatch(/[ഀ-ൿ]/);
  });

  it("carries the rules version and check date into every answer", () => {
    const r = recommend({ last: "8" })!;
    expect(r.rulesVersion).toBe(rules.version);
    expect(r.lastChecked).toBe(rules.lastChecked);
  });
});

describe("answersFromParams()", () => {
  it("keeps valid answers and drops anything else", () => {
    expect(answersFromParams({ last: "10", pending: "lots", board: ["kerala", "cbse"], x: "y" })).toEqual({
      last: "10",
    });
  });
});
