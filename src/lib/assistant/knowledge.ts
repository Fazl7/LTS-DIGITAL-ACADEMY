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
import { COORDINATOR, END_TO_END, METHOD, PROGRAMME_SLUGS, programmes } from "@/content/programmes";
import { rules } from "@/lib/checker/engine";
import { publishedArticles } from "@/content/articles";
import { ADDRESS, CLASS_HOURS, EMAIL, OFFICE_HOURS, UAE_ADDRESS, UAE_DISPLAY, WHATSAPP_DISPLAY } from "@/content/contact";
import { bodies, RELATIONSHIP } from "@/content/bodies";
import { getFees, getNotices, getResources } from "@/lib/trust";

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
      text: [
        p.summary[lang],
        `Run by ${p.provider[lang]}.`,
        ...p.whoFor.map((w) => w[lang]),
        `Courses: ${p.courses.map((c) => `${c.name[lang]} (${c.duration[lang]})`).join(", ")}.`,
        ...p.bodies.map((b) => RELATIONSHIP[bodies[b].relationship].body(bodies[b].short, lang)),
      ].join(" "),
      url: L(`/courses/${slug}`),
      checkedOn: null,
      sources: p.bodies.map((b) => bodies[b].official),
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
      url: L("/courses"),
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
  out.push({
    id: "contact",
    kind: "contact",
    title: lang === "ml" ? "ബന്ധപ്പെടാൻ" : "Contact",
    text:
      lang === "ml"
        ? `കേരള ഹെൽപ്‌ഡെസ്ക് (കോൾ, WhatsApp): ${WHATSAPP_DISPLAY}. UAE ഹെൽപ്‌ഡെസ്ക്: ${UAE_DISPLAY}. ഇമെയിൽ: ${EMAIL}. ഓഫീസ്: ${ADDRESS.ml}. ${OFFICE_HOURS.ml}.`
        : `Kerala helpdesk (call and WhatsApp): ${WHATSAPP_DISPLAY}. UAE helpdesk: ${UAE_DISPLAY}. Email: ${EMAIL}. Office: ${ADDRESS.en}. ${OFFICE_HOURS.en}.`,
    url: L("/contact"),
    checkedOn: null,
    sources: [],
  });
  const ml = lang === "ml";
  out.push({
    id: "fees",
    kind: "process",
    title: ml ? "ഫീസും പണമടയ്ക്കലും" : "Fees and payment",
    text: ml
      ? `കോഴ്സ്, ബോർഡ് അല്ലെങ്കിൽ യൂണിവേഴ്സിറ്റി, വിഷയങ്ങൾ എന്നിവ അനുസരിച്ച് ഫീസ് മാറും; അതിനാൽ തുക വെബ്സൈറ്റിൽ നൽകുന്നില്ല. ${WHATSAPP_DISPLAY} എന്ന നമ്പറിൽ കൗൺസിലറെ വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്താൽ മുഴുവൻ ഫീസും വിശദീകരിക്കും. UPI അല്ലെങ്കിൽ ബാങ്ക് ട്രാൻസ്ഫർ വഴി മാത്രം അടയ്ക്കാം.`
      : `Fees depend on the programme, board or university and subjects, so amounts are not listed on the website. Call or WhatsApp a counsellor on ${WHATSAPP_DISPLAY} for the full fee. Payment is by UPI or bank transfer only.`,
    url: L("/fees"),
    checkedOn: null,
    sources: [],
  });
  out.push({
    id: "timings",
    kind: "process",
    title: ml ? "ക്ലാസ് സമയം" : "Class timings",
    text: ml
      ? `${CLASS_HOURS.ml}. എല്ലാ കോഴ്സുകൾക്കും ഒരേ ആറ് ബാച്ചുകൾ. ഗൾഫ് സമയം വൈകിട്ട് 3:30 മുതൽ രാത്രി 9:30 വരെ; ഗൾഫിലുള്ള മിക്കവരും ഗൾഫ് സമയം 7:30–9:30 ബാച്ചുകളിൽ ചേരുകയോ റെക്കോർഡിങ്ങുകൾ കാണുകയോ ചെയ്യുന്നു. എല്ലാ ക്ലാസും റെക്കോർഡ് ചെയ്യും. കൗൺസിലർ വഴി ഏതു സമയത്തും ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യാം.`
      : `${CLASS_HOURS.en}. The same six batches for every programme. In Gulf time that is 3:30 to 9:30 PM; most Gulf learners join the 7:30 to 9:30 PM (Gulf time) batches or watch the recordings. Every class is recorded. A demo class can be booked any time through a counsellor.`,
    url: L("/how-we-teach"),
    checkedOn: null,
    sources: [],
  });
  out.push({
    id: "gulf",
    kind: "process",
    title: ml ? "ഗൾഫിൽ നിന്ന് പഠിക്കാം" : "Studying from the Gulf",
    text: ml
      ? `ക്ലാസുകൾ ഓൺലൈനായി, മലയാളത്തിൽ, റെക്കോർഡിങ്ങോടെ. UAE ഹെൽപ്‌ഡെസ്ക് (കോൾ, WhatsApp): ${UAE_DISPLAY}, ${UAE_ADDRESS.ml}.`
      : `Classes are online, in Malayalam, and recorded. UAE helpdesk (call and WhatsApp): ${UAE_DISPLAY}, ${UAE_ADDRESS.en}.`,
    url: L("/gulf-nri-admissions"),
    checkedOn: null,
    sources: [],
  });
  out.push({
    id: "coordinator",
    kind: "process",
    title: ml ? "കോർഡിനേറ്ററും മെന്ററും" : "Your coordinator and mentor",
    text: COORDINATOR.map((x) => x[lang]).join(" "),
    url: L("/how-we-teach"),
    checkedOn: null,
    sources: [],
  });
  out.push({
    id: "approvals",
    kind: "process",
    title: lang === "ml" ? "അംഗീകാരവും സാധുതയും" : "Approvals and validity",
    text: ml
      ? "BOSSE-യുടെയും ജാമിഅ ഉർദു, അലിഗഢിന്റെയും അംഗീകൃത പഠന കേന്ദ്രമാണ് ലിവ് ടു സ്മൈൽ. NIOS, IGNOU, ജെയിൻ ഓൺലൈൻ, സുഭാർതി യൂണിവേഴ്സിറ്റി, SNGOU, കാലിക്കറ്റ് സർവകലാശാല എന്നിവയ്ക്ക് സ്വതന്ത്ര പഠന സഹായ സ്ഥാപനമാണ്. ഓരോന്നിന്റെയും നില, ഔദ്യോഗിക ഉറവിടത്തോടെ, അംഗീകാര പേജിൽ."
      : "Live to Smile is an authorised study centre for BOSSE and Jamia Urdu, Aligarh, and an independent learner-support provider for NIOS, IGNOU, Jain Online, Subharti University, SNGOU and the University of Calicut. Each body's status, with its official source, is on the approvals page.",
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
  "10th": ["sslc", "secondary", "10", "tenth", "പത്താം", "10-ാം", "10ാം"],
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
