/**
 * robots.txt. Before launch (INDEXING unset) everything is disallowed; at
 * launch the public site is open and the review pages are not.
 */
import type { MetadataRoute } from "next";
import { SITE_URL, indexable } from "@/i18n/meta";

export default function robots(): MetadataRoute.Robots {
  if (!indexable()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/prototypes", "/media/", "/api/", "/eligibility-checker/share", "/ml/eligibility-checker/share"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
