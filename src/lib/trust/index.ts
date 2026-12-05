/**
 * The only way pages read proof (spec §2, "Content folders and gap
 * markers"). The team adds plain files to /content; scripts/content-build.mts
 * checks them (consent, dates, sources), compresses media and writes
 * src/content/generated/content.json, which is all these getters read.
 *
 * Every getter returns complete, consented items only. Items held back
 * never reach a page, not even with ?gaps=1: only their count does, so the
 * team knows to look in docs/GAPS.md.
 */
import generated from "@/content/generated/content.json";
import { EMPTY, type Compiled, type HeldItem } from "@/lib/content-files/types";
import type { Photo } from "./types";

const C: Compiled = { ...EMPTY, ...(generated as unknown as Partial<Compiled>) };

export const getStudentCount = () => C.studentCount;
export const getPhotos = (kind?: Photo["kind"]) => C.photos.filter((p) => !kind || p.kind === kind);
export const getVideos = (kind?: Photo["kind"]) => C.videos.filter((v) => !kind || v.kind === kind);
export const getStories = () => C.stories;
export const getResults = () => C.results;
export const getTeam = () => C.team;
export const getFees = (programmeSlug?: string) => C.fees.filter((f) => !programmeSlug || f.programmeSlug === programmeSlug);
export const getReviewSources = () => C.reviews;
export const getNotices = () => C.notices;
export const getResources = () => C.resources;
export const getBatches = (programmeSlug?: string) => C.batches.filter((b) => !programmeSlug || b.programmeSlug === programmeSlug);
/** One entry per time slot: every programme runs the same five batches, so lists show each slot once. */
export const getBatchSlots = () => {
  const seen = new Set<string>();
  return C.batches.filter((b) => (seen.has(b.start) ? false : (seen.add(b.start), true))).sort((a, b) => a.start.localeCompare(b.start));
};
export const getMilestones = () => C.milestones;
export const getHours = () => C.hours;
export const getCatalogue = () => C.catalogue;
/** SAMPLE testimonials (placeholders, listed in docs/GAPS.md). */
export const getSamples = () => C.samples;

/** How many files of a kind are held back (for gap slots: "7 stories waiting for consent"). */
export const heldCount = (what: HeldItem["what"]) => C.held.filter((h) => h.what === what).length;

/** For gap slots and tests only. */
export const compiled = () => C;
