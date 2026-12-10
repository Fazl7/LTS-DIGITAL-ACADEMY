import type { NextConfig } from "next";
import { legacyRedirects } from "./redirects/index";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // HTTPS only once deployed (localhost stays http).
  ...(process.env.NODE_ENV === "production" && process.env.SITE_URL?.startsWith("https://")
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]
    : []),
  // The strict, nonce-based Content-Security-Policy is set per request in src/proxy.ts (D-016).
];

const nextConfig: NextConfig = {
  // Cache Components is OFF on purpose: with it on, anything that reads the
  // request (e.g. checker answers in the URL) streams into a hidden <div>
  // that only JavaScript reveals, so no-JS visitors see the fallback.
  // Spec rule 7 requires real HTML with JS off. Measured 2026-12-05;
  // see docs/DECISIONS.md (D-002). Revisit before upgrading to Next 17.
  reactCompiler: true,
  experimental: {
    // inlineCss is OFF since phase 8: Next does not put the CSP nonce on the
    // inlined <style>, so a strict CSP would block it, and the stylesheet has
    // grown to ~50 KB, which caches better as a file (D-016).
    inlineCss: false,
    // One 404 page for all root layouts ((site)/[lang], (review)).
    globalNotFound: true,
  },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Pages renamed or removed on the new site itself (always on).
    const site = [
      { source: "/eligibility-checker/:path*", destination: "/courses", permanent: true as const },
      { source: "/ml/eligibility-checker/:path*", destination: "/ml/courses", permanent: true as const },
      { source: "/courses/subharti-teamlease-programs", destination: "/courses/subharti-university-online", permanent: true as const },
      { source: "/ml/courses/subharti-teamlease-programs", destination: "/ml/courses/subharti-university-online", permanent: true as const },
      // The level pages briefly lived under /programmes/; they are /courses/<level>.
      { source: "/programmes/:slug(10th|plus-two|degree|pg)", destination: "/courses/:slug", permanent: true as const },
      { source: "/ml/programmes/:slug(10th|plus-two|degree|pg)", destination: "/ml/courses/:slug", permanent: true as const },
    ];
    return [...site, ...(process.env.LEGACY_REDIRECTS === "on" ? legacyRedirects() : [])];
  },
};

export default nextConfig;
