/**
 * The Mentor Assistant loop (spec v2 §7). Messages API with a short manual
 * tool loop: the site owns retrieval, the nine card tools and every guard,
 * so the loop stays in our code (D-015). Streams events to the browser.
 *
 * Modes:
 *  - "model": Claude answers, grounded in retrieved verified content.
 *  - "search": no API key, over the daily cost ceiling, or an API error.
 *    Retrieved pages and a mentor handover, no model call.
 */
import Anthropic from "@anthropic-ai/sdk";
import type { Lang } from "@/i18n/config";
import { buildCorpus, retrieve, type Chunk } from "./knowledge";
import { CANNED, checkInput, checkOutput, MAX_INPUT, MAX_TURNS } from "./guards";
import { overBudget, record } from "./budget";
import { SYSTEM_PROMPT, wrapTurn } from "./prompt";
import { runTool, TOOLS, type Card } from "./tools";
import { whatsappHrefFor } from "./links";

export const MODEL = process.env.ASSISTANT_MODEL || "claude-opus-5-5";
const MAX_TOOL_ROUNDS = 3;

export type AssistantEvent =
  | { t: "text"; v: string }
  | { t: "replace"; v: string }
  | { t: "card"; card: Card }
  | { t: "sources"; list: { title: string; url: string; checkedOn: string | null }[] }
  | { t: "done"; mode: "model" | "search" | "guard" };

export interface Turn {
  role: "user" | "assistant";
  text: string;
}

/**
 * Academy decision (2026-12-06): the help assistant is scripted. It answers
 * from the site's own checked content, uses no AI model and costs nothing
 * to run, and conversations are not stored. Model mode stays in the code
 * but only runs if someone deliberately sets ASSISTANT=model and a key.
 */
export const assistantEnabled = () => process.env.ASSISTANT === "model" && !!process.env.ANTHROPIC_API_KEY;

/** Clean client-sent history: roles alternate, text only, capped. */
export function cleanHistory(raw: unknown): Turn[] {
  if (!Array.isArray(raw)) return [];
  const out: Turn[] = [];
  for (const t of raw.slice(-MAX_TURNS)) {
    if (!t || typeof t !== "object") continue;
    const { role, text } = t as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof text !== "string" || !text.trim()) continue;
    if (out.length && out[out.length - 1].role === role) continue;
    out.push({ role, text: text.slice(0, role === "user" ? MAX_INPUT : 1200) });
  }
  while (out.length && out[0].role !== "user") out.shift();
  while (out.length && out[out.length - 1].role !== "assistant") out.pop();
  return out;
}

const sourcesOf = (cs: Chunk[]) => {
  const seen = new Set<string>();
  return cs.filter((c) => !seen.has(c.url) && seen.add(c.url)).slice(0, 3).map((c) => ({ title: c.title, url: c.url, checkedOn: c.checkedOn }));
};

export async function* searchAnswer(lang: Lang, message: string, lead?: string): AsyncGenerator<AssistantEvent> {
  const hits = retrieve(buildCorpus(lang), message, 4);
  const best = hits.find((c) => c.kind !== "programme");
  if (lead) yield { t: "text", v: lead };
  else if (best) yield { t: "text", v: `${best.title}: ${best.text}` };
  else yield { t: "text", v: hits.length ? CANNED[lang].found : CANNED[lang].unsure };
  for (const c of hits) {
    if (c.kind === "programme" && c.slug) yield { t: "card", card: runTool("showProgram", { slug: c.slug }, lang).card! };
  }
  if (hits.length) yield { t: "sources", list: sourcesOf(hits) };
  yield { t: "card", card: { type: "whatsapp", href: whatsappHrefFor(lang) } };
  yield { t: "done", mode: "search" };
}

let client: Anthropic | null = null;
const getClient = () => (client ??= new Anthropic({ maxRetries: 1, timeout: 45_000 }));

export async function* answer(lang: Lang, rawMessage: unknown, rawHistory: unknown, signal?: AbortSignal): AsyncGenerator<AssistantEvent> {
  const verdict = checkInput(rawMessage);
  if (verdict.kind !== "ok") {
    yield { t: "text", v: CANNED[lang][verdict.kind] };
    if (verdict.kind === "distress") yield { t: "card", card: { type: "whatsapp", href: whatsappHrefFor(lang) } };
    yield { t: "done", mode: "guard" };
    return;
  }
  const message = verdict.text;
  if (!assistantEnabled() || overBudget()) {
    yield* searchAnswer(lang, message);
    return;
  }

  const corpus = buildCorpus(lang);
  const hits = retrieve(corpus, message, 5);
  const history = cleanHistory(rawHistory);
  const messages: Anthropic.Beta.Messages.BetaMessageParam[] = [
    ...history.map((h) => ({ role: h.role, content: h.text })),
    { role: "user", content: wrapTurn(message, hits) },
  ];

  let shown = "";
  let cards = 0;
  try {
    for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
      const stream = getClient().beta.messages.stream(
        {
          model: MODEL,
          max_tokens: 2048, // hard cap: replies are short and cards carry detail (cost ceiling, G12)
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          output_config: { effort: "low" },
          system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
          tools: round < MAX_TOOL_ROUNDS ? TOOLS : [],
          messages,
        },
        { signal },
      );
      for await (const ev of stream) {
        if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") {
          shown += ev.delta.text;
          if (!checkOutput(shown).ok) {
            stream.abort();
            yield { t: "replace", v: CANNED[lang].replaced };
            yield { t: "card", card: { type: "handover", href: whatsappHrefFor(lang), reason: "guard" } };
            yield { t: "done", mode: "guard" };
            return;
          }
          yield { t: "text", v: ev.delta.text };
        }
      }
      const msg = await stream.finalMessage();
      record(msg.model ?? MODEL, msg.usage);

      if (msg.stop_reason === "refusal") {
        yield { t: "replace", v: CANNED[lang].unsure };
        yield { t: "card", card: { type: "handover", href: whatsappHrefFor(lang), reason: "refusal" } };
        break;
      }
      if (msg.stop_reason !== "tool_use") break;

      const results: Anthropic.Beta.Messages.BetaToolResultBlockParam[] = [];
      for (const block of msg.content) {
        if (block.type !== "tool_use") continue;
        const r = cards < 3 ? runTool(block.name, block.input, lang) : { card: null, result: "Card limit reached for this reply.", error: true };
        if (r.card) {
          cards++;
          yield { t: "card", card: r.card };
        }
        results.push({ type: "tool_result", tool_use_id: block.id, content: r.result, ...(r.error ? { is_error: true } : {}) });
      }
      messages.push({ role: "assistant", content: msg.content });
      messages.push({ role: "user", content: results });
      if (shown && !/\s$/.test(shown)) {
        shown += "\n\n";
        yield { t: "text", v: "\n\n" };
      }
    }
  } catch (err) {
    if (signal?.aborted) return;
    console.error("assistant:", err instanceof Anthropic.APIError ? `${err.status} ${err.name}` : (err as Error).name);
    yield* searchAnswer(lang, message, shown ? CANNED[lang].error : undefined);
    return;
  }
  if (hits.length) yield { t: "sources", list: sourcesOf(hits) };
  yield { t: "done", mode: "model" };
}
