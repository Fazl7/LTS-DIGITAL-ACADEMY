# Course detail pages

One page per course, built from the academy's admission brochure
(`public/images/brochure/Live_to_Smile_Admission_Courses.docx`).

| Level | Pages |
|---|---|
| Degree | `/courses/degree/ba-english`, `ba-history`, `ba-sociology`, `bba`, `bcom` |
| PG | `/courses/pg/ma-english`, `mcom`, `mba`, `ma-hrm` |

Each page also exists in Malayalam under `/ml/...`.

## Where things live

- **Content:** `content/courses.json`. Edit only this file to change course text, universities, FAQs, documents, features or labels. Rebuild to publish.
- **Loader:** `src/content/courses.ts`, which handles the Malayalam fallback, duration lookup and WhatsApp text.
- **Template:** `src/components/x/CoursePage.tsx`. It reuses the level-page sections, cards, buttons, FAQ and "How it works" steps.
- **Route:** `src/app/(site)/[lang]/courses/[slug]/[course]/page.tsx`. Only `degree` and `pg` have course pages. Any other combination returns 404.
- **Level pages:** on `/courses/degree` and `/courses/pg`, each course card that has a detail page now links to it, and "Ask on WhatsApp" stays on the card. The universities the brochure adds get new cards. Cards with no detail page, such as Jain Online, SNGOU and the SVSU BA (Triple Main), stay exactly as they were.
- **Plus Two page:** shows the line "Don't have your +2 yet? Complete it in just 6 months, then join a degree." Every degree page repeats it and links to `/courses/plus-two`.
- **Phone and WhatsApp:** the site's existing numbers (`src/content/contact.ts`). The brochure's numbers are not used.
- **Styles:** a small `x-cp-*` block in `src/app/convocation.css`. It uses only existing tokens: no new colours and no new fonts.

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

1. **Duration** for every new pair listed above. Durations shown elsewhere come from what the site already lists: IGNOU 3 years (UG) and 2 years (PG), SVSU 3 years, Calicut BA Honours 4 years.
2. **Andhra University profile:** official website, status wording and sources. Without them it can't be added to `src/content/bodies.ts`, the approvals page or the programme pages. Today it appears only by name on course cards.
3. **"Government approved"** feature: left out until the client confirms the wording.
4. **Fees, syllabus or semesters, exam dates, recognition or approval statements, batch timings per course:** none are in the brochure, so none are shown. Fees stay with the counsellor, per the academy's decision on 2026-12-06.
5. **Course names at Calicut:** the site lists "BA History (Honours)" and "BA Sociology (Honours)", 4 years. The brochure says "BA History" and "BA Sociology". The pages link the existing Honours cards. Confirm these are the same programmes.
6. **Contact details in the brochure:** +91 88916 35527, +91 88483 83196 and www.livetosmile.in differ from the site's numbers and domain. The site's numbers were kept on instruction. Confirm whether the brochure needs updating.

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
