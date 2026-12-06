"use server";
/**
 * Public enquiry forms: callback, demo booking, exam alerts, checker hand-off.
 * The website stores nothing. Every form ends in WhatsApp: the details are
 * written into a ready message to the right helpdesk and the visitor presses
 * send.
 *
 * - With JavaScript, the browser validates and opens WhatsApp straight from
 *   the submit click (popup blockers allow it only there), then calls this
 *   action in the background with js=1 so a copy can go to LEADS_WEBHOOK_URL.
 * - Without JavaScript, the form posts here; on success we redirect the
 *   browser to WhatsApp (CSP form-action allows wa.me for exactly this).
 */
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LEAD_SOURCES, deliverLead, rateLimited, validateLead, type LeadSource } from "@/lib/leads";
import { helpdeskFor, leadMessage, waLink } from "@/lib/lead-message";

export interface LeadState {
  ok?: boolean;
  errors?: Record<string, string>;
  values?: Record<string, string>;
  /** WhatsApp link with the message written in. */
  waUrl?: string;
}

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

export async function submitLead(_: LeadState, fd: FormData): Promise<LeadState> {
  const values = { name: s(fd, "name"), phone: s(fd, "phone"), lastClass: s(fd, "lastClass"), details: s(fd, "details") };
  const js = s(fd, "js") === "1";
  const lang = s(fd, "lang") === "ml" ? "ml" : "en";
  // Honeypot: real people never fill this hidden field.
  if (s(fd, "website")) return { ok: true, values };
  const source = s(fd, "source") as LeadSource;
  if (!(LEAD_SOURCES as readonly string[]).includes(source)) return { errors: { form: "form" }, values };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  if (rateLimited(`lead:${ip}`)) return { errors: { form: "rate" }, values };

  const v = validateLead({ ...values, consent: !!fd.get("consent"), source }, source !== "notifications");
  if (!v.ok) return { errors: v.errors, values };

  const fields = {
    name: values.name,
    phone: v.phone,
    lastClass: values.lastClass,
    programme: s(fd, "programme"),
    slot: s(fd, "slot"),
    preferredTime: s(fd, "preferredTime"),
    details: values.details,
  };
  const text = leadMessage(lang, s(fd, "whatsappText"), fields);
  const waUrl = waLink(helpdeskFor(v.phone).number, text);

  await deliverLead({ source, name: values.name.slice(0, 80) || null, phone: v.phone, lastClass: values.lastClass.slice(0, 40) || null, details: text });
  if (!js) redirect(waUrl);
  return { ok: true, values, waUrl };
}
