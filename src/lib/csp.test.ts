import { describe, expect, it } from "vitest";
import { buildCsp, newNonce } from "./csp";
import { analyticsConfig } from "./analytics";

describe("content security policy", () => {
  const csp = buildCsp("abc", { dev: false });
  it("allows scripts only by nonce, never inline or eval in production", () => {
    expect(csp).toContain("script-src 'self' 'nonce-abc' 'strict-dynamic'");
    expect(csp).not.toMatch(/script-src[^;]*('unsafe-inline'|'unsafe-eval')/);
  });
  it("blocks framing, plugins and foreign form targets", () => {
    for (const d of ["frame-ancestors 'none'", "object-src 'none'", "form-action 'self' https://wa.me https://api.whatsapp.com", "base-uri 'self'"]) expect(csp).toContain(d);
  });
  it("relaxes only the review pages", () => expect(buildCsp("n", { dev: false, review: true })).toContain("script-src 'self' 'unsafe-inline'"));
  it("adds the analytics origin to connect-src only when configured", () => {
    expect(csp).toContain("connect-src 'self';");
    expect(buildCsp("n", { dev: false, analyticsOrigin: "https://plausible.io" })).toContain("connect-src 'self' https://plausible.io");
  });
  it("makes unpredictable nonces", () => {
    const a = newNonce();
    expect(a).toMatch(/^[A-Za-z0-9+/]{22}==$/);
    expect(newNonce()).not.toBe(a);
  });
  it("ignores unsafe analytics settings", () => {
    process.env.ANALYTICS_SRC = "javascript:alert(1)";
    process.env.ANALYTICS_DOMAIN = "livetosmile.in";
    expect(analyticsConfig()).toBeNull();
    process.env.ANALYTICS_SRC = "https://plausible.io/js/script.js";
    expect(analyticsConfig()?.origin).toBe("https://plausible.io");
    delete process.env.ANALYTICS_SRC;
    delete process.env.ANALYTICS_DOMAIN;
  });
});
