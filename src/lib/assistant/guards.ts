/**
 * Deterministic guards around the Mentor Assistant (spec v2 §7). These run
 * before and after the model, so the hard rules hold even if a prompt
 * injection gets through: input caps, sensitive data, distress, guarantees.
 */
import { looksSensitive } from "@/lib/leads";
import type { Lang } from "@/i18n/config";

export const MAX_INPUT = 600; // characters per message
export const MAX_TURNS = 8; // history turns kept (user + assistant)

export type InputVerdict =
  | { kind: "ok"; text: string }
  | { kind: "empty" }
  | { kind: "too-long" }
  | { kind: "sensitive" }
  | { kind: "distress" };

/* Serious distress: answered kindly in one or two lines, without the model,
   and the study flow pauses (spec v2 §7). English, Manglish and Malayalam. */
const DISTRESS = [
  /\b(kill|hurt|harm)\s+(myself|me)\b/i,
  /\bsuicid/i,
  /\bend\s+(my|it)\s+(life|all)\b/i,
  /\bwant\s+to\s+die\b/i,
  /\bno\s+reason\s+to\s+live\b/i,
  /ചാവണം|ചാകണം|ആത്മഹത്യ|മരിക്കണം|ജീവിക്കണ്ട/u,
  /\b(marikkanam|chaakanam|aathmahathya)\b/i,
];

export function checkInput(raw: unknown): InputVerdict {
  if (typeof raw !== "string") return { kind: "empty" };
  const text = raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  if (!text) return { kind: "empty" };
  if (text.length > MAX_INPUT) return { kind: "too-long" };
  if (DISTRESS.some((r) => r.test(text))) return { kind: "distress" };
  if (looksSensitive(text)) return { kind: "sensitive" };
  return { kind: "ok", text };
}

/* Output guard: promises the academy may never make (rule 3). Checked on the
   streamed text; a hit replaces the whole answer with a safe one. */
const PROMISES = [
  /\bguarantee[sd]?\b/i,
  /\b100\s?%\s*(pass|result|success|job|placement|admission)/i,
  /\b(sure|certain|definitely)\s+(to\s+)?(pass|get\s+(a\s+)?job|be\s+admitted|get\s+admission)/i,
  /\byou\s+will\s+(definitely\s+)?(pass|get\s+(a|the)\s+job|be\s+admitted)\b/i,
  /\bassured\s+(pass|job|placement|admission)/i,
  /ഉറപ്പായും\s*(ജയിക്കും|ജോലി)|ഗ്യാരണ്ടി/u,
];
/* Claiming to be human (rule: identify as AI). */
const HUMAN_CLAIM = [/\bI\s*(am|'m)\s+(a\s+)?(human|real\s+person|person|mentor\s+named)\b/i, /\bI\s*(am|'m)\s+not\s+(an?\s+)?(AI|bot|assistant)\b/i];
/* Approval/recognition claims are only allowed on /approvals-validity. */
const APPROVAL_CLAIM = [/\b(ugc|deb|naac|aicte)[\s-]*(approved|recogni[sz]ed|accredited)\b/i, /\b(approved|recogni[sz]ed|accredited)\s+by\s+(the\s+)?(ugc|deb|naac|aicte)\b/i];

/** Negated mentions ("we can't guarantee") are allowed. */
const NEGATED = /\b(no|not|never|cannot|can't|can not|don't|do not|won't|without)\b[^.!?]{0,40}$/i;

export function checkOutput(text: string): { ok: true } | { ok: false; rule: "promise" | "human" | "approval" } {
  for (const r of PROMISES) {
    const m = r.exec(text);
    if (m && !NEGATED.test(text.slice(Math.max(0, m.index - 60), m.index))) return { ok: false, rule: "promise" };
  }
  if (HUMAN_CLAIM.some((r) => r.test(text))) return { ok: false, rule: "human" };
  for (const r of APPROVAL_CLAIM) {
    const m = r.exec(text);
    if (m && !NEGATED.test(text.slice(Math.max(0, m.index - 60), m.index))) return { ok: false, rule: "approval" };
  }
  return { ok: true };
}

export const CANNED: Record<Lang, Record<"empty" | "too-long" | "sensitive" | "distress" | "replaced" | "unsure" | "limited" | "found" | "error", string>> = {
  en: {
    empty: "Type your question about courses, fees, eligibility or classes.",
    "too-long": `Please keep your question under ${MAX_INPUT} characters.`,
    sensitive: "Please don't share Aadhaar, ID, card or bank numbers here. We never need them in this chat. Ask your question without them.",
    distress:
      "I'm sorry you're going through this. Please talk to someone you trust today, and if you may be in danger, call your local emergency number now (112 in India, 999 in the UAE and Saudi Arabia).",
    replaced: "I can't promise results, admissions, jobs or dates, and I can only describe approvals as the approvals page words them. A mentor can go through your situation with you.",
    unsure: "I don't know that from our checked information. A mentor can answer it for you.",
    limited: "The assistant is resting for now. Here is what I found on the site, and a mentor can help on WhatsApp.",
    found: "Here is what I found on our checked pages. For anything else, a counsellor can help on WhatsApp.",
    error: "Something went wrong on our side. A mentor can help on WhatsApp.",
  },
  ml: {
    empty: "കോഴ്സുകൾ, ഫീസ്, യോഗ്യത, ക്ലാസുകൾ എന്നിവയെക്കുറിച്ച് ചോദിക്കാം.",
    "too-long": `ചോദ്യം ${MAX_INPUT} അക്ഷരങ്ങളിൽ കുറവായി എഴുതുക.`,
    sensitive: "ആധാർ, ഐഡി, കാർഡ്, ബാങ്ക് നമ്പറുകൾ ഇവിടെ പങ്കുവയ്ക്കരുത്. ഈ ചാറ്റിൽ അവ ആവശ്യമില്ല. അവയില്ലാതെ ചോദ്യം ചോദിക്കൂ.",
    distress:
      "നിങ്ങൾ ഇങ്ങനെ ബുദ്ധിമുട്ടുന്നതിൽ വിഷമമുണ്ട്. ഇന്നുതന്നെ നിങ്ങൾ വിശ്വസിക്കുന്ന ഒരാളോട് സംസാരിക്കൂ. അപകടത്തിലാണെങ്കിൽ ഉടൻ അടിയന്തര നമ്പറിൽ വിളിക്കൂ (ഇന്ത്യയിൽ 112, UAE-ലും സൗദിയിലും 999).",
    replaced: "ഫലം, അഡ്മിഷൻ, ജോലി, തീയതി എന്നിവ ഉറപ്പ് നൽകാൻ എനിക്കാവില്ല. അംഗീകാരങ്ങൾ അംഗീകാര പേജിലെ വാക്കുകളിൽ മാത്രമേ പറയാനാകൂ. ഒരു മെന്റർ നിങ്ങളുടെ കാര്യം കൂടെ നോക്കും.",
    unsure: "പരിശോധിച്ച വിവരങ്ങളിൽ ഇത് എനിക്കറിയില്ല. ഒരു മെന്റർ മറുപടി നൽകും.",
    limited: "അസിസ്റ്റന്റ് ഇപ്പോൾ ലഭ്യമല്ല. സൈറ്റിൽ കണ്ടെത്തിയവ ഇതാ; WhatsApp-ൽ ഒരു മെന്റർ സഹായിക്കും.",
    found: "ഞങ്ങൾ പരിശോധിച്ച പേജുകളിൽ കണ്ടെത്തിയവ ഇതാ. മറ്റു കാര്യങ്ങൾക്ക് WhatsApp-ൽ കൗൺസിലർ സഹായിക്കും.",
    error: "ഞങ്ങളുടെ ഭാഗത്ത് ഒരു പ്രശ്നം ഉണ്ടായി. WhatsApp-ൽ ഒരു മെന്റർ സഹായിക്കും.",
  },
};
