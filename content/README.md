# Content folder

Everything on the site that changes often lives here as plain files. There is no admin page, no login and no database. To publish: add or edit a file, then rebuild (`npm run build`, or push and let the host build).

The to-do list of what is still missing is **`docs/GAPS.md`**, regenerated on every build. To see the empty slots on the site itself, run `npm run dev`, open a preview build, or add **`?gaps=1`** to any address on the live site (`?gaps=0` turns it off again). Visitors never see the slots.

## The rules the build enforces

- **Consent first.** A learner's photo, video or quote publishes only when its file has a `consent` block with `"given": true`, who recorded it (`recordedBy`) and the date (`YYYY-MM-DD`). Under 18: `"minor": true` and `"guardianConsent": true`. Without that, the file is held back and listed in `docs/GAPS.md`. It never reaches the site, not even with `?gaps=1`.
- **To take something down,** set `"given": false` (or delete the file) and rebuild. The compressed copies are deleted from the site too.
- **Numbers need a date and a source.** A count, result, fee or rating without its date or source is held back. Never round up.
- **Photos and videos are compressed for you.** Drop in phone photos as they are. The build makes small AVIF, WebP and JPEG copies and strips location data. Videos are cut to 720p (needs ffmpeg on the build machine) and need captions: a `.vtt` file with the same name, or a `transcript_en` in their `.json`.
- Fields starting with `_` (like `_help`) are notes and are ignored.

## Where things go

| What | File or folder | Shows on |
|---|---|---|
| Student count | `student-count.json` | Home, About, programme pages, Results |
| Pass figures | `results.json` | Results, programme pages |
| Review ratings | `reviews.json` | Home, Results |
| Fees | not shown (academy decision 2026-12-06: counsellor call/WhatsApp instead) | — |
| Help-desk hours | `hours.json` | header badge, Home, Contact, Gulf |
| Class timings | `batches.json` | programme pages, demo booking, Gulf |
| Exam dates and notices | `notices.json` | Notifications |
| Downloads | `resources.json` + PDFs in `media/resources/` | Resources |
| Milestones and mentions | `milestones.json` | About |
| Learner stories | `stories/<first-name>.json` (copy `_template.json`) | Home, Results, programme pages |
| Team and leadership | `team/<name>.json` (copy `_template.json`) + photo in `media/team/` | Our Team, About, Home |
| Convocation photos | `media/convocations/<year>/` | Home, Results, Virtual Campus |
| Graduation photos | `media/graduations/<year>/` | Home, Results |
| Live-class screenshots | `media/live-classes/` | Home, How we teach, Virtual Campus |
| Mentor sessions | `media/mentor-sessions/` | How we teach, Virtual Campus |
| Places (no people) | `media/campus/` | Virtual Campus |

## Adding convocation photos (example)

1. Make a folder `media/convocations/2025/` and drop the photos in.
2. Fill in that folder's `_info.json` (copy it from `media/convocations/_info.json`):

```json
{
  "caption_en": "Convocation 2025, Udma",
  "caption_ml": "കോൺവൊക്കേഷൻ 2025, ഉദുമ",
  "place": "Udma",
  "consent": { "given": true, "recordedBy": "Office name", "date": "2025-12-20", "minor": false, "guardianConsent": false }
}
```

3. Optional: one photo's own caption and alt text in a file with the same name, for example `stage.json` beside `stage.jpg`:

```json
{ "alt_en": "Learners in caps and gowns on the stage, holding certificates", "alt_ml": "…" }
```

4. Rebuild. The gallery, the hero and the proof strip pick the photos up. `docs/GAPS.md` lists any photo held back and why.

## Adding a learner story

Copy `stories/_template.json` to `stories/anu.json` and fill it in. The seven stories from the old site are already here, held back until consent is recorded for each.

```json
{
  "firstName": "Anu",
  "programme": "nios-10th-secondary",
  "learnerType": "homemaker",
  "quote": "…",
  "quoteLang": "ml",
  "photo": "anu.jpg",
  "video": "",
  "consent": { "given": true, "recordedBy": "Coordinator name", "date": "2026-11-02", "minor": false, "guardianConsent": false }
}
```

`learnerType` is one of `gap-10th`, `working-adult`, `homemaker`, `gulf`. `programme` is one of `nios-10th-secondary`, `nios-plus-two`, `bosse-jamia-urdu`, `ignou-programs`, `jain-university-online`, `subharti-university-online`, `sngou-calicut-programs` (or `other`).
