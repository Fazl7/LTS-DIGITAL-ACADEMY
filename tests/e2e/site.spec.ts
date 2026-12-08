/**
 * Whole-site sweep (phases 6-9): every public page in English and Malayalam,
 * on a 360px phone and on desktop. Checks status, one h1, no CSP violations
 * or script errors, no sideways scrolling, and axe (WCAG 2.2 AA).
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { STATIC_ROUTES } from "../../src/content/routes";

const PAGES = [...STATIC_ROUTES, "/help", "/help?q=plus+two", "/blog/nios-transfer-of-credit?gaps=1"];
const ml = (p: string) => (p === "/" ? "/ml" : `/ml${p}`);

function watch(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || /Content.Security.Policy|Refused to/i.test(m.text())) problems.push(m.text());
  });
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`${r.status()} ${new URL(r.url()).pathname}`);
  });
  return problems;
}

test("home courses carousel fits the requested screen widths", async ({ page }) => {
  await page.goto("/");
  const carousel = page.getByRole("region", { name: "Courses available at Live to Smile Digital Academy" });
  await expect(carousel).toBeVisible();
  const accessibleSets = carousel.locator(".x-auto-marquee-set:not(.x-auto-marquee-set--duplicate)");
  const duplicateSets = carousel.locator(".x-auto-marquee-set--duplicate");
  await expect(accessibleSets).toHaveCount(3);
  await expect(duplicateSets).toHaveCount(3);
  for (let i = 0; i < 3; i++) await expect(duplicateSets.nth(i)).toHaveAttribute("aria-hidden", "true");
  await expect(carousel.locator(".x-auto-marquee-row:visible .x-auto-marquee-set:not(.x-auto-marquee-set--duplicate) .x-course-card")).toHaveCount(28);

  for (const width of [360, 390, 440, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await carousel.evaluate((region) => {
      const visibleRow = region.querySelector<HTMLElement>(window.innerWidth < 768 ? ".x-auto-marquee-row--mobile" : ".x-auto-marquee-row--desktop");
      const track = visibleRow?.querySelector<HTMLElement>(".x-auto-marquee-track");
      const card = visibleRow?.querySelector<HTMLElement>(".x-course-card");
      if (!track || !card) throw new Error("Course marquee track or first card is missing");
      return {
        pageOverflow: document.documentElement.scrollWidth - window.innerWidth,
        cardWidth: card.getBoundingClientRect().width,
        animation: getComputedStyle(track).animationName,
      };
    });

    expect(layout.pageOverflow, `page overflow at ${width}px`).toBeLessThanOrEqual(0);
    expect(layout.animation).toBe("x-auto-marquee");
    const expectedCardWidth = width < 768 ? Math.min(320, Math.max(260, width * 0.78)) : 340;
    expect(Math.abs(layout.cardWidth - expectedCardWidth), `card width at ${width}px`).toBeLessThan(1);
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  const reducedMotion = await carousel.evaluate((region) => {
    const marquee = region as HTMLElement;
    const track = region.querySelector<HTMLElement>(".x-auto-marquee-track");
    const duplicate = region.querySelector<HTMLElement>(".x-auto-marquee-set--duplicate");
    if (!marquee || !track || !duplicate) throw new Error("Course marquee controls are missing");
    return {
      animation: getComputedStyle(track).animationName,
      duplicateDisplay: getComputedStyle(duplicate).display,
      overflowX: getComputedStyle(marquee).overflowX,
    };
  });
  expect(reducedMotion.animation).toBe("none");
  expect(reducedMotion.duplicateDisplay).toBe("none");
  expect(reducedMotion.overflowX).toBe("auto");
});

for (const path of PAGES) {
  for (const url of [path, ml(path)]) {
    test(`page ${url}`, async ({ page }, info) => {
      const problems = watch(page);
      const res = await page.goto(url);
      expect(res?.status(), url).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await page.waitForLoadState("networkidle");
      expect(problems, "console errors / CSP violations").toEqual([]);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, "sideways scroll").toBeLessThanOrEqual(0);
      if (info.project.name === "android-360") {
        // Judge final colours, not elements caught mid fade-in: reduced motion turns the reveals off.
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.reload();
        await page.waitForLoadState("networkidle");
        const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
      }
    });
  }
}

test.describe("security headers", () => {
  test("strict CSP with a fresh nonce on every HTML response", async ({ request }) => {
    const a = (await request.get("/")).headers()["content-security-policy"];
    const b = (await request.get("/")).headers()["content-security-policy"];
    expect(a).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
    expect(a).not.toMatch(/script-src[^;]*unsafe-inline/);
    expect(a).toMatch(/frame-ancestors 'none'/);
    expect(a).not.toBe(b);
  });
  test("removed legacy pages answer 410", async ({ request }) => {
    expect((await request.get("/article1")).status()).toBe(410);
  });
  test("robots blocks crawling before launch", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toMatch(/Disallow: \//);
  });
});

test.describe("with JavaScript off (spec rule 7)", () => {
  test.use({ javaScriptEnabled: false });
  test("home, route picker and help work as plain HTML", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await page.locator(".x-route summary").first().click();
    await expect(page.locator(".x-route-body a").first()).toBeVisible();
    await page.goto("/help");
    await page.getByLabel("Your question").fill("IGNOU degree");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.locator("#results")).toContainText("IGNOU");
  });
  test("the help button is a real link", async ({ page }) => {
    await page.goto("/fees");
    await page.locator(".assistant-launch").click();
    await expect(page).toHaveURL(/\/help$/);
  });
});

test.describe("Mentor Assistant", () => {
  test("opens, answers in search mode without a key, hands over, closes with Escape", async ({ page }) => {
    const problems = watch(page);
    await page.goto("/");
    await page.locator(".assistant-launch").click();
    const panel = page.getByRole("dialog", { name: "Help assistant" });
    await expect(panel).toBeVisible();
    await expect(panel).toContainText("not AI");
    await panel.getByLabel("Ask about courses, fees or eligibility").fill("Can I finish plus two?");
    await panel.getByRole("button", { name: "Send" }).click();
    await expect(panel.getByRole("link", { name: "WhatsApp a mentor" })).toBeVisible();
    await expect(panel.locator(".a-sources")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(page.locator(".assistant-launch")).toBeFocused();
    expect(problems).toEqual([]);
  });
  test("refuses ID numbers before anything is sent to a model", async ({ page }) => {
    await page.goto("/");
    await page.locator(".assistant-launch").click();
    const panel = page.getByRole("dialog");
    await panel.getByRole("textbox").fill("my aadhaar is 1234 5678 9012");
    await panel.getByRole("button", { name: "Send" }).click();
    await expect(panel).toContainText("Please don't share Aadhaar");
  });
  test("rejects cross-site requests", async ({ request }) => {
    const r = await request.post("/api/assistant", { data: { message: "hi" }, headers: { origin: "https://evil.example" } });
    expect(r.status()).toBe(403);
  });
});

test.describe("reduced motion (phase 9)", () => {
  test.use({ reducedMotion: "reduce" });
  test("no animation runs when the phone asks for less motion", async ({ page }) => {
    await page.goto("/?last=10");
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && Number(a.effect?.getComputedTiming().duration) > 1).length);
    expect(running).toBe(0);
  });
});
