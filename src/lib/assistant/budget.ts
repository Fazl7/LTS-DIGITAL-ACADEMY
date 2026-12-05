/**
 * Cost ceiling (spec v2 §7, gap G12). Spend is estimated from each
 * response's usage and the model's list price, summed per UTC day. Over
 * the ceiling, the assistant degrades to search and FAQ (no model calls).
 * The ceiling is ASSISTANT_DAILY_USD (default 2, a placeholder until the
 * team sets the budget in G12). In-process; one server instance assumed.
 */
export const PRICES: Record<string, { in: number; out: number; cacheRead: number; cacheWrite: number }> = {
  // USD per million tokens (Claude API list prices, cached 2026-11-03).
  "claude-opus-5-5": { in: 4, out: 20, cacheRead: 0.2, cacheWrite: 5 },
  "claude-sonnet-5-5": { in: 2, out: 10, cacheRead: 0.1, cacheWrite: 2.5 },
  "claude-haiku-5-5": { in: 0.1, out: 0.5, cacheRead: 0.01, cacheWrite: 0.125 },
};

export interface UsageLike {
  input_tokens: number;
  output_tokens: number;
  cache_read_input_tokens?: number | null;
  cache_creation_input_tokens?: number | null;
}

export function costUsd(model: string, u: UsageLike): number {
  const p = PRICES[model] ?? PRICES["claude-opus-5-5"];
  return (u.input_tokens * p.in + u.output_tokens * p.out + (u.cache_read_input_tokens ?? 0) * p.cacheRead + (u.cache_creation_input_tokens ?? 0) * p.cacheWrite) / 1e6;
}

const day = () => new Date().toISOString().slice(0, 10);
let state = { day: day(), usd: 0, calls: 0 };

export const dailyCeiling = () => {
  const n = Number(process.env.ASSISTANT_DAILY_USD ?? "2");
  return Number.isFinite(n) && n >= 0 ? n : 2;
};

function roll() {
  if (state.day !== day()) state = { day: day(), usd: 0, calls: 0 };
}

export function overBudget(): boolean {
  roll();
  return state.usd >= dailyCeiling();
}

export function record(model: string, u: UsageLike): number {
  roll();
  const c = costUsd(model, u);
  state.usd += c;
  state.calls += 1;
  return c;
}

export const spendToday = () => (roll(), { ...state, ceiling: dailyCeiling() });

/** Test hook. */
export function _setSpend(usd: number) {
  roll();
  state.usd = usd;
}
