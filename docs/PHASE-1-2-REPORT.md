# Phases 1–2 report (2026-12-05)

Per spec §14: what was built, what was measured, what I'm unsure about, and one thing I'd cut or change.

## Built

**Phase 1: Foundations**
- Next.js 16.5 App Router + TypeScript + Tailwind 4.3. Versions checked on npm today.
- Typed content layer for all 10 spec models. Each record carries `status`, `source` and `lastChecked`, and drafts never publish.
- Seeded from spec §1 (verified) and the live site (draft): 8 programs, 5 providers, 3 people, 7 testimonials.
- Checker rules v1.0.0-draft. Board rules were checked against NIOS and Kerala sources today; conflicts between sources are recorded in the file.
- Redirect map: all 135 URLs from the live Yoast sitemaps, classified one to one.
- Quality gates: 82 unit tests and 38 end-to-end tests (2 viewports), plus a GitHub Actions workflow and Lighthouse CI config.
- Baseline security headers. Strict nonce-based CSP is deferred to phase 8.

**Phase 2: Direction**
- Three coded prototypes of the Home hero and checker steps 1–2, with identical content. Each has a "gets right / gets wrong / recommendation" note at the bottom of the page.
- Smile Path component with three line styles, plus the favicon mark and a kind 404.
- English and Malayalam (Malayalam marked as an agent draft), light and dark mode.

## Measured (local production build, this machine)

| | Warm Notebook | Clear Campus | Quiet Morning |
|---|---|---|---|
| Transfer, English (360px, cold) | 406 KB | 425 KB | 330 KB |
| Transfer, Malayalam | 514 KB | 623 KB | 450 KB |
| Lighthouse mobile: Accessibility | 100 | 100 | 100 |
| Best practices | 100 | 100 | 100 |
| SEO (noindex on purpose) | 60 | 60 | 60 |
| LCP, simulated slow 4G (2 runs) | 3.5–3.7 s | 3.6–3.8 s | 3.1–3.2 s |
| CLS | 0–0.02 | 0 | 0 |
| TBT (very noisy run to run) | 280–920 ms | 360–650 ms | 190–440 ms |
| axe WCAG 2.2 AA (light, dark, ml, checker result) | 0 violations | 0 | 0 |
| Sideways scroll at 360px | none | none | none |

**LCP misses the 2.5 s target in all three.** Lighthouse puts 87% of it in render delay, with the lede paragraph as the LCP element. Suspected causes are late font swap (preload is off while three directions share a build), framework JS on a 4× throttled CPU, and the TTFB of a local server. To fix in phase 3, once one direction is chosen:
1. preload only that direction's Latin text face;
2. tighten the fallback-font metrics (`adjustFontFallback`) so the swap doesn't count as a new paint;
3. measure on a real mid-range Android over 4G, not simulated.

## Unsure about

1. **Board rules.** Sources disagree on the NIOS TOC window (5 vs 10 years for re-admission) and the age cut-off date. The SSLC SAY rule comes from a secondary source. A mentor must sign off (G16).
2. **Course durations** on the live site ("6 months" for NIOS 10th / +2) may be marketing shorthand. They're kept as draft.
3. **Malayalam copy** is my draft. It renders correctly, but tone and naturalness need a native speaker (G18).
4. **Ahammed Shareen**: the live site lists them as Director, while the spec mentions a founder without a name. I haven't linked the two (G06).
5. **Domain decision** (G14): 65 out-of-scope legacy URLs now return 410.

## One thing I'd change

On a 360px phone, the Smile Path sits below the fold in all three directions. The signature object should be visible in the first ten seconds, so phase 3 should add a compact horizontal mini-path under the headline on phones, with the full vertical path following.

## Recommendation

**Warm Notebook as the base**, kept disciplined: no ruled lines behind reading text and no tilted cards. Borrow **Clear Campus's** grid and table styles for fees, rules and approvals, and **Quiet Morning's** spacing for long reading pages. Full reasoning is in each prototype's note.
