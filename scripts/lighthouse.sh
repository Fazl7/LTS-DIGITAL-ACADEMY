#!/usr/bin/env bash
# Usage: scripts/lighthouse.sh <outDir> [baseUrl] — mobile Lighthouse (simulated 4G, 4x CPU) per prototype.
set -euo pipefail
OUT=${1:?outDir}; BASE=${2:-http://localhost:3123}
CHROME=$(node -e "console.log(require('playwright-core').chromium.executablePath())")
for d in warm-notebook clear-campus quiet-morning; do
  CHROME_PATH="$CHROME" npx --yes lighthouse@12 "$BASE/prototypes/$d" --quiet --chrome-flags="--headless=new" \
    --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="$OUT/lh-$d.json" >/dev/null 2>&1
  node -e "
    const r=require(process.argv[1]);const c=r.categories,a=r.audits;
    console.log(process.argv[2].padEnd(14), Object.entries(c).map(([k,v])=>k+'='+Math.round(v.score*100)).join(' '),
      '| LCP', a['largest-contentful-paint'].displayValue, '| CLS', a['cumulative-layout-shift'].displayValue,
      '| TBT', a['total-blocking-time'].displayValue, '| FCP', a['first-contentful-paint'].displayValue);
  " "$OUT/lh-$d.json" "$d"
done
