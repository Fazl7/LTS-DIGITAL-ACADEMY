"use client";
/**
 * One small form for callbacks, demo bookings, exam alerts and the checker
 * hand-off. It ends in WhatsApp: the details are written into a ready message
 * to the right helpdesk (Gulf numbers go to the UAE helpdesk), and the
 * visitor presses send. The website stores nothing.
 *
 * Flows:
 * - JS on, valid: WhatsApp opens straight from the submit click (a new tab on
 *   computers, the app on phones; same tab if a popup blocker stops it). The
 *   form then shows "press send" with a button to open it again, and a copy
 *   goes to the team webhook in the background (if one is set).
 * - JS on, invalid: errors show at once beside each field, focus moves to
 *   the first one, and what was typed is kept.
 * - JS off: the form posts to the Server Action, which validates and
 *   redirects to WhatsApp, or returns the form with errors.
 */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitLead, type LeadState } from "@/app/(site)/[lang]/actions";
import type { Lang } from "@/i18n/config";
import { validateLead, type LeadSource } from "@/lib/leads";
import { LAST_CLASSES, helpdeskFor, leadMessage, waLink } from "@/lib/lead-message";
import { useFormAction } from "@/lib/use-form-action";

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
    viaWa: "This opens WhatsApp with your message ready. Just press send.",
    errors: {
      name: "Please write your name.",
      phone: "Please check the WhatsApp number.",
      consent: "Please tick the box so we may contact you.",
      details: "Please keep this short, without ID or bank numbers.",
      sensitive: "Please remove ID, Aadhaar or bank numbers. We never need them here.",
      rate: "Too many tries from this connection. Please wait a few minutes, or message us on WhatsApp.",
      form: "Something went wrong. Please message us on WhatsApp instead.",
    },
    fix: "Please check the highlighted fields.",
    sentH: "Your message is ready in WhatsApp",
    sent: (desk: string) => `Press send in WhatsApp so it reaches our ${desk}. A mentor will reply there.`,
    kerala: "Kerala helpdesk",
    uae: "UAE helpdesk",
    again: "Open WhatsApp again",
    edit: "Change my details",
    opening: "Opening WhatsApp…",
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
    viaWa: "സന്ദേശം തയ്യാറാക്കി WhatsApp തുറക്കും. സെൻഡ് അമർത്തിയാൽ മതി.",
    errors: {
      name: "ദയവായി പേര് എഴുതുക.",
      phone: "WhatsApp നമ്പർ ഒന്നു കൂടി നോക്കുക.",
      consent: "ബന്ധപ്പെടാൻ സമ്മതമാണെങ്കിൽ ബോക്സിൽ ടിക്ക് ചെയ്യുക.",
      details: "ചുരുക്കി എഴുതുക, ID, ബാങ്ക് നമ്പറുകൾ ഇല്ലാതെ.",
      sensitive: "ആധാർ, ID, ബാങ്ക് നമ്പറുകൾ നീക്കം ചെയ്യുക. ഇവിടെ അവ ആവശ്യമില്ല.",
      rate: "ഒരുപാട് തവണ ശ്രമിച്ചു. കുറച്ച് മിനിറ്റ് കഴിഞ്ഞ് ശ്രമിക്കുക, അല്ലെങ്കിൽ WhatsApp-ൽ സന്ദേശം അയക്കുക.",
      form: "എന്തോ പിശക് സംഭവിച്ചു. WhatsApp-ൽ സന്ദേശം അയക്കുക.",
    },
    fix: "അടയാളപ്പെടുത്തിയ ഭാഗങ്ങൾ ഒന്നു നോക്കുക.",
    sentH: "നിങ്ങളുടെ സന്ദേശം WhatsApp-ൽ തയ്യാറാണ്",
    sent: (desk: string) => `ഞങ്ങളുടെ ${desk}-ൽ എത്താൻ WhatsApp-ൽ സെൻഡ് അമർത്തുക. മെന്റർ അവിടെ മറുപടി നൽകും.`,
    kerala: "കേരള ഹെൽപ്‌ഡെസ്ക്",
    uae: "UAE ഹെൽപ്‌ഡെസ്ക്",
    again: "WhatsApp വീണ്ടും തുറക്കാം",
    edit: "വിവരങ്ങൾ മാറ്റാം",
    opening: "WhatsApp തുറക്കുന്നു…",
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
  /** Hidden values sent along (e.g. checker route). */
  hidden?: Record<string, string>;
  /** First line of the WhatsApp message. */
  whatsappText: string;
  privacyHref: string;
  idPrefix: string;
  /** Extra fields (e.g. programme and demo batch). Use option values that read well in the message. */
  children?: ReactNode;
}

const get = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

export function LeadForm({ lang, source, submitLabel, withName = true, withLastClass = true, withDetails = false, hidden = {}, whatsappText, privacyHref, idPrefix, children }: LeadFormProps) {
  // The Server Action is the form's action, so the form works with JS off.
  const { state, action } = useFormAction<LeadState>(submitLead, {});
  const c = copy[lang];
  const [clientErrors, setClientErrors] = useState<Record<string, string> | null>(null);
  const [sent, setSent] = useState<{ url: string; gulf: boolean } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const err = clientErrors ?? state.errors ?? {};
  const v = state.values ?? {};
  const id = (k: string) => `${idPrefix}-${k}`;
  const msg = (k: string) => {
    const e = err[k];
    return e ? ((c.errors as Record<string, string>)[e] ?? c.errors.form) : null;
  };
  const fieldErrors = Object.keys(err).filter((k) => k !== "form");
  const formError = err.form ? msg("form") : null;

  // Move focus to the first invalid field, or to the "press send" panel.
  useEffect(() => {
    if (sent) sentRef.current?.focus();
    else if (fieldErrors.length) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sent, clientErrors, state.errors]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (get(fd, "website")) return; // honeypot
    const values = { name: get(fd, "name"), phone: get(fd, "phone"), lastClass: get(fd, "lastClass"), details: get(fd, "details") };
    const check = validateLead({ ...values, consent: !!fd.get("consent"), source }, source !== "notifications");
    if (!check.ok) {
      setClientErrors(check.errors);
      return;
    }
    setClientErrors({});
    const desk = helpdeskFor(check.phone);
    const text = leadMessage(lang, whatsappText, {
      ...values,
      phone: check.phone,
      programme: get(fd, "programme"),
      slot: get(fd, "slot"),
      preferredTime: get(fd, "preferredTime"),
    });
    const url = waLink(desk.number, text);
    // Open WhatsApp now, inside the click, so popup blockers allow it.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    setSent({ url, gulf: desk.gulf });
    // Background copy to the team's webhook (if set); WhatsApp has already opened.
    fd.set("js", "1");
    submitLead({}, fd).catch(() => {});
  };

  // Clear a field's error as soon as the person edits it.
  const onInput = (e: FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (name && err[name]) setClientErrors({ ...err, [name]: "" });
  };

  if (sent) {
    return (
      <div className="notice lead-sent" role="status" tabIndex={-1} ref={sentRef}>
        <p>
          <strong>{c.sentH}</strong>
        </p>
        <p>{c.sent(sent.gulf ? c.uae : c.kerala)}</p>
        <div className="actions" style={{ marginTop: "0.75rem" }}>
          <a className="btn btn-primary" href={sent.url} target="_blank" rel="noopener noreferrer">
            {c.again}
          </a>
          <button type="button" className="btn btn-secondary" onClick={() => setSent(null)}>
            {c.edit}
          </button>
        </div>
      </div>
    );
  }

  const invalid = (k: string) => (msg(k) ? true : undefined);
  const describedBy = (...ids: (string | false)[]) => ids.filter(Boolean).join(" ") || undefined;

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} onInput={onInput} className="form" noValidate>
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
      {(formError || fieldErrors.some((k) => err[k])) && (
        <p className="notice notice-error" role="alert">
          {formError ?? c.fix}
        </p>
      )}
      {children}
      {withName && (
        <div className="field">
          <label htmlFor={id("name")}>{c.name}</label>
          <input id={id("name")} name="name" autoComplete="name" required maxLength={80} defaultValue={v.name} aria-invalid={invalid("name")} aria-describedby={describedBy(!!msg("name") && id("name-err"))} />
          {msg("name") && (
            <p className="field-err" id={id("name-err")}>
              {msg("name")}
            </p>
          )}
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
          aria-invalid={invalid("phone")}
          aria-describedby={describedBy(id("phone-hint"), !!msg("phone") && id("phone-err"))}
        />
        <p className="muted small" id={id("phone-hint")}>
          {c.phoneHint}
        </p>
        {msg("phone") && (
          <p className="field-err" id={id("phone-err")}>
            {msg("phone")}
          </p>
        )}
      </div>
      {withLastClass && (
        <div className="field">
          <label htmlFor={id("lastClass")}>{c.lastClass}</label>
          <select id={id("lastClass")} name="lastClass" defaultValue={v.lastClass ?? hidden.lastClass ?? ""}>
            {LAST_CLASSES[lang].map(([val, label]) => (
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
          <textarea
            id={id("details")}
            name="details"
            rows={3}
            maxLength={500}
            defaultValue={v.details}
            aria-invalid={invalid("details")}
            aria-describedby={describedBy(id("details-hint"), !!msg("details") && id("details-err"))}
          />
          <p className="muted small" id={id("details-hint")}>
            {c.detailsHint}
          </p>
          {msg("details") && (
            <p className="field-err" id={id("details-err")}>
              {msg("details")}
            </p>
          )}
        </div>
      )}
      <div className="check">
        <input type="checkbox" id={id("consent")} name="consent" required aria-invalid={invalid("consent")} aria-describedby={describedBy(!!msg("consent") && id("consent-err"))} />
        <label htmlFor={id("consent")} style={{ fontWeight: 400 }}>
          {c.consent} <a href={privacyHref}>{c.privacy}</a>
        </label>
      </div>
      {msg("consent") && (
        <p className="field-err" id={id("consent-err")}>
          {msg("consent")}
        </p>
      )}
      <button className="btn btn-primary" type="submit">
        {submitLabel}
      </button>
      <p className="muted small">{c.viaWa}</p>
    </form>
  );
}
