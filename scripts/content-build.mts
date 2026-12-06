/**
 * Content build: /content (plain files the team drops in) → the site.
 *
 *   node scripts/content-build.ts        (runs before dev, build and test)
 *
 * 1. Reads every JSON file in /content and applies the publish rules in
 *    src/lib/content-files/schema.ts. Learner photos, videos and quotes
 *    without a complete consent field are held back.
 * 2. Resizes and compresses media from /content/media into public/media
 *    (AVIF + WebP + JPEG, EXIF and GPS stripped; videos to 720p H.264 when
 *    ffmpeg is available). Files whose source was removed or lost consent
 *    are deleted from public/media.
 * 3. Writes src/content/generated/content.json (read by the getters) and
 *    docs/GAPS.md (every empty slot, the file it needs, the page it is on).
 *
 * No database, no admin, no login. Re-run = rebuild from the files.
 */
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, relative, sep } from "node:path";
import sharp from "sharp";
import {
  COLLECTIONS,
  IMAGE_EXT,
  VIDEO_EXT,
  consentProblems,
  isBlank,
  num,
  parseBatch,
  parseFee,
  parseHoursLines,
  parseMilestone,
  parseNotice,
  parseResource,
  parseResult,
  parseReview,
  parseStory,
  parseStudentCount,
  parseTeam,
  str,
  suggestAlt,
  yearFromPath,
  type Collection,
  type Parsed,
  type Raw,
} from "../src/lib/content-files/schema.ts";
import { PROGRAMMES, slots } from "../src/lib/content-files/slots.ts";
import type { Compiled, HeldItem } from "../src/lib/content-files/types.ts";
import type { Photo, Video } from "../src/lib/trust/types.ts";

const ROOT = join(import.meta.dirname, "..");
const CONTENT = join(ROOT, "content");
const MEDIA_IN = join(CONTENT, "media");
const MEDIA_OUT = join(ROOT, "public", "media");
const GENERATED = join(ROOT, "src", "content", "generated", "content.json");
const GAPS_MD = join(ROOT, "docs", "GAPS.md");
const QUIET = process.argv.includes("--quiet");

const posix = (p: string) => p.split(sep).join("/");
const rel = (p: string) => posix(relative(ROOT, p));
const log = (...a: unknown[]) => !QUIET && console.log(...a);

const held: HeldItem[] = [];
const notes: { file: string; note: string }[] = [];
const written = new Set<string>(); // every file in public/media we keep

/* ---------------- reading files ---------------- */

function readJson(file: string): Raw | Raw[] | null {
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(readFileSync(file, "utf8").replace(/^﻿/, ""));
  } catch (e) {
    held.push({ file: rel(file), what: "file", reasons: [`not valid JSON: ${(e as Error).message}`] });
    return null;
  }
}

const jsonFiles = (dir: string) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
        .sort()
        .map((f) => join(dir, f))
    : [];

/** A list file holds { "items": [...] } (or a bare array). Template rows that are still blank are skipped quietly. */
function listFile<T>(name: string, what: HeldItem["what"], parse: (r: Raw, id: string) => Parsed<T>): T[] {
  const file = join(CONTENT, name);
  const data = readJson(file);
  const rows = Array.isArray(data) ? data : Array.isArray((data as Raw | null)?.items) ? ((data as Raw).items as Raw[]) : [];
  const out: T[] = [];
  rows.forEach((r, i) => {
    if (!r || typeof r !== "object" || isBlank(r)) return;
    const p = parse(r, `${basename(name, ".json")}-${i + 1}`);
    if (p.ok) out.push(p.item);
    else held.push({ file: `${rel(file)} (item ${i + 1})`, what, reasons: p.reasons });
  });
  return out;
}

/* ---------------- media ---------------- */

const WIDTHS = [480, 960, 1600];
type Img = ReturnType<typeof sharp>;
const hashOf = (buf: Buffer) => createHash("sha256").update(buf).digest("hex").slice(0, 10);

function walk(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** Folder _info.json files (outermost first), then the file's own sidecar <name>.json. */
function metaFor(file: string): Raw {
  const chain: Raw[] = [];
  let d = dirname(file);
  while (d.startsWith(MEDIA_IN) && d.length >= MEDIA_IN.length) {
    const info = readJson(join(d, "_info.json"));
    if (info && !Array.isArray(info)) chain.unshift(info);
    if (d === MEDIA_IN) break;
    d = dirname(d);
  }
  const side = readJson(file.replace(/\.[^.]+$/, ".json"));
  if (side && !Array.isArray(side)) chain.push(side);
  return Object.assign({}, ...chain);
}

const outPath = (src: string, hash: string, suffix: string) => {
  const r = posix(relative(MEDIA_IN, src)).replace(/\.[^.]+$/, "");
  const safe = r.toLowerCase().replace(/[^a-z0-9/_-]+/g, "-");
  return join(MEDIA_OUT, `${safe}-${hash}${suffix}`);
};
const urlOf = (p: string) => `/${posix(relative(join(ROOT, "public"), p))}`;

async function processImage(src: string, meta: Raw, collection: Collection, id: string): Promise<Photo | null> {
  const buf = readFileSync(src);
  if (buf.length > 40 * 1024 * 1024) {
    held.push({ file: rel(src), what: "photo", reasons: ["larger than 40 MB; export a smaller copy"] });
    return null;
  }
  let info: Awaited<ReturnType<Img["metadata"]>>;
  try {
    info = await sharp(buf).rotate().metadata();
  } catch {
    held.push({ file: rel(src), what: "photo", reasons: ["cannot read this image; export it as JPEG or PNG"] });
    return null;
  }
  const hash = hashOf(buf);
  // EXIF orientation applied; width/height after rotation.
  const swap = (info.orientation ?? 1) >= 5;
  const fullW = (swap ? info.height : info.width) ?? 0;
  const fullH = (swap ? info.width : info.height) ?? 0;
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, fullW)))].filter((w) => w > 0);
  const variants: Photo["variants"] = [];
  const h = (w: number) => Math.round((fullH * w) / fullW);
  for (const w of widths) {
    for (const [ext, mime, enc] of [
      [".avif", "image/avif", (s: Img) => s.avif({ quality: 50, effort: 4 })],
      [".webp", "image/webp", (s: Img) => s.webp({ quality: 72 })],
    ] as const) {
      const out = outPath(src, hash, `-${w}${ext}`);
      if (!existsSync(out)) {
        mkdirSync(dirname(out), { recursive: true });
        await enc(sharp(buf).rotate().resize({ width: w, withoutEnlargement: true })).toFile(out);
      }
      written.add(out);
      variants.push({ url: urlOf(out), width: w, height: h(w), mime });
    }
  }
  const fw = Math.min(960, fullW);
  const fb = outPath(src, hash, `-${fw}.jpg`);
  if (!existsSync(fb)) {
    mkdirSync(dirname(fb), { recursive: true });
    await sharp(buf).rotate().resize({ width: fw, withoutEnlargement: true }).jpeg({ quality: 75, mozjpeg: true }).toFile(fb);
  }
  written.add(fb);
  variants.sort((a, b) => b.width - a.width);
  const r = posix(relative(MEDIA_IN, src));
  const altEn = str(meta.alt_en);
  if (!altEn) notes.push({ file: rel(src), note: `no alt_en; using the suggestion "${suggestAlt(collection, r, meta)}". Write a better one in its .json file.` });
  const alt = altEn || suggestAlt(collection, r, meta);
  return {
    id,
    kind: COLLECTIONS[collection].kind as Photo["kind"],
    year: yearFromPath(r) ?? (Number(meta.year) || null),
    programme: str(meta.programme) || null,
    place: str(meta.place) || null,
    caption: { en: str(meta.caption_en), ml: str(meta.caption_ml) || str(meta.caption_en) },
    alt: { en: alt, ml: str(meta.alt_ml) || alt },
    variants,
    fallback: { url: urlOf(fb), width: fw, height: h(fw), mime: "image/jpeg" },
  };
}

let ffmpegChecked: string | null | undefined;
function ffmpeg(): string | null {
  if (ffmpegChecked !== undefined) return ffmpegChecked;
  const bin = process.env.FFMPEG_PATH || "ffmpeg";
  ffmpegChecked = spawnSync(bin, ["-version"], { stdio: "ignore" }).status === 0 ? bin : null;
  return ffmpegChecked;
}

async function processVideo(src: string, meta: Raw, collection: Collection, id: string): Promise<Video | null> {
  const vtt = src.replace(/\.[^.]+$/, ".vtt");
  const transcript = str(meta.transcript_en);
  if (!existsSync(vtt) && !transcript) {
    held.push({ file: rel(src), what: "video", reasons: [`needs captions: put ${basename(vtt)} beside it, or a "transcript_en" in its .json`] });
    return null;
  }
  const buf = readFileSync(src);
  const hash = hashOf(buf);
  const out = outPath(src, hash, ".mp4");
  const posterJpg = outPath(src, hash, "-poster.jpg");
  const bin = ffmpeg();
  if (!existsSync(out)) {
    mkdirSync(dirname(out), { recursive: true });
    if (bin) {
      log(`  compressing video ${rel(src)} …`);
      execFileSync(bin, ["-y", "-loglevel", "error", "-i", src, "-vf", "scale='min(1280,iw)':-2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out]);
    } else if (extname(src).toLowerCase() === ".mp4" && buf.length <= 30 * 1024 * 1024) {
      notes.push({ file: rel(src), note: "copied without compression (ffmpeg not installed on this machine)" });
      copyFileSync(src, out);
    } else {
      held.push({ file: rel(src), what: "video", reasons: ["needs compressing: install ffmpeg on the build machine, or export as an MP4 under 30 MB"] });
      return null;
    }
  }
  written.add(out);
  let poster: string | null = null;
  let width = 1280;
  let height = 720;
  if (bin) {
    if (!existsSync(posterJpg)) {
      const tmp = `${posterJpg}.src.png`;
      spawnSync(bin, ["-y", "-loglevel", "error", "-ss", "1", "-i", out, "-frames:v", "1", tmp]);
      if (existsSync(tmp)) {
        await sharp(tmp).jpeg({ quality: 72, mozjpeg: true }).toFile(posterJpg);
        rmSync(tmp);
      }
    }
    if (existsSync(posterJpg)) {
      written.add(posterJpg);
      poster = urlOf(posterJpg);
      const m = await sharp(posterJpg).metadata();
      width = m.width ?? width;
      height = m.height ?? height;
    }
  }
  let captions: string | null = null;
  if (existsSync(vtt)) {
    const vOut = outPath(src, hash, ".vtt");
    if (!existsSync(vOut)) copyFileSync(vtt, vOut);
    written.add(vOut);
    captions = urlOf(vOut);
  }
  const r = posix(relative(MEDIA_IN, src));
  return {
    id,
    kind: COLLECTIONS[collection].kind as Photo["kind"],
    year: yearFromPath(r),
    caption: { en: str(meta.caption_en), ml: str(meta.caption_ml) || str(meta.caption_en) },
    url: urlOf(out),
    width,
    height,
    poster,
    captions,
    transcript: transcript ? { en: transcript, ml: str(meta.transcript_ml) || transcript } : null,
  };
}

/** A media file named in a person's file (stories, team). Consent comes from the person's file. */
async function personMedia(name: string | null, collection: "stories" | "team", owner: string) {
  if (!name) return { photo: null, video: null };
  const src = join(MEDIA_IN, collection, name);
  if (!existsSync(src)) {
    held.push({ file: owner, what: "file", reasons: [`names "${name}", but content/media/${collection}/${name} does not exist`] });
    return { photo: null, video: null };
  }
  const meta = metaFor(src);
  const id = `${collection}-${basename(name)}`;
  if (IMAGE_EXT.test(name)) return { photo: await processImage(src, meta, collection, id), video: null };
  if (VIDEO_EXT.test(name)) return { photo: null, video: await processVideo(src, meta, collection, id) };
  held.push({ file: owner, what: "file", reasons: [`"${name}" is not a photo or video file`] });
  return { photo: null, video: null };
}

/* ---------------- build ---------------- */

async function build(): Promise<Compiled> {
  // Numbers
  const countRaw = readJson(join(CONTENT, "student-count.json"));
  let studentCount: Compiled["studentCount"] = null;
  if (countRaw && !Array.isArray(countRaw) && !isBlank(countRaw)) {
    const p = parseStudentCount(countRaw);
    if (p.ok) studentCount = { count: p.item.count, startYear: p.item.startYear, asOf: p.item.asOf, graduates: num(countRaw.graduates) };
    else held.push({ file: "content/student-count.json", what: "number", reasons: p.reasons });
  }

  // Fees: one file per programme (content/fees/<slug>.json), an object or a list of fee lines.
  const fees: Compiled["fees"] = [];
  for (const f of jsonFiles(join(CONTENT, "fees"))) {
    const slug = basename(f, ".json");
    if (!(PROGRAMMES as readonly string[]).includes(slug)) {
      held.push({ file: rel(f), what: "fee", reasons: [`file name must be one of: ${PROGRAMMES.join(", ")}`] });
      continue;
    }
    const data = readJson(f);
    for (const [i, r] of (Array.isArray(data) ? data : data ? [data] : []).entries()) {
      // An untouched template (no amount, no date) is an empty slot, not a held-back file.
      if (isBlank(r) || (num(r.total) === null && !str(r.lastChecked))) continue;
      const p = parseFee(r, slug);
      if (p.ok) fees.push(p.item);
      else held.push({ file: `${rel(f)}${Array.isArray(data) ? ` (item ${i + 1})` : ""}`, what: "fee", reasons: p.reasons });
    }
  }

  const results = listFile("results.json", "number", parseResult);
  const reviews = listFile("reviews.json", "number", (r) => parseReview(r));
  const notices = listFile("notices.json", "notice", parseNotice).sort((a, b) => (b.date ?? b.checkedOn).localeCompare(a.date ?? a.checkedOn));
  const batches = listFile("batches.json", "timing", (r, id) => parseBatch(r, id, PROGRAMMES));
  // A year-only milestone sorts after the dated ones of that year.
  const key = (d: string) => (d.length === 4 ? `${d}-99` : d);
  const milestones = listFile("milestones.json", "milestone", parseMilestone).sort((a, b) => key(a.date).localeCompare(key(b.date)));

  const hoursRaw = readJson(join(CONTENT, "hours.json"));
  const { rows: hours, bad } = parseHoursLines(hoursRaw && !Array.isArray(hoursRaw) ? hoursRaw.rows : hoursRaw);
  if (bad.length) held.push({ file: "content/hours.json", what: "timing", reasons: bad.map((b) => `cannot read "${b}" (write it like "Mon 09:00-18:00")`) });

  // Resources: an https url, or a file in content/media/resources/ (copied as-is).
  const resources = listFile("resources.json", "resource", (r, id) => {
    const file = str(r.file);
    let fileUrl: string | null = null;
    if (file) {
      const src = join(MEDIA_IN, "resources", file);
      if (existsSync(src)) {
        const buf = readFileSync(src);
        const out = outPath(src, hashOf(buf), extname(file).toLowerCase());
        if (!existsSync(out)) {
          mkdirSync(dirname(out), { recursive: true });
          copyFileSync(src, out);
        }
        written.add(out);
        fileUrl = urlOf(out);
      } else return { ok: false, reasons: [`"file" ${file} is not in content/media/resources/`] };
    }
    return parseResource(r, id, fileUrl);
  });

  // People: stories and team. Consent lives in each person's file.
  const stories: Compiled["stories"] = [];
  for (const f of jsonFiles(join(CONTENT, "stories"))) {
    const r = readJson(f);
    if (!r || Array.isArray(r)) continue;
    const p = parseStory(r, basename(f, ".json"));
    if (!p.ok) {
      held.push({ file: rel(f), what: "story", reasons: p.reasons });
      continue;
    }
    const photo = await personMedia(p.item.photo, "stories", rel(f));
    const video = await personMedia(p.item.video, "stories", rel(f));
    stories.push({ ...p.item, photo: photo.photo, video: video.video });
  }
  const team: Compiled["team"] = [];
  for (const f of jsonFiles(join(CONTENT, "team"))) {
    const r = readJson(f);
    if (!r || Array.isArray(r)) continue;
    const p = parseTeam(r, basename(f, ".json"));
    if (!p.ok) {
      held.push({ file: rel(f), what: "team", reasons: p.reasons });
      continue;
    }
    const m = await personMedia(p.item.photo, "team", rel(f));
    team.push({ ...p.item, photo: m.photo });
  }

  // Collections: convocations, live classes, mentor sessions, campus...
  const photos: Photo[] = [];
  const videos: Video[] = [];
  for (const [name, spec] of Object.entries(COLLECTIONS) as [Collection, (typeof COLLECTIONS)[Collection]][]) {
    if (name === "team" || name === "stories" || name === "resources") continue;
    for (const src of walk(join(MEDIA_IN, name)).sort()) {
      const isImg = IMAGE_EXT.test(src);
      const isVid = VIDEO_EXT.test(src);
      if (!isImg && !isVid) continue;
      const meta = metaFor(src);
      if (spec.people) {
        const problems = consentProblems(meta.consent);
        if (problems.length) {
          held.push({ file: rel(src), what: isImg ? "photo" : "video", reasons: problems.map((p) => `${p} (in its .json or the folder's _info.json)`) });
          continue;
        }
      }
      const id = posix(relative(MEDIA_IN, src));
      if (isImg) {
        const p = await processImage(src, meta, name, id);
        if (p) photos.push(p);
      } else {
        const v = await processVideo(src, meta, name, id);
        if (v) videos.push(v);
      }
    }
  }
  photos.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

  // Course catalogue (content/catalogue.json) and SAMPLE testimonials (content/samples/testimonials.json).
  const LEVELS = ["10th", "plus-two", "degree", "pg"];
  const catRaw = readJson(join(CONTENT, "catalogue.json")) as { items?: Raw[] } | null;
  const catalogue = (catRaw?.items ?? [])
    .filter((r) => LEVELS.includes(str(r.level)) && str(r.course) && Array.isArray(r.universities) && r.universities.length)
    .map((r) => ({ level: str(r.level) as Compiled["catalogue"][number]["level"], course: str(r.course), duration_en: str(r.duration_en), duration_ml: str(r.duration_ml) || str(r.duration_en), universities: (r.universities as unknown[]).map(String) }));
  const sampRaw = readJson(join(CONTENT, "samples", "testimonials.json")) as { items?: Raw[] } | null;
  const samples = (sampRaw?.items ?? [])
    .filter((r) => str(r.name) && str(r.quote_en))
    .map((r) => ({ name: str(r.name), place: str(r.place), programme: str(r.programme), quote_en: str(r.quote_en), quote_ml: str(r.quote_ml) || str(r.quote_en) }));
  if (samples.length) notes.push({ file: "content/samples/testimonials.json", note: `${samples.length} SAMPLE testimonials are shown on the site. They are placeholders, not real learners: replace them with consented stories in content/stories/ and delete this file before launch.` });

  return { builtAt: new Date().toISOString(), studentCount, fees, results, reviews, notices, resources, batches, hours, milestones, stories, team, photos, videos, catalogue, samples, held };
}

/** Remove anything in public/media we did not (re)produce: deleted sources, revoked consent. */
function prune() {
  for (const f of walk(MEDIA_OUT)) {
    if (!written.has(f)) {
      rmSync(f);
      log(`  removed ${rel(f)} (source gone or no longer consented)`);
    }
  }
}

/* ---------------- docs/GAPS.md ---------------- */

/** Decision and wording gaps written into page code: <Gap id="G05" label="..." />. */
function codeGaps(): { gap: string; label: string; page: string }[] {
  const out: { gap: string; label: string; page: string }[] = [];
  const files = walk(join(ROOT, "src")).filter((f) => /\.tsx$/.test(f) && !f.includes(`${sep}(review)${sep}`));
  for (const f of files) {
    const text = readFileSync(f, "utf8");
    const r = posix(relative(join(ROOT, "src"), f));
    const m = r.match(/^app\/\(site\)\/\[lang\]\/(.*?)\/?page\.tsx$/);
    const page = m ? `/${m[1].replace(/\[slug\]/, "*")}`.replace(/\/$/, "") || "/" : `shared: src/${r}`;
    for (const g of text.matchAll(/<Gap\s+id="(G\d+)"(?:\s+label=(?:"([^"]*)"|\{[^}]*\}))?/g)) {
      out.push({ gap: g[1], label: g[2] ?? "", page: page || "/" });
    }
  }
  return out;
}

function gapsMd(c: Compiled, gapTitles: Map<string, { title: string; where: string }>) {
  const esc = (s: string) => s.replace(/\|/g, "\\|");
  const open = slots().filter((s) => !s.filled(c));
  const lines: string[] = [
    "# Content gaps",
    "",
    "Generated by `scripts/content-build.ts` on every build. **Do not edit by hand.** Add the file, then rebuild.",
    "How to add each kind of content: [`content/README.md`](../content/README.md).",
    "",
    `**${open.length} empty slots · ${c.held.length} files held back · checked ${c.builtAt.slice(0, 10)}**`,
    "",
    "Visitors never see these. The team sees them as labelled slots in `npm run dev`, in preview builds (`SITE_ENV=preview`), and on the live site with `?gaps=1`.",
    "",
    "## Empty slots",
    "",
    "| Add | What | Put it in | Shows on | Gap |",
    "|---|---|---|---|---|",
    ...open.map((s) => `| ${s.verb} | ${esc(s.what)} | \`${esc(s.where)}\` | ${s.pages.map(esc).join(", ")} | ${s.gap} |`),
    "",
    "## Held back: the file is there but cannot publish yet",
    "",
    c.held.length ? "| File | What to fix |\n|---|---|" : "Nothing held back.",
    ...c.held.map((h) => `| \`${esc(h.file)}\` | ${esc(h.reasons.join("; "))} |`),
    "",
  ];
  if (notes.length) lines.push("## Check these", "", "| File | Note |", "|---|---|", ...notes.map((n) => `| \`${esc(n.file)}\` | ${esc(n.note)} |`), "");
  const code = codeGaps();
  const byGap = new Map<string, { labels: Set<string>; pages: Set<string> }>();
  for (const g of code) {
    const e = byGap.get(g.gap) ?? { labels: new Set(), pages: new Set() };
    if (g.label) e.labels.add(g.label);
    e.pages.add(g.page);
    byGap.set(g.gap, e);
  }
  lines.push(
    "## Wording and decisions (edited in code, not dropped in as files)",
    "",
    "| Gap | What is needed | Edit | Shows on |",
    "|---|---|---|---|",
    ...[...byGap.entries()]
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
      .map(([id, e]) => {
        const t = gapTitles.get(id);
        const what = [t?.title ?? id, ...[...e.labels].map((l) => `“${l}”`)].join(" · ");
        return `| ${id} | ${esc(what)} | ${esc(t?.where ?? "")} | ${[...e.pages].sort().map(esc).join(", ")} |`;
      }),
    "",
  );
  return lines.join("\n");
}

/** Gap titles and where they are fixed, read from src/content/gaps.ts without importing it (it uses @/ paths). */
function readGapTitles() {
  const text = readFileSync(join(ROOT, "src", "content", "gaps.ts"), "utf8");
  const map = new Map<string, { title: string; where: string }>();
  for (const m of text.matchAll(/id:\s*"(G\d+)",\s*title:\s*"((?:[^"\\]|\\.)*)"(?:[^}]*?where:\s*"((?:[^"\\]|\\.)*)")?/g)) {
    map.set(m[1], { title: m[2].replace(/\\"/g, '"'), where: (m[3] ?? "").replace(/\\"/g, '"') });
  }
  return map;
}

/* ---------------- main ---------------- */

const t0 = Date.now();
const compiled = await build();
compiled.held = held;
prune();
mkdirSync(dirname(GENERATED), { recursive: true });
writeFileSync(GENERATED, `${JSON.stringify(compiled, null, 1)}\n`);
mkdirSync(dirname(GAPS_MD), { recursive: true });
writeFileSync(GAPS_MD, gapsMd(compiled, readGapTitles()));
const open = slots().filter((s) => !s.filled(compiled)).length;
console.log(
  `content: ${compiled.photos.length} photos, ${compiled.videos.length} videos, ${compiled.stories.length} stories, ${compiled.team.length} team, ${compiled.fees.length} fees · ${open} empty slots, ${held.length} held back → docs/GAPS.md (${Date.now() - t0} ms)`,
);
