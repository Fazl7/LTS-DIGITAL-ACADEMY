"use server";
/**
 * Public form actions: callback, demo booking, brochure, checker hand-off.
 * Every submission is validated and rate-limited on the server. The website
 * stores nothing (no database): the enquiry is written into a WhatsApp
 * message the visitor sends to the academy, and, if LEADS_WEBHOOK_URL is
 * set, a copy is posted to the team's own inbox or sheet.
 */
import { headers } from "next/headers";
import { LEAD_SOURCES, deliverLead, leadWhatsappText, rateLimited, validateLead, type LeadSource } from "@/lib/leads";

export interface LeadState {
  ok?: boolean;
  errors?: Record<string, string>;
  values?: Record<string, string>;
  /** Pre-filled WhatsApp message for the confirmation step. */
  whatsappText?: string;
  /** A copy reached the team's webhook; otherwise the WhatsApp step is how they hear. */
  delivered?: boolean;
}

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

export async function submitLead(_: LeadState, fd: FormData): Promise<LeadState> {
  const values = { name: s(fd, "name"), phone: s(fd, "phone"), lastClass: s(fd, "lastClass"), details: s(fd, "details") };
  // Demo booking extras: stream and slot are choices from our own lists, kept with the enquiry.
  const extras = [
    s(fd, "programme") && `Programme: ${s(fd, "programme").slice(0, 60)}`,
    s(fd, "slot") && `Slot: ${s(fd, "slot").slice(0, 80)}`,
    s(fd, "preferredTime") && `Preferred time: ${s(fd, "preferredTime").slice(0, 40)}`,
  ].filter(Boolean);
  // Honeypot: real people never fill this hidden field.
  if (s(fd, "website")) return { ok: true, values };
  const source = s(fd, "source") as LeadSource;
  if (!(LEAD_SOURCES as readonly string[]).includes(source)) return { errors: { form: "form" }, values };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  if (rateLimited(`lead:${ip}`)) return { errors: { form: "rate" }, values };

  const needName = source !== "notifications";
  const v = validateLead({ ...values, consent: !!fd.get("consent"), source }, needName);
  if (!v.ok) return { errors: v.errors, values };

  const lead = {
    source,
    name: values.name.slice(0, 80) || null,
    phone: v.phone,
    lastClass: values.lastClass.slice(0, 40) || null,
    details: [values.details.slice(0, 500), ...extras].filter(Boolean).join("\n") || null,
  };
  const delivered = await deliverLead(lead);
  const ml = s(fd, "lang") === "ml";
  const whatsappText = leadWhatsappText(s(fd, "whatsappText").slice(0, 600), lead, ml ? { name: "പേര്", lastClass: "അവസാനം ജയിച്ച ക്ലാസ്" } : { name: "Name", lastClass: "Last class passed" });
  return { ok: true, values, whatsappText, delivered };
}
