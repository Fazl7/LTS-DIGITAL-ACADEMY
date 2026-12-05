/**
 * Payment policy check (spec v2 §9, phase 8): the site takes no payments and
 * no form asks for card, bank, UPI or ID details. Scans every form field name
 * in the app and components.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(__dirname, "..", "..");
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : /\.tsx$/.test(p) ? [p] : [];
  });

const FORBIDDEN = /^(card|cardnumber|cc|cvv|cvc|expiry|upi|upiid|vpa|ifsc|account|accountnumber|bank|aadhaar|aadhar|pan|passport|marks|marksheet|password)$/i;

describe("payment and ID policy", () => {
  const all = [...files(join(ROOT, "app")), ...files(join(ROOT, "components"))];
  const names = all.flatMap((f) => [...readFileSync(f, "utf8").matchAll(/\bname="([A-Za-z_-]+)"/g)].map((m) => ({ f, name: m[1] })));

  it("finds the site's forms", () => expect(names.length).toBeGreaterThan(5));
  it("no visitor form field asks for payment, bank, ID or marks details", () => {
    expect(names.filter((n) => FORBIDDEN.test(n.name.replace(/[-_]/g, "")))).toEqual([]);
  });
  it("no payment provider script or SDK is loaded", () => {
    const pkg = readFileSync(join(ROOT, "..", "package.json"), "utf8");
    expect(pkg).not.toMatch(/razorpay|stripe|paytm|payu|cashfree|phonepe/i);
    for (const f of all) expect(readFileSync(f, "utf8")).not.toMatch(/checkout\.razorpay|js\.stripe\.com|paytm/i);
  });
});
