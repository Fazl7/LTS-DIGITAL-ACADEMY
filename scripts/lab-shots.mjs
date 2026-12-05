// Usage: node scripts/lab-shots.mjs <outDir> [baseUrl]
import { chromium } from "@playwright/test";
const [out, base = "http://localhost:3000"] = process.argv.slice(2);
const browser = await chromium.launch();
const shots = [
  ["lab-green", "/prototypes/colour-lab?palette=kerala-green", 1280, 900],
  ["lab-blue-dark", "/prototypes/colour-lab?palette=campus-blue&theme=dark", 1280, 900],
  ["lab-coral-ml-360", "/prototypes/colour-lab?palette=sunrise-coral&lang=ml", 360, 1100],
  ["lab-teal-data", "/prototypes/colour-lab?palette=lagoon-teal#lab-data-h", 1280, 900],
];
for (const [name, path, w, h] of shots) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log(name, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
}
await browser.close();
