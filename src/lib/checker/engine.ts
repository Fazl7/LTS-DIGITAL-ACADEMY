/**
 * Eligibility and credit-transfer checker engine (spec §8).
 *
 * Pure and deterministic. All board rules, routes and copy live in the
 * versioned JSON (src/content/checker/rules.v*.json) so a mentor can update
 * them without touching code. The engine only matches answers against the
 * ordered decision table: the first decision whose conditions all match wins.
 */
import { z } from "zod";
import rulesJson from "@/content/checker/rules.v1.json";

export type Lang = "en" | "ml";

export const LAST = ["below-8", "8", "10-pending", "10", "12-pending", "12", "degree", "unsure"] as const;
export const PENDING = ["1", "2", "3", "4+", "unsure"] as const;
export const BOARD = ["kerala", "cbse", "other", "unsure"] as const;
export const ATTEMPTED = ["this-year", "within-5", "older"] as const;
export const GOAL = ["job", "govt-exam", "promotion", "pride", "gulf", "further-study"] as const;
export const MODE = ["evening", "weekend", "gulf-time", "recorded-first"] as const;

export const Answers = z.object({
  last: z.enum(LAST).optional(),
  pending: z.enum(PENDING).optional(),
  board: z.enum(BOARD).optional(),
  attempted: z.enum(ATTEMPTED).optional(),
  goal: z.enum(GOAL).optional(),
  mode: z.enum(MODE).optional(),
});
export type Answers = z.infer<typeof Answers>;
type AnswerKey = keyof Answers;

const L10n = z.object({ en: z.string().min(1), ml: z.string().min(1) });

const RulesFile = z.object({
  version: z.string(),
  status: z.enum(["draft", "verified"]),
  lastChecked: z.iso.date(),
  reviewNote: z.string(),
  facts: z.record(
    z.string(),
    z.object({
      value: z.number().nullable(),
      text: z.string(),
      /** Malayalam draft (G18 native review). */
      textMl: z.string().optional(),
      sources: z.array(z.url()).min(1),
      conflict: z.string().optional(),
    }),
  ),
  milestones: z.record(z.string(), L10n),
  routes: z.record(
    z.string(),
    z.object({
      name: L10n,
      offeredByAcademy: z.boolean(),
      programSlug: z.string().optional(),
      milestones: z.array(z.string()).min(2),
    }),
  ),
  reasons: z.record(z.string(), L10n.extend({ fact: z.string().nullable() })),
  cautions: z.record(z.string(), L10n),
  decisions: z.array(
    z.object({
      id: z.string(),
      when: z.partialRecord(z.enum(["last", "pending", "board", "attempted", "goal", "mode"]), z.array(z.string()).min(1)),
      route: z.string(),
      reasons: z.array(z.string()).min(1),
      alternatives: z.array(z.string()).optional(),
    }),
  ),
  goalCautions: z.record(z.string(), z.array(z.string())),
});
export type RulesFile = z.infer<typeof RulesFile>;

/** Parsed at import, so a broken rules file fails the build, not a learner. */
export const rules: RulesFile = RulesFile.parse(rulesJson);

/** Step 2 (subjects not yet cleared) only applies to these starting points. */
export function needsPendingStep(last: Answers["last"]): boolean {
  return last === "10-pending" || last === "12-pending";
}

/** Has the learner answered enough of step 2 for a recommendation? */
export function step2Complete(a: Answers): boolean {
  if (!a.last) return false;
  if (!needsPendingStep(a.last)) return true;
  return Boolean(a.pending && a.board && a.attempted);
}

export interface Milestone {
  id: string;
  label: string;
}

export interface RouteView {
  id: string;
  name: string;
  offeredByAcademy: boolean;
  programSlug?: string;
  milestones: Milestone[];
}

export interface Recommendation {
  decisionId: string;
  route: RouteView;
  alternatives: RouteView[];
  reasons: { text: string; sources: string[] }[];
  cautions: string[];
  /** True when the best route is not something the academy sells (spec §8). */
  cheaperOrFasterElsewhere: boolean;
  rulesVersion: string;
  rulesStatus: "draft" | "verified";
  lastChecked: string;
}

function matches(when: RulesFile["decisions"][number]["when"], a: Answers): boolean {
  return (Object.entries(when) as [AnswerKey, string[]][]).every(([key, allowed]) => {
    const v = a[key];
    return v !== undefined && allowed.includes(v);
  });
}

export function routeView(id: string, lang: Lang): RouteView {
  const r = rules.routes[id];
  if (!r) throw new Error(`Unknown route "${id}" in rules ${rules.version}`);
  return {
    id,
    name: r.name[lang],
    offeredByAcademy: r.offeredByAcademy,
    programSlug: r.programSlug,
    milestones: r.milestones.map((m) => {
      const label = rules.milestones[m];
      if (!label) throw new Error(`Unknown milestone "${m}"`);
      return { id: m, label: label[lang] };
    }),
  };
}

export function recommend(answers: Answers, lang: Lang = "en"): Recommendation | null {
  const a = Answers.parse(answers);
  if (!a.last || !step2Complete(a)) return null;

  const decision = rules.decisions.find((d) => matches(d.when, a));
  if (!decision) return null;

  const route = routeView(decision.route, lang);
  const cautionIds = ["rules-change", ...(a.goal ? rules.goalCautions[a.goal] ?? [] : [])];

  return {
    decisionId: decision.id,
    route,
    alternatives: (decision.alternatives ?? []).map((id) => routeView(id, lang)),
    reasons: decision.reasons.map((id) => {
      const r = rules.reasons[id];
      return { text: r[lang], sources: r.fact ? rules.facts[r.fact].sources : [] };
    }),
    cautions: cautionIds.map((id) => rules.cautions[id][lang]),
    cheaperOrFasterElsewhere: !route.offeredByAcademy && decision.route !== "talk-first",
    rulesVersion: rules.version,
    rulesStatus: rules.status,
    lastChecked: rules.lastChecked,
  };
}

/** Read answers from URL search params (no-JS form submissions use GET). */
export function answersFromParams(params: Record<string, string | string[] | undefined>): Answers {
  const pick = (k: string) => {
    const v = params[k];
    return typeof v === "string" ? v : undefined;
  };
  const out: Answers = {};
  const keys: AnswerKey[] = ["last", "pending", "board", "attempted", "goal", "mode"];
  for (const k of keys) {
    const parsed = Answers.shape[k].safeParse(pick(k));
    if (parsed.success && parsed.data !== undefined) (out as Record<string, string>)[k] = parsed.data;
  }
  return out;
}
