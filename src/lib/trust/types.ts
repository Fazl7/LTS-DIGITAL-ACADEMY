/**
 * Shapes of proof the team adds as files in /content (spec §2, "Content
 * folders and gap markers"). Pages depend on these types only.
 * Every getter returns complete, consented items only.
 */
import type { L10n } from "@/i18n/config";
import type { HoursRow } from "@/lib/hours";

export type { HoursRow };

export interface StudentCount {
  count: number;
  startYear: number;
  /** ISO date the number is true as of. Shown beside it, always. */
  asOf: string;
  /** Learners who completed and graduated, when given. */
  graduates?: number | null;
}

export interface ImageVariant {
  url: string;
  width: number;
  height: number;
  mime: string;
}

export interface Photo {
  id: string;
  kind: "convocation" | "graduation" | "live-class" | "mentor-session" | "result" | "campus" | "other";
  year: number | null;
  programme: string | null;
  place: string | null;
  caption: L10n;
  alt: L10n;
  /** Largest first; AVIF and WebP variants. */
  variants: ImageVariant[];
  fallback: ImageVariant;
}

export const LEARNER_TYPES = ["gap-10th", "working-adult", "homemaker", "gulf"] as const;
export type LearnerType = (typeof LEARNER_TYPES)[number];
export const LEARNER_TYPE_LABEL: Record<LearnerType, L10n> = {
  "gap-10th": { en: "10th after a gap", ml: "ഇടവേളയ്ക്കു ശേഷം പത്താം ക്ലാസ്" },
  "working-adult": { en: "Working adult", ml: "ജോലിക്കൊപ്പം പഠനം" },
  homemaker: { en: "Homemaker", ml: "വീട്ടമ്മ" },
  gulf: { en: "Studying from the Gulf", ml: "ഗൾഫിൽ നിന്ന് പഠിക്കുന്നവർ" },
};

export interface Story {
  id: string;
  firstName: string;
  programme: string;
  learnerType: LearnerType | null;
  quote: string | null;
  quoteLang: "en" | "ml";
  videoUrl: string | null;
  photo: Photo | null;
  video: Video | null;
}

export interface Video {
  id: string;
  kind: Photo["kind"];
  year: number | null;
  caption: L10n;
  /** Compressed MP4 (H.264, at most 720p). */
  url: string;
  width: number;
  height: number;
  poster: string | null;
  /** WebVTT captions; a video never publishes without captions or a transcript. */
  captions: string | null;
  transcript: L10n | null;
}

export interface ResultFigure {
  id: string;
  programme: string;
  examSession: string; // e.g. "NIOS April 2026"
  batch: string;
  appeared: number;
  passed: number;
  asOf: string;
  source: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: L10n;
  leadership: boolean;
  languages: string[];
  subjects: string[];
  hours: string | null;
  bio: L10n | null;
  photo: Photo | null;
}

export interface Instalment {
  label: L10n;
  amount: number;
  due: L10n | null;
}

export interface Fee {
  programmeSlug: string;
  /** e.g. "NIOS Plus Two: Commerce" */
  label: L10n;
  total: number;
  currency: "INR";
  /** Board/university fees included in the total? */
  includes: L10n[];
  excludes: L10n[];
  instalments: Instalment[];
  emiAvailable: boolean;
  emiNote: L10n | null;
  lastChecked: string;
  source: string;
}

export interface ReviewSource {
  platform: string;
  url: string;
  rating: number;
  count: number;
  asOf: string;
}

export interface Notice {
  id: string;
  title: L10n;
  board: string;
  officialUrl: string;
  date: string | null;
  checkedOn: string;
}

export interface Resource {
  id: string;
  title: L10n;
  kind: "tma-guide" | "previous-paper" | "template" | "brochure" | "guide";
  url: string;
  gated: boolean;
  checkedOn: string;
  source: string;
}

export interface Batch {
  id: string;
  programmeSlug: string;
  label: L10n;
  days: number[]; // 0 = Sunday
  start: string; // "19:30" IST
  end: string;
  gulfFriendly: boolean;
}

export interface Milestone {
  /** "since 2020", press mention, institutional mention, with a date and source. */
  id: string;
  text: L10n;
  date: string;
  source: string;
}

export interface TrustHealthItem {
  id: string;
  severity: "missing" | "stale";
  message: string;
}
