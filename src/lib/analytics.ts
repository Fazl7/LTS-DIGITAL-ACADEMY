/**
 * Cookieless analytics (spec v2 §8: Plausible or PostHog, cookieless),
 * off unless configured. Set at launch (phase 10):
 *   ANALYTICS_SRC     e.g. https://plausible.io/js/script.js (or a self-hosted copy)
 *   ANALYTICS_DOMAIN  the site's domain as registered with the analytics service
 * The script origin is added to the CSP automatically (src/proxy.ts).
 */
export function analyticsConfig(): { src: string; domain: string; origin: string } | null {
  const src = process.env.ANALYTICS_SRC ?? "";
  const domain = process.env.ANALYTICS_DOMAIN ?? "";
  if (!/^https:\/\/[^\s"'<>]+$/.test(src) || !/^[a-z0-9.-]+$/i.test(domain)) return null;
  return { src, domain, origin: new URL(src).origin };
}
