/**
 * Lead capture rules (spec v2 §6, §9): minimum data only (name, WhatsApp
 * number, last passed class), explicit consent, server-side validation,
 * rate limiting. No marks sheets, ID numbers or payment details, ever.
 */
export const LEAD_SOURCES = ["checker", "callback", "demo", "brochure", "notifications", "assistant"] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

/** Normalise to digits with country code. 10 digits = India. Returns null if not a plausible WhatsApp number. */
export function normalisePhone(raw: string): string | null {
  const s = raw.trim();
  if (!/^[+\d][\d\s()-]{6,20}$/.test(s)) return null;
  let d = s.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.length === 10 && /^[6-9]/.test(d)) d = `91${d}`;
  if (d.length === 11 && d.startsWith("0")) d = `91${d.slice(1)}`;
  if (d.length < 11 || d.length > 15) return null;
  return `+${d}`;
}

/** Things we must never store, even if typed into a free-text box. */
const SENSITIVE = [
  /\b\d{4}\s?\d{4}\s?\d{4}\b/, // Aadhaar-like 12 digits
  /\b[A-Z]{5}\d{4}[A-Z]\b/i, // PAN
  /\b(?:\d[ -]?){13,19}\b/, // card-like numbers
  /\bcvv\b/i,
];
export const looksSensitive = (s: string) => SENSITIVE.some((r) => r.test(s));

export interface LeadInput {
  name: string;
  phone: string;
  lastClass: string;
  details: string;
  consent: boolean;
  source: LeadSource;
}

export function validateLead(i: LeadInput, needName = true): { ok: true; phone: string } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const phone = normalisePhone(i.phone);
  if (!phone) errors.phone = "phone";
  if (needName && (i.name.trim().length < 2 || i.name.length > 80)) errors.name = "name";
  if (!i.consent) errors.consent = "consent";
  if (i.details.length > 500) errors.details = "details";
  if (looksSensitive(i.details) || looksSensitive(i.name)) errors.details = "sensitive";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, phone: phone! };
}

/* Per-server rate limit: 5 submissions per 10 minutes per client key. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 600_000): boolean {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) for (const k of [...hits.keys()].slice(0, 1000)) hits.delete(k);
  return arr.length > max;
}

/* ---------------- delivery (no database) ---------------- */

export interface Lead {
  source: LeadSource;
  name: string | null;
  phone: string;
  lastClass: string | null;
  details: string | null;
}

/** The enquiry written into the WhatsApp message the visitor sends, so it reaches the team with no storage on our side. */
export function leadWhatsappText(base: string, l: Omit<Lead, "phone" | "source">, labels: { name: string; lastClass: string }): string {
  return [base, l.name && `${labels.name}: ${l.name}`, l.lastClass && `${labels.lastClass}: ${l.lastClass}`, l.details].filter(Boolean).join("\n").slice(0, 900);
}

/**
 * Optional copy to the team: POST the lead as JSON to LEADS_WEBHOOK_URL
 * (https only, e.g. a form-to-email or sheet endpoint the academy controls).
 * Nothing is stored by the website itself. Returns true when delivered.
 */
export async function deliverLead(lead: Lead, url = process.env.LEADS_WEBHOOK_URL): Promise<boolean> {
  if (!url || !url.startsWith("https://")) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...lead, consent: true, at: new Date().toISOString() }),
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
