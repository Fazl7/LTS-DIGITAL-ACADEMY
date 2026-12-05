"use client";
import { useFormAction } from "@/lib/use-form-action";
/**
 * One small form for callbacks, demo bookings, brochure and checker hand-off.
 * Asks only for what the spec allows, with the consent line beside the
 * button. Works with JS off (plain POST to the Server Action). Nothing is
 * stored by the website: the last step sends the enquiry on WhatsApp.
 */
import { useEffect, type ReactNode } from "react";
import { submitLead, type LeadState } from "@/app/(site)/[lang]/actions";
import type { Lang } from "@/i18n/config";
import type { LeadSource } from "@/lib/leads";
import { WHATSAPP_NUMBER as WA } from "@/content/contact";

const copy = {
  en: {
    name: "Your name",
    phone: "WhatsApp number",
    phoneHint: "With country code if you are outside India, e.g. +971 50 123 4567",
    lastClass: "Last class you passed",
    details: "Anything we should know? (optional)",
    detailsHint: "Please don't type ID, Aadhaar or bank numbers.",
    consent: "I agree that Live to Smile may contact me on WhatsApp about my studies. I can ask them to delete my details at any time.",
    privacy: "Privacy policy",
    errors: {
      name: "Please write your name.",
      phone: "Please check the WhatsApp number.",
      consent: "Please tick the box so we may contact you.",
      details: "Please keep this short, without ID or bank numbers.",
      sensitive: "Please remove ID, Aadhaar or bank numbers. We never need them here.",
      rate: "Too many tries from this connection. Please wait a few minutes, or message us on WhatsApp.",
      store: "Sorry, we couldn't save this. Please message us on WhatsApp instead.",
      form: "Something went wrong. Please message us on WhatsApp instead.",
    },
    thanks: "Thank you. A mentor will message you on WhatsApp.",
    lastStep: "One last step: send this on WhatsApp so a mentor sees it. The message is already written for you.",
    confirm: "Send it on WhatsApp now",
    sending: "Sending…",
    classes: [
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
  },
  ml: {
    name: "നിങ്ങളുടെ പേര്",
    phone: "WhatsApp നമ്പർ",
    phoneHint: "ഇന്ത്യക്ക് പുറത്താണെങ്കിൽ കൺട്രി കോഡ് ചേർക്കുക, ഉദാ. +971 50 123 4567",
    lastClass: "അവസാനം ജയിച്ച ക്ലാസ്",
    details: "ഞങ്ങൾ അറിയേണ്ടതെന്തെങ്കിലും? (നിർബന്ധമില്ല)",
    detailsHint: "ആധാർ, ID, ബാങ്ക് നമ്പറുകൾ എഴുതരുത്.",
    consent: "എന്റെ പഠനവുമായി ബന്ധപ്പെട്ട് ലിവ് ടു സ്മൈൽ എന്നെ WhatsApp-ൽ ബന്ധപ്പെടുന്നതിൽ എനിക്ക് സമ്മതമാണ്. എപ്പോൾ വേണമെങ്കിലും എന്റെ വിവരങ്ങൾ നീക്കം ചെയ്യാൻ ആവശ്യപ്പെടാം.",
    privacy: "സ്വകാര്യതാ നയം",
    errors: {
      name: "ദയവായി പേര് എഴുതുക.",
      phone: "WhatsApp നമ്പർ ഒന്നു കൂടി നോക്കുക.",
      consent: "ബന്ധപ്പെടാൻ സമ്മതമാണെങ്കിൽ ബോക്സിൽ ടിക്ക് ചെയ്യുക.",
      details: "ചുരുക്കി എഴുതുക, ID, ബാങ്ക് നമ്പറുകൾ ഇല്ലാതെ.",
      sensitive: "ആധാർ, ID, ബാങ്ക് നമ്പറുകൾ നീക്കം ചെയ്യുക. ഇവിടെ അവ ആവശ്യമില്ല.",
      rate: "ഒരുപാട് തവണ ശ്രമിച്ചു. കുറച്ച് മിനിറ്റ് കഴിഞ്ഞ് ശ്രമിക്കുക, അല്ലെങ്കിൽ WhatsApp-ൽ സന്ദേശം അയക്കുക.",
      store: "ക്ഷമിക്കണം, സേവ് ചെയ്യാൻ കഴിഞ്ഞില്ല. WhatsApp-ൽ സന്ദേശം അയക്കുക.",
      form: "എന്തോ പിശക് സംഭവിച്ചു. WhatsApp-ൽ സന്ദേശം അയക്കുക.",
    },
    thanks: "നന്ദി. ഒരു മെന്റർ WhatsApp-ൽ ബന്ധപ്പെടും.",
    lastStep: "ഒരു ചുവട് കൂടി: മെന്റർ കാണാൻ ഇത് WhatsApp-ൽ അയക്കുക. സന്ദേശം തയ്യാറാണ്.",
    confirm: "ഇപ്പോൾ WhatsApp-ൽ അയക്കാം",
    sending: "അയക്കുന്നു…",
    classes: [
      ["", "തിരഞ്ഞെടുക്കുക…"],
      ["below-8", "8-ാം ക്ലാസിന് താഴെ"],
      ["8", "8-ാം ക്ലാസ്"],
      ["10-pending", "10-ാം ക്ലാസ്, ചില വിഷയങ്ങൾ ബാക്കി"],
      ["10", "10-ാം ക്ലാസ് ജയിച്ചു"],
      ["12-pending", "പ്ലസ് ടു, ചില വിഷയങ്ങൾ ബാക്കി"],
      ["12", "പ്ലസ് ടു ജയിച്ചു"],
      ["degree", "ഡിഗ്രി"],
      ["unsure", "ഉറപ്പില്ല"],
    ],
  },
};

export interface LeadFormProps {
  lang: Lang;
  source: LeadSource;
  submitLabel: string;
  /** Fields beyond phone. */
  withName?: boolean;
  withLastClass?: boolean;
  withDetails?: boolean;
  /** Hidden values sent along (e.g. demo slot, checker route). */
  hidden?: Record<string, string>;
  /** The WhatsApp message offered after saving. */
  whatsappText: string;
  privacyHref: string;
  idPrefix: string;
  children?: ReactNode;
  /** Shown after a successful submit, above the WhatsApp button. */
  success?: ReactNode;
  /** Called after a successful submit (client side). */
  onSuccess?: () => void;
  /** Hide the WhatsApp confirmation (e.g. alert opt-ins). */
  noWhatsappConfirm?: boolean;
}

export function LeadForm({ lang, source, submitLabel, withName = true, withLastClass = true, withDetails = false, hidden = {}, whatsappText, privacyHref, idPrefix, children, success, onSuccess, noWhatsappConfirm = false }: LeadFormProps) {
  const { state, action, onSubmit, pending } = useFormAction<LeadState>(submitLead, {});
  const c = copy[lang];
  const v = state.values ?? {};
  const err = state.errors ?? {};
  const id = (k: string) => `${idPrefix}-${k}`;
  useEffect(() => {
    if (state.ok) onSuccess?.();
  }, [state.ok, onSuccess]);
  const msg = (k: string) => {
    const e = err[k];
    return e ? (c.errors as Record<string, string>)[e] ?? c.errors.form : null;
  };

  if (state.ok) {
    return (
      <div className="notice" role="status">
        <p>{state.delivered ? c.thanks : c.lastStep}</p>
        {success}
        {(!noWhatsappConfirm || !state.delivered) && (
        <p style={{ marginTop: "0.75rem" }}>
          <a className="btn btn-primary" href={`https://wa.me/${WA}?text=${encodeURIComponent(state.whatsappText ?? whatsappText)}`} rel="noopener noreferrer">
            {c.confirm}
          </a>
        </p>
        )}
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} className="form" noValidate>
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="whatsappText" value={whatsappText} />
      {Object.entries(hidden).map(([k, val]) => (
        <input key={k} type="hidden" name={k} value={val} />
      ))}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {(msg("form") || msg("rate") || msg("store")) && (
        <p className="notice notice-error" role="alert">
          {msg("form") ?? msg("rate") ?? msg("store")}
        </p>
      )}
      {children}
      {withName && (
        <div className="field">
          <label htmlFor={id("name")}>{c.name}</label>
          <input id={id("name")} name="name" autoComplete="given-name" required maxLength={80} defaultValue={v.name} aria-invalid={!!err.name || undefined} aria-describedby={err.name ? id("name-err") : undefined} />
          {msg("name") && <p className="field-err" id={id("name-err")}>{msg("name")}</p>}
        </div>
      )}
      <div className="field">
        <label htmlFor={id("phone")}>{c.phone}</label>
        <input
          id={id("phone")}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={22}
          defaultValue={v.phone}
          aria-invalid={!!err.phone || undefined}
          aria-describedby={`${id("phone-hint")}${err.phone ? ` ${id("phone-err")}` : ""}`}
        />
        <p className="muted small" id={id("phone-hint")}>
          {c.phoneHint}
        </p>
        {msg("phone") && <p className="field-err" id={id("phone-err")}>{msg("phone")}</p>}
      </div>
      {withLastClass && (
        <div className="field">
          <label htmlFor={id("lastClass")}>{c.lastClass}</label>
          <select id={id("lastClass")} name="lastClass" defaultValue={v.lastClass ?? hidden.lastClass ?? ""}>
            {c.classes.map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>
        </div>
      )}
      {withDetails && (
        <div className="field">
          <label htmlFor={id("details")}>{c.details}</label>
          <textarea id={id("details")} name="details" rows={3} maxLength={500} defaultValue={v.details} aria-describedby={id("details-hint")} />
          <p className="muted small" id={id("details-hint")}>
            {c.detailsHint}
          </p>
          {msg("details") && <p className="field-err">{msg("details")}</p>}
        </div>
      )}
      <div className="check">
        <input type="checkbox" id={id("consent")} name="consent" required aria-invalid={!!err.consent || undefined} />
        <label htmlFor={id("consent")} style={{ fontWeight: 400 }}>
          {c.consent} <a href={privacyHref}>{c.privacy}</a>
        </label>
      </div>
      {msg("consent") && <p className="field-err">{msg("consent")}</p>}
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? c.sending : submitLabel}
      </button>
    </form>
  );
}
