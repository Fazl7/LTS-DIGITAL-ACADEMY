// Usage: node scripts/weight.mjs [baseUrl]  — measures real transfer bytes per page on a fresh 360px load.
import { chromium } from "@playwright/test";
const base = process.argv[2] ?? "http://localhost:3123";
const pages = ["warm-notebook", "clear-campus", "quiet-morning"].flatMap((d) => [`/prototypes/${d}`, `/prototypes/${d}?lang=ml`]);
const browser = await chromium.launch();
for (const path of pages) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 } });
  const page = await ctx.newPage();
  const reqs = [];
  page.on("requestfinished", (r) => reqs.push(r));
  await page.goto(base + path, { waitUntil: "networkidle" });
  let total = 0; const byType = {}; const fonts = [];
  for (const r of reqs) {
    const s = await r.sizes();
    const n = s.responseBodySize + s.responseHeadersSize;
    total += n;
    const t = r.resourceType(); byType[t] = (byType[t] ?? 0) + n;
    if (t === "font") fonts.push(`${(n / 1024).toFixed(0)}KB`);
  }
  const kb = (n) => `${(n / 1024).toFixed(0)}KB`;
  console.log(`${path.padEnd(38)} total ${kb(total).padStart(6)} | ${Object.entries(byType).map(([k, v]) => `${k} ${kb(v)}`).join(", ")} | fonts: ${fonts.join(" ")}`);
  await ctx.close();
}
await browser.close();
