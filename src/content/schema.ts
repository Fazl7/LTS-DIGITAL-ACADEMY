/**
 * Content models (spec §13 "Content system").
 *
 * Every record carries provenance: status (draft | verified), source and
 * lastChecked. Only `verified` records may be published or retrieved by the
 * Mentor Assistant — see `publishable()` in src/lib/content/publish.ts.
 */
import { z } from "zod";

export const Status = z.enum(["draft", "verified"]);
export type Status = z.infer<typeof Status>;

export const Provenance = z.object({
  status: Status,
  /** Where the fact came from: a URL, "live site /path", or "client brief". */
  source: z.string().min(1),
  /** ISO date the fact was last checked against its source. null = never. */
  lastChecked: z.iso.date().nullable(),
  /** Why it is still draft, or what a human must confirm. */
  note: z.string().optional(),
});
export type Provenance = z.infer<typeof Provenance>;

const withProvenance = <T extends z.ZodRawShape>(shape: T) =>
  z.object({ ...shape, provenance: Provenance });

export const Level = z.enum([
  "secondary",
  "senior-secondary",
  "undergraduate",
  "postgraduate",
]);

export const Program = withProvenance({
  slug: z.string(),
  name: z.string(),
  provider: z.string(), // board or university slug
  level: Level,
  streams: z.array(z.string()).default([]),
  /** Text exactly as on the source; never re-derived. */
  durationText: z.string().nullable(),
  eligibilityText: z.string().nullable(),
  /** Fees stay null until verified with a date (spec §5: no undated fee tables). */
  feeText: z.string().nullable(),
});
export type Program = z.infer<typeof Program>;

export const BoardOrUniversity = withProvenance({
  slug: z.string(),
  name: z.string(),
  kind: z.enum(["board", "university", "pathway"]),
  /** Approval wording copied verbatim from /approvals-validity once a human verifies it. */
  approvalWording: z.string().nullable(),
  logoPermission: z.boolean(),
});
export type BoardOrUniversity = z.infer<typeof BoardOrUniversity>;

export const Batch = withProvenance({
  programSlug: z.string(),
  label: z.string(),
  /** IANA zone the times are authored in, so Gulf mode can convert. */
  timeZone: z.string(),
  days: z.array(z.string()),
  start: z.string().regex(/^\d{2}:\d{2}$/),
  end: z.string().regex(/^\d{2}:\d{2}$/),
  gulfFriendly: z.boolean(),
});
export type Batch = z.infer<typeof Batch>;

export const Mentor = withProvenance({
  slug: z.string(),
  name: z.string(),
  role: z.string(),
  bio: z.string().nullable(),
  photo: z.string().nullable(),
  consentOnFile: z.boolean(),
});
export type Mentor = z.infer<typeof Mentor>;

export const LearnerType = z.enum([
  "school-restart",
  "working-adult",
  "homemaker",
  "gulf",
  "graduate",
]);

export const Story = withProvenance({
  slug: z.string(),
  name: z.string(),
  programLabel: z.string(),
  learnerTypes: z.array(LearnerType),
  quote: z.string(),
  lang: z.enum(["en", "ml"]),
  /** Written consent (guardian consent for minors) — spec §13. */
  consentOnFile: z.boolean(),
});
export type Story = z.infer<typeof Story>;

export const Resource = withProvenance({
  slug: z.string(),
  title: z.string(),
  kind: z.enum(["tma-guide", "previous-paper", "template", "brochure", "guide"]),
  url: z.string(),
  rightsCleared: z.boolean(),
  gated: z.boolean(),
});
export type Resource = z.infer<typeof Resource>;

export const Notification = withProvenance({
  slug: z.string(),
  title: z.string(),
  board: z.string(),
  /** Only official sources (spec §8). */
  officialUrl: z.url(),
  date: z.iso.date().nullable(),
});
export type Notification = z.infer<typeof Notification>;

export const Faq = withProvenance({
  slug: z.string(),
  question: z.string(),
  /** Short, quotable paragraph (spec §12). */
  answer: z.string().max(600),
});
export type Faq = z.infer<typeof Faq>;

export const Post = withProvenance({
  slug: z.string(),
  title: z.string(),
  reviewer: z.string().nullable(),
  body: z.string(),
});
export type Post = z.infer<typeof Post>;

export const ConciergeKnowledge = withProvenance({
  id: z.string(),
  /** Page the answer cites (spec §10: always show the source page). */
  sourcePage: z.string(),
  text: z.string(),
});
export type ConciergeKnowledge = z.infer<typeof ConciergeKnowledge>;

/** A fact from spec §1. */
export const Fact = withProvenance({
  key: z.string(),
  label: z.string(),
  value: z.string(),
});
export type Fact = z.infer<typeof Fact>;
