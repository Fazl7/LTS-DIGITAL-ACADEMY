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
