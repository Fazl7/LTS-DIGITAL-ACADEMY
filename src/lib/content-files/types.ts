/**
 * Shape of src/content/generated/content.json, written by
 * scripts/content-build.ts from the files in /content. Pages never read
 * /content directly; they read this through the getters in @/lib/trust.
 */
import type {
  Batch,
  Fee,
  HoursRow,
  Milestone,
  Notice,
  Photo,
  Resource,
  ResultFigure,
  ReviewSource,
  Story,
  StudentCount,
  TeamMember,
  Video,
} from "../trust/types";

export interface HeldItem {
  /** File relative to the project root. */
  file: string;
  what: "story" | "team" | "photo" | "video" | "number" | "fee" | "timing" | "notice" | "resource" | "milestone" | "file";
  reasons: string[];
}

export interface CatalogueItem {
  level: "10th" | "plus-two" | "degree" | "pg";
  course: string;
  duration_en: string;
  duration_ml: string;
  universities: string[];
}

export interface SampleTestimonial {
  name: string;
  place: string;
  programme: string;
  quote_en: string;
  quote_ml: string;
}

export interface Compiled {
  builtAt: string;
  studentCount: StudentCount | null;
  fees: Fee[];
  results: ResultFigure[];
  reviews: ReviewSource[];
  notices: Notice[];
  resources: Resource[];
  batches: Batch[];
  hours: HoursRow[];
  milestones: Milestone[];
  stories: Story[];
  team: TeamMember[];
  photos: Photo[];
  videos: Video[];
  /** Course catalogue from content/catalogue.json (level, course, duration, university). */
  catalogue: CatalogueItem[];
  /** SAMPLE testimonials from content/samples/testimonials.json. Placeholders: replace with consented stories before launch. */
  samples: SampleTestimonial[];
  /** Counts only reach pages; the details go to docs/GAPS.md. */
  held: HeldItem[];
}

export const EMPTY: Compiled = {
  builtAt: "",
  studentCount: null,
  fees: [],
  results: [],
  reviews: [],
  notices: [],
  resources: [],
  batches: [],
  hours: [],
  milestones: [],
  stories: [],
  team: [],
  photos: [],
  videos: [],
  catalogue: [],
  samples: [],
  held: [],
};
