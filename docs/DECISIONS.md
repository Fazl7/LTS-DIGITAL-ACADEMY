# Decision log

Each entry: what was decided, why, and what would change it.

## D-001 · Next.js 16.5 + Tailwind 4.3 + Zod 4 + Vitest 5 + Playwright 1.65 (2026-12-05)
Versions checked on npm at build time (spec rule 10). Node 22 is required by Vitest 5.

## D-002 · Cache Components turned OFF (2026-12-05)
**Measured:** with `cacheComponents: true`, a page that reads `searchParams` inside `<Suspense>` sends the fallback as visible HTML and the real content in `<div hidden>`, which only JavaScript reveals. A probe page returned `FALLBACK` to curl.
**Why it matters:** spec rule 7 says every page reads with JS off. The checker's no-JS flow depends on the URL.
**Revisit:** Next 17 plans to make Cache Components mandatory. Before upgrading, move the no-JS checker to a route that renders blocking, or re-test whether resume streaming still hides content.

## D-003 · Checker = versioned JSON rules + tiny pure engine
`src/content/checker/rules.v1.json` holds facts (with sources and conflicts), routes, milestones, bilingual reasons and an ordered decision table. The engine only matches answers against the table, so a mentor can change rules without touching code. The rules stay `draft` until a mentor signs off. A unit test pins `status: "draft"` so sign-off is a deliberate commit.

## D-004 · The checker recommends non-academy routes when they fit better
For example, Kerala SSLC SAY (1–3 subjects, same year) is shown first with "We don't run this" (spec §8: say so when a cheaper or faster route exists).

## D-005 · Smile Path is an HTML `<ol>` with SVG connectors, not one big SVG
It reads, prints and works with JS off and with screen readers, and labels wrap naturally in Malayalam. Shape and text show progress, never colour alone. Spec §4 says "one parametric SVG": the connector geometry is parametric per direction (`segmentPath()`), while the structure is HTML.

## D-006 · Fonts: one display + one text face per direction, Malayalam-native
All OFL via Google Fonts, self-hosted by `next/font`. Gayathri was tried as Quiet Morning's text face and replaced by Manjari, because its Latin spacing split words apart at body size. `preload` is off while three directions share one build: preloading shipped 763KB of fonts to every page. Turn preload back on for the chosen direction's text face in phase 3.

## D-007 · Inline CSS (`experimental.inlineCss`)
The CSS is ~8KB, so inlining it removes a render-blocking request on 4G. Lighthouse estimated a 1.1s saving, but FCP did not change measurably within run-to-run noise. Keep it, and re-measure on a real device in phase 9.

## D-008 · Header CTA wording
Spec v2 sets the header button to "Free Demo & Guidance", meaning academic guidance only. Awaiting written confirmation (G19).

## D-009 · Legacy redirects wired but off
`redirects/redirect-map.json` maps all 135 live URLs: 37 redirect, 86 gone (410: out-of-scope or theme demo pages, never redirected into academy pages), 12 need a human. They are applied only when `LEGACY_REDIRECTS=on` (phase 10), because most target pages don't exist yet.

## D-010 · Review build is `noindex`
Lighthouse SEO shows 60 only because of this. Remove it at launch.

## D-011 · Phase 2 decision: Quiet Morning + Kerala Green (2026-12-05, chosen by the client)
Art direction **Quiet Morning** (Noto Serif Malayalam display, Manjari text, soft morning gradient, generous spacing). Palette **Kerala Green**, locked in `src/design/palettes.ts` (`SITE_PALETTE`) and `src/design/tokens.ts` (`SITE_DIRECTION`). Agent recommended Warm Notebook; the client chose Quiet Morning.
Mitigations for the weaknesses noted in the prototype review:
- Headlines use weight 500–600, not 400, so they don't read thin on cheap screens in sunlight.
- Fees, rules and approvals use a firmer "rule box" and table style (borrowed from Clear Campus) for authority.
- The gradient gets a visible second stop (`bg2` #EEF5EC light, #132420 dark), contrast-tested like every other pair.

## D-012 · Education-only scope (spec v2)
Content outside education (the former non-academic services and initiatives) is removed from the repo. A repo-wide copy-guard test enforces it. "Psychology" survives only as an IGNOU programme name. Out-of-scope legacy URLs answer **410 Gone** and are never redirected into academy pages.

## D-013 · Trust Studio = Payload CMS 3 inside this Next.js app, plus a phone-first Quick Add
Sanity (the spec's first suggestion) needs an account and project ID, which isn't available. Payload 3.94 supports Next 16.5 and runs inside the app. It provides roles (Editor, Approver, Admin), version history (who and when), uploads with AVIF/WebP derivatives, and English/Malayalam fields. Payload's admin UI is too complex for "three taps", so `/studio` adds a phone-first Quick Add (photos, count, story) and a one-tap approve/unpublish queue. SQLite runs locally; production needs Postgres and object storage (hosting gap, see launch checklist).

## D-014 · Trust Studio storage: built-in SQLite behind an interface (supersedes the Payload part of D-013)
The Payload install did not finish in this environment (more than 20 minutes with nothing written), and Payload would add roughly 300 packages for a screen the team should use in three taps. The Studio is therefore a small custom app inside this site:
- **Storage:** Node's built-in `node:sqlite`, with no new dependency. Every read and write goes through `src/lib/trust/store.ts`, so a Postgres adapter can replace it without touching any page.
- **Images:** `sharp` (already used by Next) converts uploads to AVIF and WebP at three widths.
- **Roles:** Editor, Approver, Admin.
- **Every change is logged** with who and when.
- **Sign-in needs password + authenticator code (MFA)** for everyone.
- **Publishing rule:** nothing is public until an Approver ticks consent and records their name. Minors need guardian consent too.

Production needs a persistent disk or the Postgres adapter, plus object storage for media (launch checklist, G15).

## D-015 · Mentor Assistant runs on the Claude Messages API, in this app
The assistant answers one question at a time, reads only this site's verified content, and every hard rule (no promised outcomes, no approval claims, no ID numbers, distress handling, cost ceiling) must be enforced in our own code. So the loop stays here: `src/lib/assistant/engine.ts` retrieves verified chunks, calls the model with nine card tools, and runs guards before and after the model. Anthropic's hosted agents (Managed Agents) were not used: they add a per-session sandbox the assistant doesn't need and billing on top of tokens.
- **Model:** `claude-opus-5-5` (override with `ASSISTANT_MODEL`), effort `low`, replies capped at 2,048 tokens, at most 3 tool rounds. Server-side refusal fallbacks are on (`fallbacks: "default"`).
- **Prompt caching:** the system prompt is frozen text with a cache breakpoint; retrieved content goes in the learner's turn.
- **Cost ceiling:** `ASSISTANT_DAILY_USD` (default 2, a placeholder until G12). Over it, or with no `ANTHROPIC_API_KEY`, the assistant answers in search-and-FAQ mode with no model call. `/help` is the same mode as a plain page that works without JavaScript.
- **Retention:** nothing the learner types is stored or logged; only a running cost total is kept in memory.

## D-016 · Strict CSP with a per-request nonce; pages render per request
`src/proxy.ts` sets `script-src 'self' 'nonce-…' 'strict-dynamic'` (no `unsafe-inline`, no `unsafe-eval`), `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`. A nonce has to be fresh for each request, so the site pages now render on each request instead of from the hourly cache. Measured server time on this machine: 20–75 ms per page.
- `experimental.inlineCss` is now **off**: Next.js does not put the nonce on the inlined stylesheet, so the browser would block it. The CSS (about 12 KB compressed) now loads as two cacheable files. Home HTML went from 187 KB to 85 KB.
- Style attributes stay allowed (`style-src-attr 'unsafe-inline'`); they can't run code.
- The review pages (`/prototypes`) are static and get a relaxed policy; they switch off at launch with `REVIEW_PAGES=off`.

## D-017 · The locked fonts use `display: optional`
With `swap`, the late font swap shifted every English content page (Lighthouse CLS 0.33). Noto Serif Malayalam and Manjari now use `optional`: text paints at once in the phone's own font if the web font isn't ready, and the web font is used from cache on the next page. CLS is now 0.000 on every page measured.

## D-018 · Academy decisions of 2026-12-06
The academy answered the 60-item request list. What changed on the site:
- **Partners:** TeamLease removed. Live to Smile is an authorised study centre for BOSSE and Jamia Urdu, Aligarh, and a study-support provider for NIOS, IGNOU, JAIN Online, SVSU, SNGOU and Calicut CDOE. Each body's status and official link is in `src/content/bodies.ts`, taken from its official site; logos are from official sites.
- **Programmes:** seven programme pages (`src/content/programmes.ts`). Courses and subjects come from the ONLINE DEGREE brochure; BA Psychology removed.
- **Fees:** no amounts on the site. Every programme has "Talk to a counsellor" (WhatsApp) and call buttons. Payment is by UPI or bank transfer only. The copy guard now allows "counsellor" (admission and fee advice) but still blocks the old non-academic services.
- **Eligibility checker removed.** A short route picker on the home page points to the right programme; `/eligibility-checker` redirects to `/courses`.
- **Assistant:** scripted search-and-FAQ mode only, no model call, chats not stored. The model path stays in the code but only runs if `ASSISTANT=model` and a key are set (D-015 is parked).
- **Team:** leaders shown with photo, name and title only. Coordinators are assigned by the team; every learner also has a mentor.
- **Reviews hidden** until a Google Business profile exists. Totals: 5,000+ learners, 3,000+ graduates, since 2020.
- **Legal pages** drafted from the academy's decisions (grievance officer Ahammed Shareen; data kept until the learner asks for deletion; refunds when the mistake is ours, no time limit). Lawyer review pending (G11).
- **Domain:** the site launches on livetosmile.in so the old URLs redirect. Of the 12 unclear URLs, `/our-classes` and `/smile-courses` go to `/courses`, `/pricing-policy` to `/fees`, `/tips-to-succeed-in-an-online-course` to `/blog`; the other 8 (theme demo posts) answer 410.
- **Malayalam** published as is (`ML_REVIEWED` true).
