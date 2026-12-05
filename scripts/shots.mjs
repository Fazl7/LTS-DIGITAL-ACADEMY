import { chromium } from "@playwright/test";
const [,, base, out, tag] = process.argv;
const b = await chromium.launch();
for (const [name, path] of [["home", "/"], ["nios-10th", "/courses/nios-10th-secondary"]]) {
  for (const [vp, w, h] of [["phone", 360, 780], ["desktop", 1280, 800]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
    await p.goto(base + path, { waitUntil: "networkidle" });
    await p.screenshot({ path: `${out}/${tag}-${name}-${vp}.png`, fullPage: true });
    await p.close();
  }
}
await b.close();
