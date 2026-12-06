/**
 * Rules for the plain files in /content (no admin, no CMS, no database).
 * Pure functions only: the build step (scripts/content-build.ts) and the
 * unit tests both use them. Runs under Node's type stripping, so imports
 * here are type-only or relative with a .ts extension.
 *
 * Every parser returns either a publishable item or the reasons it is held
 * back. Held-back items never reach visitors; they are listed in
 * docs/GAPS.md so the team knows what to fix.
 */
import type {
  Batch,
  Fee,
  HoursRow,
  LearnerType,
  Milestone,
  Notice,
  Resource,
  ResultFigure,
  ReviewSource,
  Story,
  StudentCount,
  TeamMember,
} from "../trust/types";

export type Raw = Record<string, unknown>;
export type Parsed<T> = { ok: true; item: T } | { ok: false; reasons: string[] };

export const LEARNER_TYPES = ["gap-10th", "working-adult", "homemaker", "gulf"] as const;
export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const RESOURCE_KINDS = ["tma-guide", "previous-paper", "template", "brochure", "guide"] as const;

/* ---------------- small readers ---------------- */

export const str = (v: unknown): string => (typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "");
export const num = (v: unknown): number | null => {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v.replace(/,/g, "")))) return Number(v.replace(/,/g, ""));
  return null;
};
export const bool = (v: unknown) => v === true || v === "yes" || v === "true";
export const list = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(str).filter(Boolean) : typeof v === "string" ? v.split(/[,\n]/).map((s) => s.trim()).filter(Boolean) : [];
export const isoDate = (v: unknown): string | null => {
  const s = str(v);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = new Date(`${s}T00:00:00Z`);
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s ? null : s;
};
const l10n = (r: Raw, k: string) => {
  const en = str(r[`${k}_en`]);
  return { en, ml: str(r[`${k}_ml`]) || en };
};
const l10nList = (r: Raw, k: string) => {
  const en = list(r[`${k}_en`]);
  const ml = list(r[`${k}_ml`]);
  return en.map((e, i) => ({ en: e, ml: ml[i] || e }));
};
const httpsUrl = (v: unknown) => {
  const s = str(v);
  try {
    return new URL(s).protocol === "https:" ? s : null;
  } catch {
    return null;
  }
};
const done = <T,>(reasons: string[], item: () => T): Parsed<T> => (reasons.length ? { ok: false, reasons } : { ok: true, item: item() });

/** True when a file is still the untouched template (all fields empty). */
export function isBlank(r: Raw): boolean {
  return Object.entries(r).every(([k, v]) => {
    if (k.startsWith("_")) return true;
    if (v === null || v === "" || v === false || v === 0) return true;
    if (Array.isArray(v)) return v.length === 0;
    if (typeof v === "object") return isBlank(v as Raw);
    return false;
  });
}

/* ---------------- consent (spec §2 rule 1, §9) ---------------- */

export interface Consent {
  given: boolean;
  recordedBy: string;
  date: string | null;
  minor: boolean;
  guardianConsent: boolean;
}

export function readConsent(v: unknown): Consent | null {
  if (!v || typeof v !== "object") return null;
  const c = v as Raw;
  return { given: c.given === true, recordedBy: str(c.recordedBy), date: isoDate(c.date), minor: c.minor === true, guardianConsent: c.guardianConsent === true };
}

/**
 * The one rule for any learner (or team) photo, video or quote: written
 * consent recorded, with who recorded it and when; guardian consent for
 * minors. Returns the reasons it cannot publish ([] = can publish).
 */
export function consentProblems(v: unknown): string[] {
  const c = readConsent(v);
  if (!c) return ['no "consent" field'];
  const out: string[] = [];
  if (!c.given) out.push('consent "given" is not true');
  if (!c.recordedBy) out.push('consent "recordedBy" (who recorded it) is empty');
  if (!c.date) out.push('consent "date" is missing (use YYYY-MM-DD)');
  if (c.minor && !c.guardianConsent) out.push("learner is under 18: guardianConsent must be true");
  return out;
}

/* ---------------- numbers ---------------- */

export function parseStudentCount(r: Raw): Parsed<StudentCount & { checkedBy: string }> {
  const count = num(r.count);
  const startYear = num(r.startYear);
  const asOf = isoDate(r.asOf);
  const reasons: string[] = [];
  if (!count || count < 1) reasons.push('"count" is empty');
  if (!startYear || startYear < 2000 || startYear > 2100) reasons.push('"startYear" is empty');
  if (!asOf) reasons.push('"asOf" date is missing (YYYY-MM-DD)');
  if (!str(r.checkedBy)) reasons.push('"checkedBy" (who checked the number) is empty');
  if (r.permissionToPublish !== true) reasons.push('"permissionToPublish" is not true');
  return done(reasons, () => ({ count: count!, startYear: startYear!, asOf: asOf!, checkedBy: str(r.checkedBy) }));
}

export function parseResult(r: Raw, id: string): Parsed<ResultFigure> {
  const appeared = num(r.appeared);
  const passed = num(r.passed);
  const asOf = isoDate(r.asOf);
  const reasons: string[] = [];
  if (!str(r.programme)) reasons.push('"programme" is empty');
  if (!str(r.examSession)) reasons.push('"examSession" is empty (e.g. "NIOS April 2026")');
  if (!appeared || appeared < 1) reasons.push('"appeared" is empty');
  if (passed === null) reasons.push('"passed" is empty');
  if (appeared && passed !== null && passed > appeared) reasons.push('"passed" is larger than "appeared"');
  if (!asOf) reasons.push('"asOf" date is missing');
  if (!str(r.source)) reasons.push('"source" is empty (where the figure comes from)');
  return done(reasons, () => ({ id, programme: str(r.programme), examSession: str(r.examSession), batch: str(r.batch), appeared: appeared!, passed: passed!, asOf: asOf!, source: str(r.source) }));
}

export function parseReview(r: Raw): Parsed<ReviewSource> {
  const rating = num(r.rating);
  const count = num(r.count);
  const asOf = isoDate(r.asOf);
  const url = httpsUrl(r.url);
  const reasons: string[] = [];
  if (!str(r.platform)) reasons.push('"platform" is empty');
  if (!url) reasons.push('"url" must be the https link to the public reviews');
  if (rating === null || rating < 0 || rating > 5) reasons.push('"rating" must be between 0 and 5');
  if (!count || count < 1) reasons.push('"count" is empty');
  if (!asOf) reasons.push('"asOf" date is missing');
  return done(reasons, () => ({ platform: str(r.platform), url: url!, rating: rating!, count: count!, asOf: asOf! }));
}

/* ---------------- fees ---------------- */

export function parseFee(r: Raw, programmeSlug: string): Parsed<Fee> {
  const total = num(r.total);
  const lastChecked = isoDate(r.lastChecked);
  const reasons: string[] = [];
  if (total === null || total <= 0) reasons.push('"total" is empty');
  if (!lastChecked) reasons.push('"lastChecked" date is missing');
  if (!str(r.source)) reasons.push('"source" is empty (fee sheet, board page...)');
  const instalments = (Array.isArray(r.instalments) ? (r.instalments as Raw[]) : [])
    .map((i) => ({ label: str(i?.label), amount: num(i?.amount), due: str(i?.due) }))
    .filter((i) => i.label && i.amount !== null);
  const sum = instalments.reduce((a, i) => a + (i.amount ?? 0), 0);
  if (instalments.length && total && sum !== total) reasons.push(`instalments add up to ${sum}, but "total" is ${total}`);
  const label = l10n(r, "label");
  const emi = l10n(r, "emiNote");
  return done(reasons, () => ({
    programmeSlug,
    label: label.en ? label : { en: programmeSlug, ml: programmeSlug },
    total: total!,
    currency: "INR" as const,
    includes: l10nList(r, "includes"),
    excludes: l10nList(r, "excludes"),
    instalments: instalments.map((i) => ({ label: { en: i.label, ml: i.label }, amount: i.amount!, due: i.due ? { en: i.due, ml: i.due } : null })),
    emiAvailable: r.emiAvailable === true,
    emiNote: emi.en ? emi : null,
    lastChecked: lastChecked!,
    source: str(r.source),
  }));
}

/* ---------------- timings ---------------- */

const time = (v: unknown) => {
  const m = str(v).match(/^(\d{1,2}):(\d{2})$/);
  return m && Number(m[1]) < 24 && Number(m[2]) < 60 ? `${m[1].padStart(2, "0")}:${m[2]}` : null;
};
const day = (v: unknown) => DAY_NAMES.findIndex((d) => d.toLowerCase() === str(v).slice(0, 3).toLowerCase());

/** "Mon 09:00-18:00" lines (IST). */
export function parseHoursLines(lines: unknown): { rows: HoursRow[]; bad: string[] } {
  const rows: HoursRow[] = [];
  const bad: string[] = [];
  for (const l of list(lines)) {
    const m = l.match(/^([A-Za-z]{3})\w*\s+(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})$/);
    const d = m ? day(m[1]) : -1;
    const open = m && time(m[2]);
    const close = m && time(m[3]);
    if (d < 0 || !open || !close) bad.push(l);
    else rows.push({ day: d, open, close });
  }
  return { rows, bad };
}

export function parseBatch(r: Raw, id: string, programmes: readonly string[]): Parsed<Batch> {
  const start = time(r.start);
  const end = time(r.end);
  const days = list(r.days).map(day);
  const reasons: string[] = [];
  if (!programmes.includes(str(r.programme))) reasons.push(`"programme" must be one of: ${programmes.join(", ")}`);
  if (!str(r.label_en)) reasons.push('"label_en" is empty');
  if (!days.length || days.some((d) => d < 0)) reasons.push('"days" must list days like ["Mon", "Wed"]');
  if (!start || !end) reasons.push('"start" and "end" must be times like "19:30" (IST)');
  return done(reasons, () => ({ id, programmeSlug: str(r.programme), label: l10n(r, "label"), days, start: start!, end: end!, gulfFriendly: r.gulfFriendly === true }));
}

/* ---------------- notices, resources, milestones ---------------- */

export function parseNotice(r: Raw, id: string): Parsed<Notice> {
  const officialUrl = httpsUrl(r.officialUrl);
  const checkedOn = isoDate(r.checkedOn);
  const reasons: string[] = [];
  if (!str(r.title_en)) reasons.push('"title_en" is empty');
  if (!str(r.board)) reasons.push('"board" is empty');
  if (!officialUrl) reasons.push('"officialUrl" must be the https link to the official notice');
  if (!checkedOn) reasons.push('"checkedOn" date is missing');
  if (str(r.date) && !isoDate(r.date)) reasons.push('"date" must be YYYY-MM-DD');
  return done(reasons, () => ({ id, title: l10n(r, "title"), board: str(r.board), officialUrl: officialUrl!, date: isoDate(r.date), checkedOn: checkedOn! }));
}

export function parseResource(r: Raw, id: string, fileUrl: string | null): Parsed<Resource> {
  const url = fileUrl ?? httpsUrl(r.url);
  const checkedOn = isoDate(r.checkedOn);
  const kind = str(r.kind);
  const reasons: string[] = [];
  if (!str(r.title_en)) reasons.push('"title_en" is empty');
  if (!(RESOURCE_KINDS as readonly string[]).includes(kind)) reasons.push(`"kind" must be one of: ${RESOURCE_KINDS.join(", ")}`);
  if (!url) reasons.push('needs "file" (in content/media/resources/) or an https "url"');
  if (!checkedOn) reasons.push('"checkedOn" date is missing');
  if (!str(r.source)) reasons.push('"source" is empty');
  return done(reasons, () => ({ id, title: l10n(r, "title"), kind: kind as Resource["kind"], url: url!, gated: r.gated === true, checkedOn: checkedOn!, source: str(r.source) }));
}

export function parseMilestone(r: Raw, id: string): Parsed<Milestone> {
  const date = /^(19|20)\d{2}$/.test(str(r.date)) ? str(r.date) : isoDate(r.date);
  const reasons: string[] = [];
  if (!str(r.text_en)) reasons.push('"text_en" is empty');
  if (!date) reasons.push('"date" is missing');
  if (!str(r.source)) reasons.push('"source" is empty');
  return done(reasons, () => ({ id, text: l10n(r, "text"), date: date!, source: str(r.source) }));
}

/* ---------------- people: stories and team ---------------- */

export interface StoryFile extends Omit<Story, "photo" | "video"> {
  photo: string | null; // media path, resolved by the build
  video: string | null; // media path, resolved by the build
}

export function parseStory(r: Raw, id: string): Parsed<StoryFile> {
  const reasons = consentProblems(r.consent);
  const learnerType = str(r.learnerType);
  const videoUrl = str(r.videoUrl) ? httpsUrl(r.videoUrl) : null;
  if (!str(r.firstName)) reasons.push('"firstName" is empty');
  if (!str(r.programme)) reasons.push('"programme" is empty');
  if (!str(r.quote) && !str(r.video) && !videoUrl) reasons.push('needs a "quote", a "video" file or a "videoUrl"');
  if (str(r.videoUrl) && !videoUrl) reasons.push('"videoUrl" must be an https link');
  if (learnerType && !(LEARNER_TYPES as readonly string[]).includes(learnerType)) reasons.push(`"learnerType" must be one of: ${LEARNER_TYPES.join(", ")}`);
  return done(reasons, () => ({
    id,
    firstName: str(r.firstName),
    programme: str(r.programme),
    learnerType: learnerType ? (learnerType as LearnerType) : null,
    quote: str(r.quote) || null,
    quoteLang: r.quoteLang === "ml" || /[ഀ-ൿ]/.test(str(r.quote)) ? ("ml" as const) : ("en" as const),
    videoUrl,
    photo: str(r.photo) || null,
    video: str(r.video) || null,
  }));
}

export interface TeamFile extends Omit<TeamMember, "photo"> {
  photo: string | null;
}

export function parseTeam(r: Raw, id: string): Parsed<TeamFile> {
  const reasons = consentProblems(r.consent);
  if (!str(r.name)) reasons.push('"name" is empty');
  if (!str(r.role_en)) reasons.push('"role_en" is empty');
  if (r.titleConfirmed !== true) reasons.push('"titleConfirmed" is not true (confirm the role or title, G06)');
  const bio = l10n(r, "bio");
  return done(reasons, () => ({
    id,
    name: str(r.name),
    role: l10n(r, "role"),
    leadership: r.leadership === true,
    languages: list(r.languages),
    subjects: list(r.subjects),
    hours: str(r.hours) || null,
    bio: bio.en ? bio : null,
    photo: str(r.photo) || null,
  }));
}

/* ---------------- media ---------------- */

export const IMAGE_EXT = /\.(jpe?g|png|webp|avif|heic|heif|tiff?)$/i;
export const VIDEO_EXT = /\.(mp4|mov|m4v|webm|mkv|3gp)$/i;

/** Media collections in content/media/. `people` = needs consent to publish. */
export const COLLECTIONS = {
  convocations: { kind: "convocation", people: true },
  graduations: { kind: "graduation", people: true },
  "live-classes": { kind: "live-class", people: true },
  "mentor-sessions": { kind: "mentor-session", people: true },
  results: { kind: "result", people: true },
  campus: { kind: "campus", people: false },
  team: { kind: "other", people: true },
  stories: { kind: "other", people: true },
  resources: { kind: "file", people: false },
} as const;
export type Collection = keyof typeof COLLECTIONS;

/** Year from a path like "convocations/2025/stage.jpg". */
export const yearFromPath = (rel: string) => {
  const m = rel.match(/(?:^|\/)((?:19|20)\d{2})(?:\/|$)/);
  return m ? Number(m[1]) : null;
};

/** A first-draft alt text the team then edits (spec §2 rule 3). */
export function suggestAlt(collection: string, rel: string, meta: Raw): string {
  const year = yearFromPath(rel);
  const what: Record<string, string> = {
    convocations: "Learners at the convocation",
    graduations: "Learners at their graduation",
    "live-classes": "A live online class",
    "mentor-sessions": "A mentor session with learners",
    results: "Results poster with learners' photos",
    campus: "The academy",
    team: "Portrait of a team member",
    stories: "A learner sharing their story",
  };
  const place = str(meta.place);
  return [what[collection] ?? "Photo", place && `in ${place}`, year && `, ${year}`].filter(Boolean).join(" ").replace(" ,", ",");
}
