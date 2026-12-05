# Phases 3–10 report

Spec v2 (education only). Direction **Quiet Morning**, palette **Kerala Green**. All numbers below were measured on this machine against a local production build (`next build && next start`) on 2026-12-05. Nothing here is a target presented as a result.

**Demo:** http://localhost:3000 (English), http://localhost:3000/ml (Malayalam draft), http://localhost:3000/studio (Trust Studio), http://localhost:3000/help (assistant without JavaScript).

## Kerala Green tokens (locked)

| Token pair | Use | Light | Ratio | Dark | Ratio |
|---|---|---|---|---|---|
| ink on bg | body text | #1D2A27 / #FFF8EA | 14.06:1 | #EEF3F0 / #0F1A17 | 15.85:1 |
| ink on bg2 | body text on gradient | #1D2A27 / #EEF5EC | 13.38:1 | #EEF3F0 / #132420 | 14.39:1 |
| muted on bg | secondary text | #4A5A55 / #FFF8EA | 6.89:1 | #B4C3BD / #0F1A17 | 9.73:1 |
| muted on surface | secondary text on cards | #4A5A55 / #FFFFFF | 7.28:1 | #B4C3BD / #172521 | 8.68:1 |
| primaryInk on primary | button text | #FFFFFF / #0F5C4D | 7.90:1 | #0F1A17 / #6CCDB1 | 9.32:1 |
| primary on bg | links | #0F5C4D / #FFF8EA | 7.47:1 | #6CCDB1 / #0F1A17 | 9.32:1 |
| accentInk on accent | text on gold fill | #1D2A27 / #F2B134 | 7.87:1 | #1D2A27 / #F2B134 | 7.87:1 |
| highlight on bg | warm emphasis | #8A5A00 / #FFF8EA | 5.61:1 | #F2B134 / #0F1A17 | 9.42:1 |
| line on bg | borders, chip edges (needs 3:1) | #5E716B / #FFF8EA | 4.91:1 | #7F948D / #0F1A17 | 5.53:1 |
| focus on bg | focus ring (needs 3:1) | #0F5C4D / #FFF8EA | 7.47:1 | #F2B134 / #0F1A17 | 9.42:1 |
| success on bg | success | #1C6B34 / #FFF8EA | 6.20:1 | #7AD196 / #0F1A17 | 9.65:1 |
| warning on bg | warning | #8A4B00 / #FFF8EA | 6.44:1 | #FFC35C / #0F1A17 | 11.19:1 |
| error on bg | error | #B3261E / #FFF8EA | 6.18:1 | #FF9A90 / #0F1A17 | 8.71:1 |

Every text pair clears AA (4.5:1); every non-text pair clears 3:1.

## Test totals (whole project, final run)

- Unit tests: **496 passed**, 11 skipped (the live-model assistant tests, which need an API key and an opt-in).
- End-to-end: **181 passed, 0 failed**, run twice in a row. Covers every public page in English and Malayalam on a 360 px phone and on desktop.
- Lint: 0 errors, 6 warnings (Studio image previews and two unused destructured names).

---

## Phase 3 · Trust Studio

**Built.** `/studio`: phone-first big buttons (add a photo, update the count, add a story), plus forms for results, team, fees, review sources, notices, resources, batches, milestones and hours. Roles are Editor, Approver and Admin. Sign-in needs a password and an authenticator code. Every change is logged. Photos are converted to AVIF and WebP at three sizes, with location data stripped. Nothing goes public until an Approver confirms it's verified, consent is recorded with their name, and a guardian has consented for minors. Taking an item down removes its photos from public view at once. Storage is SQLite behind one interface (D-014).

**Measured.**
- The automated phone-profile test adds a count, two photos and a story, approves them and sees them on Home and Results in **3.6 s**. That's a script, not a person; the spec's "under 3 minutes for a team member" is not yet timed with a real person on a real phone.
- With JS off, all Studio content renders as plain HTML (covered by the site sweep).

**Unsure.** Whether the team finds the forms obvious without training. I'd watch one person do it once.

**Known issues.** Node prints an "SQLite is experimental" warning at start. Production needs a persistent disk, or a Postgres adapter plus object storage.

**One thing to change.** Watch one team member add a real photo from their phone before launch, and cut any field they hesitate over.

## Phase 4 · Courses, fees, approvals

**Built.** Course pages with eligibility rule boxes. Each rule shows its source links and its checked-on date, and is marked as awaiting mentor sign-off (G16). The fee calculator uses Studio-approved fees only; with none approved, every fee shows "Ask a mentor". `/approvals-validity` shows official links and leaves the status wording empty, marked for human review (G05).

**Measured.** Every rule and fee shown carries a checked-on date (unit-tested). No approval status wording appears anywhere on the site (unit-tested by the copy guard).

**Unsure.** The TOC window and the NIOS age cut-off differ between sources (G16).

**Known issues.** I haven't opened the regulator links (deb.ugc.ac.in, naac.gov.in) to confirm they still resolve.

**One thing to change.** Get G05 wording for even one board first. The approvals page is the strongest trust signal, and it's currently empty.

## Phase 5 · Checker, demo booking, WhatsApp, hours

**Built.** Four-step eligibility checker: last class, failed subjects, goal, mode. It asks for a WhatsApp number only at the end, with consent. It also has a share link, a printable family page and a "save on this phone" option. Demo booking offers batch slots with Gulf times when batches exist; otherwise the learner picks a time window. Call-back form. Hours badge with an India/Gulf time switch. Leads go to the Studio's Leads screen.

**Measured.**
- Every page fits 360 px with no sideways scroll (e2e, all pages).
- Lead forms refuse ID and card numbers, rate-limit at 5 per 10 minutes per address, and need consent (unit-tested).

**Unsure.** Whether the team will answer Studio leads quickly; nothing yet alerts them when one arrives.

**Known issues.** No notification to the team on a new lead; they must open `/studio/leads`.

**One thing to change.** Add a WhatsApp or email alert to the team for each new lead. It needs a number or address from you.

## Phase 6 · Library, reach pages, SEO

**Built.**
- Content pages:
  - `/blog` with the 15-article cluster: 4 drafts built from sourced rules, 11 outlines. Visitors see only articles a named mentor has reviewed, and none are reviewed yet.
  - `/resources`: the brochure asks for a name and number once per phone.
  - `/notifications` with WhatsApp alert opt-in.
  - `/gulf-nri-admissions`, `/kerala-centers`, `/partners`, `/student-portal`.
- SEO:
  - XML sitemap with hreflang.
  - `robots.txt`, closed until launch.
  - `llms.txt` updated.
  - JSON-LD: Article, FAQ and breadcrumbs.
  - A test proves every legacy 301 lands on a page that exists.

**Measured (Lighthouse 12.8 mobile, simulated slow 4G, one run per page):**

| Page | Performance | Accessibility | Best practices | SEO* | LCP | TBT | CLS | Transfer |
|---|---|---|---|---|---|---|---|---|
| / | 85 | 100 | 100 | 66 | 3.27 s | 287 ms | 0.000 | 296 KB |
| /about | 83 | 100 | 100 | 66 | 3.10 s | 407 ms | 0.000 | 284 KB |
| /courses/nios-plus-two | 88 | 100 | 100 | 66 | 2.96 s | 275 ms | 0.000 | 286 KB |
| /fees | 88 | 100 | 100 | 66 | 3.03 s | 264 ms | 0.000 | 284 KB |
| /blog | 86 | 100 | 100 | 66 | 3.01 s | 322 ms | 0.000 | 285 KB |
| /gulf-nri-admissions | 87 | 100 | 100 | 66 | 2.98 s | 296 ms | 0.000 | 284 KB |
| /ml | 77 | 100 | 100 | 66 | 3.78 s | 333 ms | 0.000 | 418 KB |
| /ml/courses | 79 | 100 | 100 | 66 | 3.76 s | 308 ms | 0.000 | 404 KB |

\*SEO is 66 only because the review build is `noindex` on purpose (D-010).

Before the font fix (D-017), English content pages had CLS 0.33 and Performance 71–72. All live URLs are mapped (135: 37 redirect, 86 gone, 12 for you to decide).

**Not met: "content pages 95+".** Performance is 77–88. What's left is mostly fixed framework cost:
- React and the Next.js router are about 110 KB compressed, which drives TBT to 260–410 ms on the simulated slow phone.
- Hydration data is about 60% of each page's HTML.
- Malayalam pages carry a larger font file.

I don't think simulated scores are the right final measure. A real mid-range Android on 4G is (launch checklist).

**Unsure.** Keyword volumes were not researched; keywords come from the spec.

**Known issues.** TBT varies a lot between runs (Home: 287–703 ms).

**One thing to change.** Decide whether 95 is a must. If it is, the only big lever left is fewer client components on content pages (for example, rendering the hours badge without JavaScript). Expect a few points, not ten.

## Phase 7 · Mentor Assistant

**Built.**
- A docked "Ask the help assistant (AI)" button on every page. The chat panel loads only on first tap; with JS off the button links to `/help`.
- Answers come as cards: programme, comparison, fees (verified only), resource, checker, demo, WhatsApp, call-back, handover. These are the nine tools from the spec.
- It answers only from the site's verified content and shows the source page with its checked-on date.
- Guards run in code before and after the model:
  - no promised outcomes;
  - no approval claims;
  - no claim to be human;
  - refuses ID and card numbers;
  - serious distress gets a kind two-line reply with emergency numbers and no course talk;
  - message length cap and per-address rate limit;
  - same-site requests only.
- Model: Claude Opus 5.5 at low effort, with the system prompt cached and refusal fallbacks on (D-015).
- Cost ceiling: `ASSISTANT_DAILY_USD`, default $2 (a placeholder for G12). Over it, or without an API key, it switches to search-and-FAQ mode.
- Nothing typed is stored.

**Measured.**
- 43 offline safety tests pass. They cover injection wrapping, forged chat history, sensitive numbers, distress, the output guard, fee invention, the nine tools and the cost ceiling tripping to search mode.
- The e2e test drives the real panel in search mode and checks the handover, the ID refusal and the cross-site block.

**Not yet measured.** The 12 live tests against the real model (injection, baiting it to promise a pass, fee invention, AI identity, Malayalam replies) are written but **not run**: no API key is configured here, and they cost money. Run them once before launch (README).

**Unsure.** Whether $2/day is the right ceiling (G12), and whether low effort answers Malayalam questions well enough. The live tests will show.

**Known issues.**
- The cost ceiling is kept in memory per server; a restart resets the day's total.
- Retrieval is keyword-based, so it misses unusual phrasings.

**One thing to change.** Run the live tests with a key, then read 20 real answers in Malayalam before switching it on for visitors.

## Phase 8 · Compliance and portal

**Built.**
- `/privacy-policy`: a plain summary of what the code actually does, including that assistant questions go to Anthropic. The full legal text is gap G11.
- `/terms` and `/refund-policy`: true statements only, plus G11.
- `/student-portal`: links to `LMS_URL` when set, otherwise G08.
- Strict Content-Security-Policy with a fresh nonce on every page: no inline scripts, no `eval`, no framing (D-016). Plus HSTS (on HTTPS), nosniff, a referrer policy, a permissions policy and COOP.
- Payment policy check: a test scans every visitor form and fails on any card, UPI, bank, ID, marks or password field, or any payment script. The site takes no payments.

**Measured.**
- Every page loads in Chromium with zero CSP violations and zero script errors (e2e, both languages, both screen sizes).
- Server time per page is 20–75 ms locally now that pages render per request.
- Home HTML is 85 KB, down from 187 KB.

**Unsure.** The legal wording. It is **not legally reviewed**, and the spec's done-when ("human legal review done") is not met.

**Known issues.** The inlined stylesheet had to go (Next.js doesn't put the nonce on it). CSS is now two small cached files.

**One thing to change.** Send the privacy summary to whoever does the DPDP review. It's a good starting brief because it describes what the system actually does.

## Phase 9 · Polish

**Built.**
- In-text links are now underlined (axe found colour-only links in consent lines and source lists).
- Global reduced-motion safety net.
- Lint errors fixed: browser-only values now load the React-recommended way.
- Studio tests now run after the site sweep (they were causing a false 404).

**Measured.**
- axe WCAG 2.2 AA: **0 violations on all 64 pages** (32 English, 32 Malayalam) at 360 px.
- No sideways scrolling anywhere.
- With reduced motion on, no animation runs (e2e).
- JS-off home, checker and help search all work (e2e).

**Not done (needs people or devices).** Screen-reader pass with TalkBack, testing on real low-end Android phones and on Gulf networks, and native Malayalam review (G18).

**One thing to change.** Book one TalkBack session with a real user. Automated axe catches perhaps a third of real problems.

## Phase 10 · Launch

**Built.** Every launch step is now a switch:
- `SHOW_GAPS=off`, `INDEXING=on`, `LEGACY_REDIRECTS=on`, `REVIEW_PAGES=off`.
- Cookieless analytics via `ANALYTICS_SRC` and `ANALYTICS_DOMAIN`; the CSP adds the analytics origin automatically.
- Error monitoring logs one structured line per failed request, with no learner data.

`docs/LAUNCH-CHECKLIST.md` lists, in order, what you supply, what hosting needs, the launch-day switches, the after-launch work no code can do, and rollback.

**Not launched.** Launch needs the gaps below, a host with persistent storage, legal review and your go-ahead.

**One thing to change.** Launch the English site first with gaps hidden, and add Malayalam once the native review is done, rather than holding everything for it.

---

## Still missing from you (blocks launch)

G01 fees · G02 timings/hours · G03 student count · G04 stories with consent · G05 approval wording + logos · G06 team photos/bios · G07 Udma address · G08 LMS link · G09 brand assets · G11 legal text · G12 assistant budget · G13 more languages (optional) · G14 domain · G15 the 12 legacy URLs · G16 mentor sign-off on checker rules · G17 durations and universities · G18 Malayalam review · G19 header label confirmation.
