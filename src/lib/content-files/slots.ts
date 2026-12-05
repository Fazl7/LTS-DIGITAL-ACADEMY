/**
 * Every place the site waits for a file from the team. One registry feeds:
 *  - the <Gap slot="..."> marker (dev, preview builds and ?gaps=1 only),
 *  - docs/GAPS.md, regenerated on every build.
 * Each slot says what to add, which file or folder it goes in, and which
 * pages show it. `filled` reads the compiled content.
 * No imports beyond types: the build script runs this under Node directly.
 */
import type { Compiled } from "./types";

export const PROGRAMMES = ["nios-10th-secondary", "nios-plus-two", "ignou-programs", "jain-university-online", "subharti-teamlease-programs"] as const;

export type SlotVerb = "ADD NUMBER" | "ADD PHOTO" | "ADD VIDEO" | "ADD STORY" | "ADD PERSON" | "ADD FEE" | "ADD TIMES" | "ADD LINK" | "ADD FILE";

export interface Slot {
  id: string;
  /** Open gap from the spec this slot belongs to. */
  gap: string;
  verb: SlotVerb;
  what: string;
  /** File or folder, relative to the project root. */
  where: string;
  pages: string[];
  filled: (c: Compiled) => boolean;
}

/** Convocation slot follows the calendar: last year's ceremony is the one to add. */
export const convocationYear = (now = new Date()) => now.getUTCFullYear() - 1;

const feeSlot = (slug: string, name: string): Slot => ({
  id: `fee-${slug}`,
  gap: "G01",
  verb: "ADD FEE",
  what: `${name}: full fee, instalments, what is included, last-checked date`,
  where: `content/fees/${slug}.json`,
  pages: ["/fees", `/courses/${slug}`, "/"],
  filled: (c) => c.fees.some((f) => f.programmeSlug === slug),
});

export function slots(now = new Date()): Slot[] {
  const cy = convocationYear(now);
  return [
    {
      id: "student-count",
      gap: "G03",
      verb: "ADD NUMBER",
      what: "student count, start year, the date it is true as of, who checked it, permission to publish",
      where: "content/student-count.json",
      pages: ["/", "/about", "/courses/*", "/results-reviews"],
      filled: (c) => c.studentCount !== null,
    },
    {
      id: `convocation-${cy}`,
      gap: "G04",
      verb: "ADD PHOTO",
      what: `convocation ${cy}, with consent in _info.json`,
      where: `content/media/convocations/${cy}/`,
      pages: ["/", "/results-reviews", "/virtual-campus"],
      filled: (c) => c.photos.some((p) => (p.kind === "convocation" || p.kind === "graduation") && p.year === cy),
    },
    {
      id: "convocation-any",
      gap: "G04",
      verb: "ADD PHOTO",
      what: "convocation or graduation photos from any year, with consent",
      where: "content/media/convocations/<year>/",
      pages: ["/", "/results-reviews", "/virtual-campus", "/courses/*"],
      filled: (c) => c.photos.some((p) => p.kind === "convocation" || p.kind === "graduation"),
    },
    {
      id: "live-class-photos",
      gap: "G04",
      verb: "ADD PHOTO",
      what: "live-class screenshots (learners' consent in _info.json)",
      where: "content/media/live-classes/",
      pages: ["/", "/how-we-teach", "/virtual-campus", "/courses/*"],
      filled: (c) => c.photos.some((p) => p.kind === "live-class"),
    },
    {
      id: "mentor-session-photos",
      gap: "G04",
      verb: "ADD PHOTO",
      what: "mentor-session photos, with consent",
      where: "content/media/mentor-sessions/",
      pages: ["/how-we-teach", "/virtual-campus"],
      filled: (c) => c.photos.some((p) => p.kind === "mentor-session"),
    },
    {
      id: "stories",
      gap: "G04",
      verb: "ADD STORY",
      what: "learner stories: first name, programme, learner type, quote, written consent",
      where: "content/stories/<first-name>.json",
      pages: ["/", "/results-reviews", "/courses/*"],
      filled: (c) => c.stories.length > 0,
    },
    {
      id: "stories-nios-10th",
      gap: "G04",
      verb: "ADD STORY",
      what: "a story from a NIOS 10th learner, with consent",
      where: 'content/stories/<first-name>.json ("programme": "nios-10th-secondary")',
      pages: ["/courses/nios-10th-secondary"],
      filled: (c) => c.stories.some((s) => s.programme === "nios-10th-secondary"),
    },
    {
      id: "story-videos",
      gap: "G04",
      verb: "ADD VIDEO",
      what: 'a learner story video with captions (.vtt beside it), linked from the story file as "video"',
      where: "content/media/stories/",
      pages: ["/", "/results-reviews"],
      filled: (c) => c.stories.some((s) => s.video !== null),
    },
    {
      id: "results",
      gap: "G03",
      verb: "ADD NUMBER",
      what: "pass figures per batch and exam session, with source and date",
      where: "content/results.json",
      pages: ["/results-reviews", "/courses/*"],
      filled: (c) => c.results.length > 0,
    },
    {
      id: "reviews",
      gap: "G03",
      verb: "ADD LINK",
      what: "public review rating and count (Google and others), with the link and date",
      where: "content/reviews.json",
      pages: ["/", "/results-reviews"],
      filled: (c) => c.reviews.length > 0,
    },
    {
      id: "team",
      gap: "G06",
      verb: "ADD PERSON",
      what: "mentors and coordinators: name, role, subjects, languages, hours, photo, consent",
      where: "content/team/<name>.json + photo in content/media/team/",
      pages: ["/our-team", "/", "/courses/*"],
      filled: (c) => c.team.some((m) => !m.leadership),
    },
    {
      id: "leadership",
      gap: "G06",
      verb: "ADD PERSON",
      what: "leadership: confirmed titles, photo, short bio, consent",
      where: "content/team/<name>.json (\"leadership\": true)",
      pages: ["/about", "/our-team"],
      filled: (c) => c.team.some((m) => m.leadership),
    },
    ...PROGRAMMES.map((slug) =>
      feeSlot(
        slug,
        {
          "nios-10th-secondary": "NIOS 10th",
          "nios-plus-two": "NIOS Plus Two",
          "ignou-programs": "IGNOU",
          "jain-university-online": "Jain University Online",
          "subharti-teamlease-programs": "SVSU & TeamLease",
        }[slug],
      ),
    ),
    {
      id: "hours",
      gap: "G02",
      verb: "ADD TIMES",
      what: 'help-desk hours, one line per day like "Mon 09:00-18:00" (IST)',
      where: "content/hours.json",
      pages: ["header badge", "/", "/contact", "/gulf-nri-admissions"],
      filled: (c) => c.hours.length > 0,
    },
    {
      id: "batches",
      gap: "G02",
      verb: "ADD TIMES",
      what: "class batch timings per programme",
      where: "content/batches.json",
      pages: ["/courses/*", "/free-demo-class", "/how-we-teach", "/gulf-nri-admissions"],
      filled: (c) => c.batches.length > 0,
    },
    {
      id: "batches-nios-10th",
      gap: "G02",
      verb: "ADD TIMES",
      what: "NIOS 10th batch timings",
      where: 'content/batches.json ("programme": "nios-10th-secondary")',
      pages: ["/courses/nios-10th-secondary"],
      filled: (c) => c.batches.some((b) => b.programmeSlug === "nios-10th-secondary"),
    },
    {
      id: "gulf-batches",
      gap: "G02",
      verb: "ADD TIMES",
      what: 'Gulf-friendly batch timings ("gulfFriendly": true)',
      where: "content/batches.json",
      pages: ["/", "/gulf-nri-admissions"],
      filled: (c) => c.batches.some((b) => b.gulfFriendly),
    },
    {
      id: "notices",
      gap: "G02",
      verb: "ADD LINK",
      what: "exam dates and notices, each with the official link and checked-on date",
      where: "content/notices.json",
      pages: ["/notifications"],
      filled: (c) => c.notices.length > 0,
    },
    {
      id: "resources",
      gap: "G15",
      verb: "ADD FILE",
      what: "TMA guides, previous papers, templates, brochure (PDFs)",
      where: "content/resources.json + files in content/media/resources/",
      pages: ["/resources"],
      filled: (c) => c.resources.length > 0,
    },
    {
      id: "milestones",
      gap: "G03",
      verb: "ADD NUMBER",
      what: "dated milestones and press or institutional mentions, with a source",
      where: "content/milestones.json",
      pages: ["/about"],
      filled: (c) => c.milestones.length > 0,
    },
  ];
}

export const findSlot = (id: string, now = new Date()) => slots(now).find((s) => s.id === id) ?? null;
