# Launch checklist (phase 10)

Everything here is either a switch the team flips or a decision only the academy can make. Nothing is switched on yet.

## Decisions and content the academy supplies first
- [ ] G01 fees and EMI, entered and approved in the Trust Studio
- [ ] G02 batch timings and help-desk hours (Studio)
- [ ] G03 student count with permission (Studio)
- [ ] G04 stories and photos with written consent (Studio)
- [ ] G05 approval wording checked against official documents, plus logo permissions
- [ ] G06 team photos and bios with consent (Studio)
- [ ] G07 Udma address and map pin
- [ ] G08 LMS link: set `LMS_URL`
- [ ] G11 privacy, terms and refund text after legal review (DPDP Act 2023)
- [ ] G12 assistant budget: set `ASSISTANT_DAILY_USD`; confirm no-retention rule
- [ ] G14 domain decision
- [ ] G15 the 12 legacy URLs marked "review" in `redirects/redirect-map.json`
- [ ] G16 a mentor signs off the checker rules (then set `status: "verified"`)
- [ ] G18 native Malayalam review, then set `ML_REVIEWED` in `src/i18n/config.ts`
- [ ] At least one study guide reviewed by a named mentor (set `status`, `reviewer`, `lastChecked` in `src/content/articles.ts`)

## Hosting
- [ ] Persistent disk for `data/` (Trust Studio database and photos), or the Postgres adapter + object storage (D-014)
- [ ] HTTPS; set `SITE_URL=https://…` (turns on HSTS)
- [ ] `STUDIO_SECRET` (32+ random characters) and `STUDIO_SETUP_TOKEN` set as secrets; create the first admin at `/studio/setup`
- [ ] `ANTHROPIC_API_KEY` set as a server secret (never in the browser)
- [ ] Run the live assistant tests once: `ASSISTANT_LIVE_TESTS=on npx vitest run src/lib/assistant/assistant.live.test.ts`

## Switches on launch day
- [ ] `SHOW_GAPS=off` (visitors see fallbacks, not gap badges; drafts hidden)
- [ ] `INDEXING=on` (robots, sitemap and meta tags open up)
- [ ] `LEGACY_REDIRECTS=on` (301s from old URLs; out-of-scope URLs already answer 410)
- [ ] `REVIEW_PAGES=off` (prototypes and Colour Lab return 404), then delete `src/app/(review)` in the next release
- [ ] `ANALYTICS_SRC` and `ANALYTICS_DOMAIN` (Plausible, cookieless; CSP updates itself)
- [ ] Error alerts: route the host's logs (one JSON line per failed request, from `src/instrumentation.ts`) to an alerting tool, or add Sentry with a DSN

## After launch (no code can do these)
- [ ] Google Search Console: verify the domain, submit `/sitemap.xml`
- [ ] Google Business Profile for Udma, with the same address and hours as the site
- [ ] Ask real learners for reviews; add the review source in the Studio
- [ ] Malayalam YouTube explainers; local links
- [ ] Measure on a real mid-range Android over 4G, in Kerala and from the Gulf

## Rollback
The previous build stays deployable; every switch above is an environment variable that can be turned back without a code change.
