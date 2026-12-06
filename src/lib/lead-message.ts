/**
 * The enquiry forms end in WhatsApp: the visitor's details are written into
 * a ready message to the right helpdesk, and the visitor presses send in
 * WhatsApp. Shared by the browser (opens WhatsApp straight from the submit
 * click) and the Server Action (redirects there when JavaScript is off), so
 * both write exactly the same message.
 */
import type { Lang } from "@/i18n/config";
import { UAE_WHATSAPP_NUMBER, WHATSAPP_NUMBER } from "@/content/contact";

/** "Last class you passed" choices: value -> label. */
export const LAST_CLASSES: Record<Lang, [string, string][]> = {
  en: [
    ["", "Choose…"],
    ["below-8", "Below 8th"],
    ["8", "8th"],
    ["10-pending", "10th, some subjects pending"],
    ["10", "10th passed"],
    ["12-pending", "Plus Two, some subjects pending"],
    ["12", "Plus Two passed"],
    ["degree", "Degree"],
    ["unsure", "Not sure"],
  ],
  ml: [
    ["", "തിരഞ്ഞെടുക്കുക…"],
    ["below-8", "എട്ടാം ക്ലാസിന് താഴെ"],
    ["8", "എട്ടാം ക്ലാസ്"],
    ["10-pending", "പത്താം ക്ലാസ്, ചില വിഷയങ്ങൾ ബാക്കി"],
    ["10", "പത്താം ക്ലാസ് ജയിച്ചു"],
    ["12-pending", "പ്ലസ് ടു, ചില വിഷയങ്ങൾ ബാക്കി"],
    ["12", "പ്ലസ് ടു ജയിച്ചു"],
    ["degree", "ഡിഗ്രി"],
    ["unsure", "ഉറപ്പില്ല"],
  ],
};

const LABELS: Record<Lang, Record<string, string>> = {
  en: { name: "Name", phone: "WhatsApp", lastClass: "Last class passed", programme: "Programme", slot: "Demo batch", preferredTime: "Preferred time", details: "Note" },
  ml: { name: "പേര്", phone: "WhatsApp", lastClass: "അവസാനം ജയിച്ച ക്ലാസ്", programme: "കോഴ്സ്", slot: "ഡെമോ ബാച്ച്", preferredTime: "സൗകര്യപ്രദമായ സമയം", details: "കുറിപ്പ്" },
};

export interface LeadFields {
  name?: string;
  /** Normalised, with country code (+91…). */
  phone: string;
  lastClass?: string;
  programme?: string;
  slot?: string;
  preferredTime?: string;
  details?: string;
}

const clean = (s: string | undefined, max: number) => (s ?? "").replace(/\s+/g, " ").trim().slice(0, max);

/** Greeting line first, then one line per filled field. */
export function leadMessage(lang: Lang, greeting: string, f: LeadFields): string {
  const L = LABELS[lang];
  const classLabel = f.lastClass ? (LAST_CLASSES[lang].find(([v]) => v === f.lastClass)?.[1] ?? f.lastClass) : "";
  const fields = [
    f.name && `${L.name}: ${clean(f.name, 80)}`,
    `${L.phone}: ${f.phone}`,
    classLabel && `${L.lastClass}: ${clean(classLabel, 60)}`,
    f.programme && `${L.programme}: ${clean(f.programme, 80)}`,
    f.slot && `${L.slot}: ${clean(f.slot, 120)}`,
    f.preferredTime && `${L.preferredTime}: ${clean(f.preferredTime, 60)}`,
    f.details && `${L.details}: ${clean(f.details, 500)}`,
  ].filter(Boolean);
  return [clean(greeting, 300), "", ...fields].join("\n").slice(0, 1200);
}

/** Gulf (GCC) numbers go to the UAE helpdesk; everyone else to the Kerala helpdesk. */
const GCC = ["971", "966", "974", "968", "965", "973"];
export function helpdeskFor(phone: string): { number: string; gulf: boolean } {
  const d = phone.replace(/\D/g, "");
  const gulf = GCC.some((c) => d.startsWith(c));
  return { number: gulf ? UAE_WHATSAPP_NUMBER : WHATSAPP_NUMBER, gulf };
}

export const waLink = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
