/**
 * Spec v2 banned list, rules 3 and 9, and the education-only scope, as a
 * machine check. Runs in CI over every source, content and doc file.
 *
 * "Counsellor" on its own is allowed: admission/fee counsellors are part of
 * the academy (decided 2026-12-06); counselling services are not.
 * "Psychology" on its own is allowed: BA/MA Psychology stay as ordinary
 * IGNOU programme listings (spec v2 §1).
 */
export interface Violation {
  rule: string;
  match: string;
}

const RULES: { rule: string; pattern: RegExp }[] = [
  { rule: "No guaranteed outcomes (rule 3)", pattern: /\b100\s*%\s*(pass|result|success|placement)/i },
  { rule: "No guaranteed outcomes (rule 3)", pattern: /\bguarantee(d|s)?\b/i },
  { rule: "No fake scarcity", pattern: /\b(limited seats|seats? (left|remaining)|hurry|last few seats|offer ends|people (are )?viewing)\b/i },
  { rule: "Dignity (rule 9)", pattern: /\b(drop-?outs?|failures?|losers?|weak students?|failed students?|last chance)\b/i },
  { rule: "Education only (scope)", pattern: /\b((career|marriage|family|couples?|psychological|personal) counsel\w*|counsell?ing (services?|centres?|sessions?)|therap\w*|psycholog(ist|ists|ical)\b|psychological centre|well-?being|mental health|parent initiative|exam[- ]anxiety|cure|diagnos\w*)/i },
  { rule: "No placeholder copy", pattern: /\blorem ipsum\b/i },
  { rule: "No generic urgency banners", pattern: /\badmissions? open\b/i },
];

/**
 * Superlatives (rule 3) are only allowed next to a verified number, which
 * the page renders from the files in /content. Source files must not hard-code them.
 */
const SUPERLATIVE = /\b(leading|best|no\.?\s*1|number one|top-ranked)\b/i;

/** Mark a line `copy-guard-allow` to state what we do NOT do, e.g. in a system prompt. */
export function checkCopy(text: string, opts: { superlatives?: boolean } = {}): Violation[] {
  const out: Violation[] = [];
  for (const line of text.split("\n")) {
    if (line.includes("copy-guard-allow")) continue;
    for (const { rule, pattern } of RULES) {
      const m = line.match(pattern);
      if (m) out.push({ rule, match: m[0] });
    }
    if (opts.superlatives) {
      const m = line.match(SUPERLATIVE);
      if (m) out.push({ rule: "Superlative without verified number (rule 3)", match: m[0] });
    }
  }
  return out;
}
