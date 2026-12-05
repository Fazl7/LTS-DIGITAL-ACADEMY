/**
 * JSON-LD (spec v2 §8). Only verified facts: name, place (Udma, Kasaragod),
 * since 2020, WhatsApp number. Street address, geo and opening hours are
 * added when G07 / G02 are supplied, never guessed.
 */
import { WHATSAPP_DISPLAY } from "@/content/contact";
import { localePath, type Lang } from "@/i18n/config";
import { SITE_NAME, SITE_URL } from "@/i18n/meta";
import { getHours, getReviewSources } from "@/lib/trust";

const abs = (lang: Lang, p: string) => `${SITE_URL}${localePath(lang, p)}`;

export function orgJsonLd(lang: Lang) {
  const hours = getHours();
  const reviews = getReviewSources();
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${SITE_URL}/#org`,
    name: SITE_NAME,
    url: abs(lang, "/"),
    foundingDate: "2020",
    telephone: WHATSAPP_DISPLAY.replace(/\s/g, ""),
    address: { "@type": "PostalAddress", addressLocality: "Udma", addressRegion: "Kerala", addressCountry: "IN" }, // street address: G07
    // Verified: learners in Kerala and GCC Malayalis (spec §1).
    areaServed: ["Kerala", "Gulf Cooperation Council countries"],
    knowsLanguage: ["ml", "en"],
    ...(hours.length
      ? {
          openingHoursSpecification: hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS[h.day], opens: h.open, closes: h.close })),
        }
      : {}),
    ...(reviews[0]
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: reviews[0].rating, reviewCount: reviews[0].count, bestRating: 5 } }
      : {}),
  };
}

export function breadcrumbJsonLd(lang: Lang, crumbs: { label: string; path: string }[], home: string) {
  const all = [{ label: home, path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(lang, c.path) })),
  };
}

export function courseJsonLd(lang: Lang, p: { slug: string; name: string; description: string; provider: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: p.name,
    description: p.description,
    url: abs(lang, `/courses/${p.slug}`),
    inLanguage: lang === "ml" ? "ml" : "en",
    provider: { "@id": `${SITE_URL}/#org` },
    // The awarding board/university, named as a plain organisation: approval
    // status lives on /approvals-validity only (spec rule 4).
    educationalCredentialAwarded: p.provider,
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}
