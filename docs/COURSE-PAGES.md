# Course detail pages

One page per course, built from the academy's admission brochure
(`public/images/brochure/Live_to_Smile_Admission_Courses.docx`).

| Level | Pages |
|---|---|
| Degree | `/courses/degree/ba-english`, `ba-history`, `ba-sociology`, `bba`, `bcom` |
| PG | `/courses/pg/ma-english`, `mcom`, `mba`, `ma-hrm` |

| 10th | `/courses/10th/nios`, `bosse`, `jamia-urdu` |
| Plus Two | `/courses/plus-two/nios`, `bosse`, `jamia-urdu` |

Each page also exists in Malayalam under `/ml/...`.

**10th and Plus Two board pages** (`src/components/x/BoardPage.tsx`, `boards` in `content/courses.json`) use only content the site already publishes:

- The programme's summary, who it's for, courses, durations and notes (`src/content/programmes.ts`).
- The sourced eligibility rules, with their dates (`rules.v1.json`).
- The level page's FAQ. The "Is an NIOS certificate valid?" question appears on NIOS pages only.

Each page shows the board's admission documents, from its official website, with the source and the date checked. Each card on `/courses/10th` and `/courses/plus-two` links to its board page.

## Where things live

- **Content:** `content/courses.json`. Edit only this file to change course text, universities, FAQs, documents, features or labels. Rebuild to publish.
- **Loader:** `src/content/courses.ts`, which handles the Malayalam fallback, duration lookup and WhatsApp text.
- **Template:** `src/components/x/CoursePage.tsx`. It reuses the level-page sections, cards, buttons, FAQ and "How it works" steps.
- **Route:** `src/app/(site)/[lang]/courses/[slug]/[course]/page.tsx`. Only `degree` and `pg` have course pages. Any other combination returns 404.
- **Level pages:** on `/courses/degree` and `/courses/pg`, each course card that has a detail page now links to it, and "Ask on WhatsApp" stays on the card. The universities the brochure adds get new cards. Cards with no detail page, such as Jain Online, SNGOU and the SVSU BA (Triple Main), stay exactly as they were.
- **Plus Two page:** shows the line "Don't have your +2 yet? Complete it in just 6 months, then join a degree." Every degree page repeats it and links to `/courses/plus-two`.
- **Phone and WhatsApp:** the site's existing numbers (`src/content/contact.ts`). The brochure's numbers are not used.
- **Styles:** a small `x-cp-*` block in `src/app/convocation.css`. It uses only existing tokens: no new colours and no new fonts.

## Filled in from official websites (checked 2026-12-16)

Each fact below is shown on the page with its source link and the date it was checked.

- **Andhra University**
  - Added to `src/content/bodies.ts`, so it now appears on the approvals and partners pages and in the home page strip.
  - Status, from andhrauniversity.edu.in: founded in 1926 by the Madras University Act, NAAC A++ (3.74, 2023 to 2030), distance programmes entitled by UGC-DEB.
  - No logo file yet, so the name is shown instead.
  - Its Malayalam status line is still in English and needs translating.
- **Andhra durations**
  - B.Com: 3 years. MA English and MA HRM: 2 years.
  - Source: the CDOE eligibility PDF.
- **10th and Plus Two documents** for NIOS, BOSSE and Jamia Urdu, from:
  - the NIOS Academic Prospectus 2026-27
  - bosse.ac.in/admission
  - the Jamia Urdu admission guidelines. These are dated 2024-25, the newest version found.
- **Not used: Jain BCA and MCA.** The official pages give the duration and the roles they lead to, but no description of what the course covers, so those cards still link to the Jain programme page.

## Kerala Government Plus One + Plus Two

A normal card in "What you can study" on `/courses/plus-two` ("Kerala Government syllabus · 2 years") links to its own page, `/courses/plus-two/kerala-state` (`src/components/x/KeralaPage.tsx`). The page has a hero, the two years, features, How it works, FAQ (the general site FAQ, without the NIOS and exam-centre questions), related routes and a CTA. The text was supplied by the academy on 2026-12-16 and lives in `keralaState` in `content/courses.json`. All its Malayalam is marked for review except "Plus One", "Plus Two" and "Live classes".

## Cards without a course page

Jain Online's BBA, BCom and MBA (already on the site, with durations) are listed as universities on the BBA, B.Com and MBA pages. Cards with no course-level content anywhere link to their university's existing programme page instead:

- BCA (Jain)
- MCA (Jain)
- BA (Triple Main) (SVSU)
- The SNGOU degree and PG groups

To give one of these its own page, add it to `courses` in `content/courses.json` with a description and careers.

## Courses added to the website from the brochure

These course–university pairs were not on the site before. They now appear as cards on the level page and on the course page, with **no duration** shown:

- BA English: Subharti University
- BA History: IGNOU
- B.Com: Andhra University
- MA English: Andhra University
- MBA: Subharti University
- MA HRM: Andhra University (a new course on the site)

## (a) Hidden fields: waiting for the client

These rows are not rendered at all. Supply the facts to show them.

1. **Subharti BA English: duration.** Subharti has no separate BA English. English is one of three subjects in its BA (General), per the CDOE Prospectus 2026-27, and the card says so. The prospectus gives only a 6-year maximum, so no duration is shown. This BA (General) is probably the site's existing "BA (Triple Main)" card; the client should confirm. Every other new pair now shows a sourced duration: IGNOU BA History 3 years, Subharti MBA 2 years (online), and Andhra B.Com 3 years, MA English 2 years, MA HRM 2 years.
2. **Andhra University logo:** there is no logo file yet. Add one to `public/images/bodies/` and set `logo` and `LOGO_SIZE` in `src/content/bodies.ts`.
3. **"Government approved"** feature: left out until the client confirms the wording.
4. **Fees, syllabus or semesters, exam dates, recognition or approval statements, batch timings per course:** none are in the brochure, so none are shown. Fees stay with the counsellor, per the academy's decision on 2026-12-06.
5. **Course names at Calicut:** the site lists "BA History (Honours)" and "BA Sociology (Honours)", 4 years. The brochure says "BA History" and "BA Sociology". The pages link the existing Honours cards. Confirm these are the same programmes.
6. **Contact details in the brochure:** +91 88916 35527, +91 88483 83196 and www.livetosmile.in differ from the site's numbers and domain. The site's numbers were kept on instruction. Confirm whether the brochure needs updating.

## Known gaps left as they are

- **Durations on the new brochure cards.** The cards added from the brochure on `/courses/degree` and `/courses/pg` (for example MA HRM from Andhra University) show only the university name. Their sourced durations appear on the course pages, in "Choose your university", but not on the level-page cards. The academy decided on 2026-12-16 to leave it this way. To show them, render `siteDuration(c, u)` in the `extra` cards in `src/components/x/LevelPage.tsx`.
- **Andhra University's relationship** ("independent learner support") was confirmed by the academy on 2026-12-16.

## (b) Malayalam needing review

Every string marked `NEEDS_MALAYALAM_REVIEW` in `content/courses.json` shows in English (tagged `lang="en"`) on the Malayalam pages. There are 141 strings. To print the exact list:

```sh
node -e 'const d=require("./content/courses.json");const w=(v,p)=>{if(v&&typeof v==="object"){if("en" in v&&v.ml===d.marker)return console.log(p+": "+v.en);for(const[k,x]of Object.entries(v))w(x,p+"."+k)}};for(const[k,v]of Object.entries(d))if(k!=="courses")w(v,k);d.courses.forEach(c=>w(c,c.slug))'
```

By field:

- **Every course (all 9):** `summary`, `about`, every `chips` entry, and all 5 FAQ questions and answers.
- **University name:** Andhra University.
- **Documents:** "Degree mark sheet and certificate", and the PG note "Please confirm with the university before applying."
- **Plus Two line:** "Don't have your +2 yet? Complete it in just 6 months, then join a degree."
- **Features:** Join from home, Qualified faculties, Skill enhancement programmes, Plus Two in 6 months then join a degree.
- **WhatsApp messages:** the course message and the course + university message.
- **Labels:** Apply on WhatsApp, Call now, the section headings (About this course, Choose your university, What you need to apply, Why Live to Smile, Related courses, Free demo and guidance), the chip headings (Where it can lead, Useful for, Who is this for), "Degree courses need +2." / "PG courses need a degree.", See Plus Two, Next step, the closing line and the page title pattern.

These already reuse reviewed Malayalam from the site: course names, the Subharti, Calicut and IGNOU names, the standard documents, Live classes, Previous question analysis, Spoken English, Study materials, "online.", and all "How it works" steps and level-page labels.
