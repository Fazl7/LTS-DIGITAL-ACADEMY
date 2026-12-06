# Launch checklist (phase 10)

Everything here is either a switch the team flips or a decision only the academy can make. Nothing is switched on yet.

## Decisions and content the academy supplies first
Decided on 2026-12-06 and built: fees (no amounts; counsellor buttons; UPI or bank only), timings, student count, stories, approval wording and logos, Udma address, domain (livetosmile.in), the 12 unclear legacy URLs, Malayalam published as is, header button label.

Still open:
- [ ] G08 Learnyst sign-in link: set `LMS_URL`
- [ ] G03 per-batch pass figures (`content/results.json`), optional
- [ ] G04 photos of live classes for the virtual campus (convocation photos show meanwhile)
- [ ] G11 lawyer review of the privacy, terms and refund pages (drafted from the academy's decisions)
- [ ] G12 analytics: decide whether to use any; nothing runs until `ANALYTICS_SRC` is set
- [ ] G16 Ahammed Shareen reviews the eligibility rules (`src/content/checker/rules.v1.json`, then `status: "verified"`) and each study guide (set `status: "published"`, `reviewer`, `lastChecked` in `src/content/articles.ts`)
- [ ] Confirm the flagged items: Jamia Urdu official status, SVSU bachelor's eligibility, Kerala SAY subject limits

## Hosting
- [ ] Persistent disk for `data/` (Trust Studio database and photos), or the Postgres adapter + object storage (D-014)
- [ ] HTTPS; set `SITE_URL=https://…` (turns on HSTS)
- [ ] `STUDIO_SECRET` (32+ random characters) and `STUDIO_SETUP_TOKEN` set as secrets; create the first admin at `/studio/setup`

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
- [ ] Ask real learners for reviews; then show reviews on /results-reviews (hidden until the profile exists)
- [ ] Malayalam YouTube explainers; local links
- [ ] Measure on a real mid-range Android over 4G, in Kerala and from the Gulf

## Rollback
The previous build stays deployable; every switch above is an environment variable that can be turned back without a code change.
