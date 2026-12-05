/**
 * The Mentor Assistant's knowledge (spec v2 §7): only verified, public
 * content. Each chunk carries its source page and, where it states a rule,
 * fee or date, the date it was checked. Nothing here is invented: chunks are
 * built from the same modules the pages render.
 *
 * Retrieval is a small keyword scorer (no embeddings, no external service):
 * the corpus is a few hundred chunks, and it must also work with no API key
 * (search mode, the cost-ceiling fallback).
 */
import { localePath, type Lang } from "@/i18n/config";
import { END_TO_END, METHOD, PROGRAMME_SLUGS, programmes } from "@/content/programmes";
import { rules } from "@/lib/checker/engine";
import { publishedArticles } from "@/content/articles";
import { WHATSAPP_DISPLAY } from "@/content/contact";
import { getFees, getHours, getNotices, getResources } from "@/lib/trust";

export type ChunkKind = "programme" | "rule" | "fee" | "resource" | "notice" | "article" | "process" | "contact";

export interface Chunk {
  id: string;
  kind: ChunkKind;
  title: string;
  text: string;
  /** Site page that shows this content (language-specific). */
  url: string;
  /** Date checked, for rules, fees, dates and resources. */
  checkedOn: string | null;
  /** Official sources behind the fact, when there are any. */
  sources: string[];
  /** Programme slug, for showProgram/showFees. */
  slug?: string;
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function buildCorpus(lang: Lang): Chunk[] {
  const L = (p: string) => localePath(lang, p);
  const out: Chunk[] = [];

  for (const slug of PROGRAMME_SLUGS) {
    const p = programmes[slug];
    out.push({
      id: `programme:${slug}`,
      kind: "programme",
      slug,
      title: p.name[lang],
      text: [p.summary[lang], `Run by ${p.provider[lang]}.`, ...p.whoFor.map((w) => w[lang])].join(" "),
      url: L(`/courses/${slug}`),
      checkedOn: null,
      sources: p.official,
    });
  }

  // Sourced checker rules. Draft status is stated so the model hedges.
  for (const [key, f] of Object.entries(rules.facts)) {
    const text = (lang === "ml" && f.textMl) || f.text;
    out.push({
      id: `rule:${key}`,
      kind: "rule",
      title: key,
      text: `${text}${f.conflict ? ` Note: ${f.conflict}` : ""}${rules.status === "draft" ? " (Rule awaiting mentor sign-off: confirm with a mentor.)" : ""}`,
      url: L("/eligibility-checker"),
      checkedOn: rules.lastChecked,
      sources: f.sources,
    });
  }

  // Fees: only complete fee files from content/fees/, each with its checked date.
  for (const fee of getFees()) {
    const inst = fee.instalments.length ? ` Instalments: ${fee.instalments.map((i) => `${inr(i.amount)} (${i.label[lang]})`).join(", ")}.` : "";
    out.push({
      id: `fee:${fee.programmeSlug}:${fee.label.en}`,
      kind: "fee",
      slug: fee.programmeSlug,
      title: fee.label[lang],
      text: `Total ${inr(fee.total)}. Includes: ${fee.includes.map((x) => x[lang]).join(", ") || "not stated"}. Excludes: ${fee.excludes.map((x) => x[lang]).join(", ") || "not stated"}.${inst}`,
      url: L("/fees"),
      checkedOn: fee.lastChecked,
      sources: [fee.source],
    });
  }

  for (const r of getResources()) {
    out.push({ id: `resource:${r.id}`, kind: "resource", title: r.title[lang], text: `${r.kind} resource.`, url: L("/resources"), checkedOn: r.checkedOn, sources: [r.source] });
  }
  for (const n of getNotices()) {
    out.push({ id: `notice:${n.id}`, kind: "notice", title: n.title[lang], text: `${n.board}${n.date ? `, date ${n.date}` : ""}.`, url: L("/notifications"), checkedOn: n.checkedOn, sources: [n.officialUrl] });
  }
  for (const a of publishedArticles()) {
    out.push({
      id: `article:${a.slug}`,
      kind: "article",
      title: a.title[lang],
      text: [a.summary[lang], ...a.body.map((b) => b.p)].join(" "),
      url: L(`/blog/${a.slug}`),
      checkedOn: a.lastChecked,
      sources: a.sources,
    });
  }

  out.push({
    id: "process:end-to-end",
    kind: "process",
    title: lang === "ml" ? "അഡ്മിഷൻ മുതൽ റിസൾട്ട് വരെ" : "From admission to result",
    text: END_TO_END.map((s) => `${s.title[lang]}: ${s.body[lang]}`).join(" "),
    url: L("/how-we-teach"),
    checkedOn: null,
    sources: [],
  });
  out.push({
    id: "process:method",
    kind: "process",
    title: lang === "ml" ? "ഞങ്ങൾ പഠിപ്പിക്കുന്ന രീതി" : "How we teach",
    text: METHOD.map((s) => `${s.title[lang]}: ${s.body[lang]}`).join(" "),
    url: L("/how-we-teach"),
    checkedOn: null,
    sources: [],
  });
  const hours = getHours();
  out.push({
    id: "contact",
    kind: "contact",
    title: lang === "ml" ? "ബന്ധപ്പെടാൻ" : "Contact",
    text: `WhatsApp ${WHATSAPP_DISPLAY}. Based in Udma, Kasaragod, Kerala.${hours.length ? ` Help-desk hours (IST): ${hours.map((h) => `day ${h.day} ${h.open}-${h.close}`).join("; ")}.` : " Help-desk hours are not published yet."}`,
    url: L("/contact"),
    checkedOn: null,
    sources: [],
  });
  out.push({
    id: "approvals",
    kind: "process",
    title: lang === "ml" ? "അംഗീകാരവും സാധുതയും" : "Approvals and validity",
    text: "Approval and recognition wording for each board and university is shown only on the approvals page, exactly as the official documents say. A mentor can show the official documents.",
    url: L("/approvals-validity"),
    checkedOn: null,
    sources: [],
  });
  return out;
}

/* ---------------- retrieval ---------------- */

const STOP = new Set("a an the is are am i me my you your we our to of in on for and or what how can do does with it this that be will at from by as which who when where".split(" "));
export const tokens = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFC")
    .split(/[^\p{L}\p{M}\p{N}+]+/u)
    .filter((t) => t.length > 1 && !STOP.has(t));

/** Synonyms learners actually type (English, Manglish, Malayalam). */
const SYN: Record<string, string[]> = {
  "10th": ["sslc", "secondary", "10", "tenth", "പത്താം", "10-ാം"],
  "plus": ["+2", "12th", "higher", "senior", "പ്ലസ്"],
  fee: ["fees", "cost", "price", "rate", "ഫീസ്", "emi", "instalment"],
  degree: ["ba", "bcom", "ma", "mba", "ug", "pg", "ഡിഗ്രി"],
  gulf: ["uae", "dubai", "saudi", "qatar", "oman", "kuwait", "bahrain", "nri", "ഗൾഫ്"],
};
function expand(ts: string[]): string[] {
  const out = new Set(ts);
  for (const t of ts) for (const [k, vs] of Object.entries(SYN)) if (t === k || vs.includes(t)) [k, ...vs].forEach((x) => out.add(x));
  return [...out];
}

export function retrieve(corpus: Chunk[], query: string, k = 5): Chunk[] {
  const q = expand(tokens(query));
  if (!q.length) return [];
  const scored = corpus.map((c) => {
    const title = tokens(c.title);
    const body = tokens(c.text);
    let s = 0;
    for (const t of q) {
      if (title.some((x) => x === t || x.startsWith(t))) s += 3;
      s += body.filter((x) => x === t).length;
    }
    return { c, s };
  });
  return scored
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, k)
    .map((x) => x.c);
}
