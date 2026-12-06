import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const DIRECTIONS = ["warm-notebook", "clear-campus", "quiet-morning"] as const;
const BANNED = /100\s*%\s*pass|guarantee|limited seats|dropout|failure|last chance|cure anxiety|lorem ipsum|admission open/i; // copy-guard-allow

for (const d of DIRECTIONS) {
  test.describe(d, () => {
    test("is accessible (axe, WCAG 2.2 AA) in light, dark and Malayalam", async ({ page }) => {
      for (const q of ["", "?theme=dark", "?lang=ml", "?last=10-pending&pending=2&board=kerala&attempted=this-year"]) {
        await page.goto(`/prototypes/${d}${q}`);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .exclude(".review-bar") // prototype tooling, not part of the design
          .analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`), `${d}${q}`).toEqual([]);
      }
    });

    test("fits a 360px screen without sideways scrolling", async ({ page }) => {
      await page.goto(`/prototypes/${d}?lang=ml&last=12-pending&pending=4%2B&board=other&attempted=within-5`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test("has one h1 and no banned copy", async ({ page }) => {
      await page.goto(`/prototypes/${d}`);
      await expect(page.locator("h1")).toHaveCount(1);
      const text = await page.locator("main").innerText();
      expect(text).not.toMatch(BANNED);
    });

    test("tap targets are at least 44px tall", async ({ page }) => {
      await page.goto(`/prototypes/${d}?last=10-pending`);
      const small = await page.$$eval("main a, main button, main label.opt, .site-header a, .site-header summary", (els) =>
        els
          .filter((e) => (e as HTMLElement).offsetParent !== null)
          .map((e) => ({ t: (e.textContent ?? "").trim().slice(0, 30), h: e.getBoundingClientRect().height }))
          .filter((x) => x.h < 44),
      );
      expect(small).toEqual([]);
    });
  });
}

test.describe("with JavaScript off (spec rule 7)", () => {
  test.use({ javaScriptEnabled: false });

  test("hero, path and checker are real HTML", async ({ page }) => {
    await page.goto("/prototypes/clear-campus");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Finish your Plus Two, degree or PG online, in Malayalam, with a mentor beside you.");
    await expect(page.locator(".hero-path .sp-stop")).toHaveCount(7);
    await expect(page.getByRole("radio")).toHaveCount(8);
  });

  test("the checker works step by step through plain form submits", async ({ page }) => {
    await page.goto("/prototypes/warm-notebook");
    await page.getByLabel("Wrote 10th, some subjects pending").check();
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText("How many subjects are still to clear?")).toBeVisible();
    await page.getByRole("radio", { name: "2", exact: true }).check();
    await page.getByLabel("Kerala State").check();
    await page.getByLabel("This year").check();
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.locator(".result-route")).toHaveText("Kerala SSLC SAY exam");
    await expect(page.getByText("We don't run this")).toBeVisible();
    await expect(page.locator(".checker-side .sp-stop")).toHaveCount(5);
  });

  test("chips personalise the path", async ({ page }) => {
    await page.goto("/prototypes/quiet-morning");
    await page.getByRole("link", { name: "Graduate" }).click();
    await expect(page.locator(".hero-path [aria-current='step']")).toContainText("Graduate");
    await expect(page.getByRole("radio", { name: "Degree" })).toBeChecked();
  });

  test("Malayalam switch works and is published without a draft banner", async ({ page }) => {
    await page.goto("/prototypes/warm-notebook");
    await page.getByRole("link", { name: "മലയാളം" }).click();
    await expect(page.locator("[lang='ml'] h1")).toContainText("പൂർത്തിയാക്കാം");
    await expect(page.getByText("native review")).toHaveCount(0);
  });

  test("404 is kind and offers a way back", async ({ page }) => {
    const res = await page.goto("/this-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("detour");
    await expect(page.getByRole("link", { name: "Back to the start" })).toBeVisible();
  });
});

test.describe("with JavaScript on", () => {
  test("the path redraws as answers change, without a page load", async ({ page }) => {
    await page.goto("/prototypes/clear-campus");
    // A full page load would wipe this marker; replaceState must not.
    await page.evaluate(() => ((window as unknown as { __stay: number }).__stay = 1));
    await page.getByLabel("Wrote Plus Two, some subjects pending").check();
    await page.getByRole("radio", { name: "1", exact: true }).check();
    await page.getByLabel("CBSE").check();
    await page.getByLabel("1 to 5 years ago").check();
    await expect(page.locator(".result-route")).toHaveText("NIOS Plus Two with credit transfer");
    await expect(page.locator(".checker-side .sp-stop").nth(2)).toContainText("TOC");
    await expect(page).toHaveURL(/last=12-pending/);
    expect(await page.evaluate(() => (window as unknown as { __stay?: number }).__stay)).toBe(1);
  });
});

test("home page weight stays under 1 MB on first load (spec §13)", async ({ page }) => {
  let bytes = 0;
  page.on("response", async (r) => {
    const len = Number(r.headers()["content-length"] ?? 0);
    bytes += len || (await r.body().catch(() => Buffer.alloc(0))).length;
  });
  await page.goto("/prototypes/warm-notebook", { waitUntil: "networkidle" });
  console.log(`warm-notebook first-load transfer: ${(bytes / 1024).toFixed(0)} KB`);
  expect(bytes).toBeLessThan(1024 * 1024);
});
