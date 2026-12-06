/**
 * The nine Mentor Assistant tools (spec v2 §7). Each one turns into a card
 * the learner sees (a route, a fee, a resource, a booking), never into a
 * wall of text. Tools only read verified content; nothing is stored, and
 * none of them takes personal data.
 */
import { z } from "zod";
import type Anthropic from "@anthropic-ai/sdk";
import { localePath, type Lang } from "@/i18n/config";
import { PROGRAMME_SLUGS, programmes, type ProgrammeSlug } from "@/content/programmes";
import { getFees, getResources } from "@/lib/trust";
import { whatsappHrefFor } from "./links";

export type Card =
  | { type: "program"; slug: string; title: string; summary: string; url: string }
  | { type: "checker"; url: string }
  | { type: "fees"; slug: string; title: string; url: string; items: { label: string; total: number; checkedOn: string }[] }
  | { type: "resource"; title: string; url: string; page: string; checkedOn: string | null }
  | { type: "demo"; url: string; programme?: string }
  | { type: "compare"; a: Card & { type: "program" }; b: Card & { type: "program" } }
  | { type: "whatsapp"; href: string }
  | { type: "callback"; url: string }
  | { type: "handover"; href: string; reason: string };

const Slug = z.enum(PROGRAMME_SLUGS);
const slugSchema = { type: "string", enum: [...PROGRAMME_SLUGS], description: "Programme slug." } as const;
const obj = (properties: Record<string, unknown>, required: string[] = []) => ({ type: "object" as const, properties, required, additionalProperties: false });

export const TOOLS: Anthropic.Beta.Messages.BetaTool[] = [
  { name: "showProgram", description: "Show a programme card (summary and link to its page). Use when a learner asks about one programme.", input_schema: obj({ slug: slugSchema }, ["slug"]) },
  { name: "runChecker", description: "Show the find-your-route card (programmes by what you have finished). Use when the learner asks whether they can join or which route fits them.", input_schema: obj({}) },
  { name: "showFees", description: "Show verified fee cards for a programme, with their checked-on dates. If none are verified, the card says to ask a mentor. Never state a fee that this tool did not return.", input_schema: obj({ slug: slugSchema }, ["slug"]) },
  { name: "showResource", description: "Show a study resource card (TMA guides, previous papers, templates, guides, brochure). Pass words from the learner's request as the query.", input_schema: obj({ query: { type: "string", maxLength: 80 } }, ["query"]) },
  { name: "bookDemo", description: "Show the free demo class booking card (includes Gulf-friendly times). Optionally for a programme.", input_schema: obj({ slug: slugSchema }) },
  { name: "compareRoutes", description: "Show two programme cards side by side.", input_schema: obj({ a: slugSchema, b: slugSchema }, ["a", "b"]) },
  { name: "openWhatsApp", description: "Show a button to message a human mentor on WhatsApp.", input_schema: obj({}) },
  { name: "requestCallback", description: "Show the call-back request card. The learner fills in a name and WhatsApp number themselves on that form; never ask for them in chat.", input_schema: obj({}) },
  { name: "escalateToHuman", description: "Hand over to a human mentor when you are unsure, the content is not verified, or the learner asks for a person.", input_schema: obj({ reason: { type: "string", maxLength: 160 } }, ["reason"]) },
].map((t) => ({ ...t, strict: true, eager_input_streaming: true }));

const INPUTS = {
  showProgram: z.object({ slug: Slug }),
  runChecker: z.object({}),
  showFees: z.object({ slug: Slug }),
  showResource: z.object({ query: z.string().max(80) }),
  bookDemo: z.object({ slug: Slug.optional() }),
  compareRoutes: z.object({ a: Slug, b: Slug }),
  openWhatsApp: z.object({}),
  requestCallback: z.object({}),
  escalateToHuman: z.object({ reason: z.string().max(160) }),
} as const;
export type ToolName = keyof typeof INPUTS;

const programCard = (slug: ProgrammeSlug, lang: Lang): Card & { type: "program" } => ({
  type: "program",
  slug,
  title: programmes[slug].name[lang],
  summary: programmes[slug].summary[lang],
  url: localePath(lang, `/courses/${slug}`),
});

/** Runs a tool. Returns the card and the text the model sees as the result. */
export function runTool(name: string, rawInput: unknown, lang: Lang): { card: Card | null; result: string; error?: boolean } {
  if (!(name in INPUTS)) return { card: null, result: `Unknown tool ${name}.`, error: true };
  const parsed = INPUTS[name as ToolName].safeParse(rawInput ?? {});
  if (!parsed.success) return { card: null, result: "INVALID_INPUT: check the tool's schema and try again.", error: true };
  const L = (p: string) => localePath(lang, p);
  const input = parsed.data as Record<string, string | undefined>;

  switch (name as ToolName) {
    case "showProgram": {
      const c = programCard(input.slug as ProgrammeSlug, lang);
      return { card: c, result: `Card shown: ${c.title} (${c.url}).` };
    }
    case "runChecker":
      return { card: { type: "checker", url: L("/courses") }, result: "Route card shown." };
    case "showFees": {
      const slug = input.slug as ProgrammeSlug;
      const fees = getFees(slug);
      const card: Card = { type: "fees", slug, title: programmes[slug].name[lang], url: L("/fees"), items: fees.map((f) => ({ label: f.label[lang], total: f.total, checkedOn: f.lastChecked })) };
      return {
        card,
        result: fees.length
          ? `Verified fees shown: ${fees.map((f) => `${f.label.en} INR ${f.total} (checked on ${f.lastChecked})`).join("; ")}.`
          : "No verified fee is published for this programme. The card tells the learner to ask a mentor. Do not state any amount.",
      };
    }
    case "showResource": {
      const q = (input.query ?? "").toLowerCase();
      const all = getResources();
      const hit = all.find((r) => r.title.en.toLowerCase().includes(q) || r.title.ml.includes(q) || r.kind.includes(q)) ?? null;
      const card: Card = hit
        ? { type: "resource", title: hit.title[lang], url: hit.gated ? L("/resources#brochure") : hit.url, page: L("/resources"), checkedOn: hit.checkedOn }
        : { type: "resource", title: lang === "ml" ? "പഠന സഹായികൾ" : "Resources", url: L("/resources"), page: L("/resources"), checkedOn: null };
      return { card, result: hit ? `Resource card shown: ${hit.title.en} (checked on ${hit.checkedOn}).` : "No matching resource is published; the card links to the resources page." };
    }
    case "bookDemo":
      return { card: { type: "demo", url: L(`/free-demo-class${input.slug ? `?programme=${input.slug}` : ""}`), programme: input.slug }, result: "Demo booking card shown." };
    case "compareRoutes": {
      const a = programCard(input.a as ProgrammeSlug, lang);
      const b = programCard(input.b as ProgrammeSlug, lang);
      return { card: { type: "compare", a, b }, result: `Comparison shown: ${a.title} and ${b.title}.` };
    }
    case "openWhatsApp":
      return { card: { type: "whatsapp", href: whatsappHrefFor(lang) }, result: "WhatsApp button shown." };
    case "requestCallback":
      return { card: { type: "callback", url: L("/contact#callback") }, result: "Call-back card shown. Do not ask for the name or number in chat." };
    case "escalateToHuman":
      return { card: { type: "handover", href: whatsappHrefFor(lang), reason: input.reason ?? "" }, result: "Handover card shown." };
  }
}
