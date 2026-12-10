/**
 * The enquiry forms end in WhatsApp (academy decision, 2026-12-06).
 * wa.me is stubbed so the tests never leave this machine.
 */
import { expect, test, type Page } from "@playwright/test";

const stubWhatsApp = (page: Page) => page.context().route(/https:\/\/(wa\.me|api\.whatsapp\.com)\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<title>WhatsApp</title>" }));

async function fillDemo(page: Page, phone: string) {
  await page.goto("/free-demo-class");
  const form = page.locator("#book form");
  await form.getByLabel("Your name").fill("Asha");
  await form.getByLabel("WhatsApp number").fill(phone);
  await form.getByLabel("Last class you passed").selectOption("10-pending");
  await form.getByRole("checkbox").check();
  return form;
}

test.describe("enquiry forms open WhatsApp", () => {
  test("demo booking opens WhatsApp to the Kerala helpdesk with the details written in", async ({ page }) => {
    await stubWhatsApp(page);
    const form = await fillDemo(page, "98955 72077");
    const [popup] = await Promise.all([page.waitForEvent("popup"), form.getByRole("button", { name: "Request my demo class" }).click()]);
    const url = new URL(popup.url());
    expect(url.host).toBe("wa.me");
    expect(url.pathname).toBe("/919778068118");
    const text = url.searchParams.get("text")!;
    expect(text).toContain("free demo class");
    expect(text).toContain("Name: Asha");
    expect(text).toContain("WhatsApp: +919895572077");
    expect(text).toContain("Last class passed: 10th, some subjects pending");
    await expect(page.getByRole("status")).toContainText("Press send in WhatsApp");
    await expect(page.getByRole("link", { name: "Open WhatsApp again" })).toHaveAttribute("href", popup.url());
    // "Change my details" brings the form back.
    await page.getByRole("button", { name: "Change my details" }).click();
    await expect(page.locator("#book form")).toBeVisible();
  });

  test("a Gulf number goes to the UAE helpdesk", async ({ page }) => {
    await stubWhatsApp(page);
    const form = await fillDemo(page, "+971 50 123 4567");
    const [popup] = await Promise.all([page.waitForEvent("popup"), form.getByRole("button", { name: "Request my demo class" }).click()]);
    expect(new URL(popup.url()).pathname).toBe("/971502125961");
    await expect(page.getByRole("status")).toContainText("UAE helpdesk");
  });

  test("mistakes are shown beside each field, typing is kept, nothing opens", async ({ page }) => {
    let opened = false;
    page.on("popup", () => (opened = true));
    await page.goto("/free-demo-class");
    const form = page.locator("#book form");
    await form.getByLabel("Your name").fill("Asha");
    await form.getByLabel("WhatsApp number").fill("123");
    await form.getByRole("button", { name: "Request my demo class" }).click();
    await expect(form.getByRole("alert")).toContainText("check the highlighted fields");
    await expect(form.getByText("Please check the WhatsApp number.")).toBeVisible();
    await expect(form.getByText("Please tick the box")).toBeVisible();
    await expect(form.getByLabel("WhatsApp number")).toBeFocused();
    await expect(form.getByLabel("Your name")).toHaveValue("Asha");
    // Fixing a field clears its message.
    await form.getByLabel("WhatsApp number").fill("9895572077");
    await expect(form.getByText("Please check the WhatsApp number.")).toHaveCount(0);
    expect(opened).toBe(false);
  });

  test("Malayalam page writes a Malayalam message", async ({ page }) => {
    await stubWhatsApp(page);
    await page.goto("/ml/contact");
    const form = page.locator("form").filter({ has: page.locator("#contact-phone") });
    await form.locator("#contact-name").fill("ആശ");
    await form.locator("#contact-phone").fill("9895572077");
    await form.locator("#contact-consent").check();
    const [popup] = await Promise.all([page.waitForEvent("popup"), form.getByRole("button").last().click()]);
    expect(new URL(popup.url()).searchParams.get("text")).toContain("പേര്: ആശ");
  });
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });
  test("the form posts to the server and is redirected to WhatsApp", async ({ page }) => {
    let target = "";
    await page.context().route(/https:\/\/(wa\.me|api\.whatsapp\.com)\//, (r) => {
      target = r.request().url();
      return r.fulfill({ status: 200, contentType: "text/html", body: "<title>WhatsApp</title>" });
    });
    const form = await fillDemo(page, "9895572077");
    await form.getByRole("button", { name: "Request my demo class" }).click();
    await expect.poll(() => target).toContain("https://wa.me/919778068118?text=");
    expect(decodeURIComponent(target)).toContain("Name: Asha");
  });
  test("mistakes come back from the server with the typing kept", async ({ page }) => {
    await page.goto("/free-demo-class");
    const form = page.locator("#book form");
    await form.getByLabel("Your name").fill("Asha");
    await form.getByLabel("WhatsApp number").fill("123");
    await form.getByRole("button", { name: "Request my demo class" }).click();
    await expect(page.getByText("Please check the WhatsApp number.")).toBeVisible();
    await expect(page.locator("#book form").getByLabel("Your name")).toHaveValue("Asha");
  });
});
