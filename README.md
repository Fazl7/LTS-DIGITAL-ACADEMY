# Live to Smile Digital Academy: website

Built to the *Website Master Agent Spec v2 (education only)*. Direction **Quiet Morning**, palette **Kerala Green** (D-011).
Current state: **phases 3–9 built; phase 10 is a set of switches waiting for the academy's content and decisions** (`docs/LAUNCH-CHECKLIST.md`).

## Run it

```bash
npm install
npm run build && npm start      # http://localhost:3000
npm run dev                     # development
```

- Site: `/` (English) and `/ml` (Malayalam draft, under native review).
- Trust Studio for the team: `/studio`. The first visit to `/studio/setup` creates the admin (in production it needs `STUDIO_SETUP_TOKEN`).
- Help assistant: the "Ask the help assistant (AI)" button on every page. Without `ANTHROPIC_API_KEY` it answers in search mode; `/help` is the no-JavaScript version.
- Review pages: `/prototypes` (removed at launch).

## Settings (environment variables)

| Variable | Default | What it does |
|---|---|---|
| `SHOW_GAPS` | on | Shows dashed gap badges and drafts for review. `off` at launch: visitors see the safe fallback text |
| `INDEXING` | off | `on` opens robots.txt, the sitemap and meta robots |
| `LEGACY_REDIRECTS` | off | `on` turns on 301s from old livetosmile.in URLs |
| `REVIEW_PAGES` | on | `off` makes `/prototypes` return 404 |
| `SITE_URL` | https://livetosmile.in | Canonical URLs; `https://` also turns on HSTS |
| `ANTHROPIC_API_KEY` | none | Server-side only. Turns on the AI assistant |
| `ASSISTANT_MODEL` | claude-opus-5-5 | Model for the assistant |
| `ASSISTANT_DAILY_USD` | 2 | Daily cost ceiling; over it the assistant falls back to search (G12) |
| `ASSISTANT` | on | `off` keeps the assistant in search mode |
| `STUDIO_SECRET` | file in `data/` | Session signing key (32+ characters) |
| `STUDIO_SETUP_TOKEN` | none | Required for first-admin setup in production |
| `TRUST_DATA_DIR` | `data/` | Where the Studio database and photos live |
| `LMS_URL` | none | Student portal link (G08) |
| `ANALYTICS_SRC`, `ANALYTICS_DOMAIN` | none | Cookieless Plausible; the CSP updates itself |

## Checks

| Command | What it proves |
|---|---|
| `npm test` | Checker rules, copy guard (education only, no promised outcomes, dignity), publish rule, MFA, leads, assistant guards and cost ceiling, CSP, payment and ID policy, redirect map |
| `npm run test:e2e` | Every page in both languages: one h1, no CSP or script errors, no sideways scroll at 360px, axe WCAG 2.2 AA; works with JS off; Studio flow; assistant; reduced motion |
| `ASSISTANT_LIVE_TESTS=on npx vitest run src/lib/assistant/assistant.live.test.ts` | Prompt injection, promised outcomes, fees, AI identity and Malayalam against the real model (costs money; needs a key) |

## Where things live

```
src/app/(site)/[lang]/            the public site (English at clean URLs, Malayalam under /ml)
src/app/(studio)/studio/          Trust Studio (team only, MFA)
src/app/api/assistant/            assistant endpoint (streams NDJSON)
src/lib/trust/                    Studio storage, rules, images, sign-in
src/lib/assistant/                assistant: knowledge, guards, tools, prompt, cost ceiling
src/lib/csp.ts, src/proxy.ts      strict CSP, language routing, 410s
src/content/                      programmes, checker rules, copy, articles, gaps, routes
redirects/                        all 135 live URLs mapped
docs/DECISIONS.md                 why things are the way they are
docs/PHASE-3-10-REPORT.md         what was built, measured, and is unsure
docs/LAUNCH-CHECKLIST.md          what must happen before and at launch
```

## House rules (from the spec, enforced where a test can)

No invented facts · trust is real or absent · no promised outcomes · approvals worded only on the approvals page · education only · dignity-first language · Malayalam first-class · real HTML first · phones first · minimum data · verify before trusting.
