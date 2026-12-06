import { describe, expect, it } from "vitest";
import { looksSensitive, normalisePhone, rateLimited, validateLead } from "./leads";

describe("WhatsApp numbers", () => {
  it("normalises Indian and Gulf numbers", () => {
    expect(normalisePhone("98955 72077")).toBe("+919895572077");
    expect(normalisePhone("+91 98955-72077")).toBe("+919895572077");
    expect(normalisePhone("09895572077")).toBe("+919895572077");
    expect(normalisePhone("+971 50 123 4567")).toBe("+971501234567");
    expect(normalisePhone("00966 55 123 4567")).toBe("+966551234567");
  });
  it("rejects junk", () => {
    expect(normalisePhone("12345")).toBeNull();
    expect(normalisePhone("call me")).toBeNull();
    expect(normalisePhone("<script>")).toBeNull();
  });
});

describe("lead validation (minimum data, consent)", () => {
  const ok = { name: "Asha", phone: "9895572077", lastClass: "10", details: "", consent: true, source: "callback" as const };
  it("needs consent", () => {
    expect(validateLead({ ...ok, consent: false })).toMatchObject({ ok: false, errors: { consent: "consent" } });
  });
  it("refuses ID and card numbers in free text", () => {
    expect(looksSensitive("my aadhaar 1234 5678 9012")).toBe(true);
    expect(looksSensitive("ABCDE1234F")).toBe(true);
    expect(validateLead({ ...ok, details: "card 4111 1111 1111 1111" })).toMatchObject({ ok: false });
    expect(validateLead(ok)).toEqual({ ok: true, phone: "+919895572077" });
  });
  it("rate-limits repeated submissions", () => {
    const key = `t-${Math.random()}`;
    const results = Array.from({ length: 6 }, () => rateLimited(key));
    expect(results.slice(0, 5).every((x) => !x)).toBe(true);
    expect(results[5]).toBe(true);
  });
});

import { helpdeskFor, leadMessage, waLink } from "./lead-message";

describe("WhatsApp enquiry message", () => {
  it("writes one line per filled field, with readable labels", () => {
    const t = leadMessage("en", "Hello, I requested a free demo class on the website.", { name: "Asha", phone: "+919895572077", lastClass: "10-pending", programme: "NIOS 10th (Secondary)", slot: "" });
    expect(t).toBe("Hello, I requested a free demo class on the website.\n\nName: Asha\nWhatsApp: +919895572077\nLast class passed: 10th, some subjects pending\nProgramme: NIOS 10th (Secondary)");
  });
  it("writes Malayalam labels on Malayalam pages", () => {
    expect(leadMessage("ml", "നമസ്കാരം", { name: "ആശ", phone: "+919895572077", lastClass: "12" })).toContain("അവസാനം ജയിച്ച ക്ലാസ്: പ്ലസ് ടു ജയിച്ചു");
  });
  it("sends Gulf numbers to the UAE helpdesk, others to Kerala", () => {
    expect(helpdeskFor("+971501234567")).toEqual({ number: "971502125961", gulf: true });
    expect(helpdeskFor("+966551234567").gulf).toBe(true);
    expect(helpdeskFor("+919895572077")).toEqual({ number: "917356532232", gulf: false });
    expect(helpdeskFor("+447700900123").gulf).toBe(false);
  });
  it("encodes the message into a wa.me link", () => {
    expect(waLink("917356532232", "Hi & bye\nName: A")).toBe("https://wa.me/917356532232?text=Hi%20%26%20bye%0AName%3A%20A");
  });
});
