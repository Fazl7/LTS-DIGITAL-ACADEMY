"use client";
/**
 * Eligibility & credit-transfer checker (spec v2 §6). Prototypes show steps
 * 1–2; the real page (`full`) adds step 3 (goal) and step 4 (how you'd like
 * to study), then, only at the end, a WhatsApp number with a consent line.
 *
 * Progressive enhancement:
 *  - No JS: a plain GET form. "Continue" submits, the server re-renders with
 *    the answers from the URL, and the next step + path appear.
 *  - JS: answers update instantly, the Smile Path redraws, the URL is kept in
 *    sync (shareable, survives refresh), and focus moves to the next step.
 * Nothing is sent to a server; no contact details are asked for here.
 */
import { useId, useRef, useState, type FormEvent } from "react";
import { useLocalStorage, useMounted } from "@/lib/client-store";
import { homeCopy } from "@/content/copy/home";
import type { Direction } from "@/design/tokens";
import {
  ATTEMPTED,
  BOARD,
  GOAL,
  LAST,
  MODE,
  PENDING,
  needsPendingStep,
  recommend,
  routeView,
  type Answers,
  type Lang,
} from "@/lib/checker/engine";
import { checkedOnLabel } from "@/lib/content/publish";
import { SmilePath, type PathStop } from "@/components/smile-path/SmilePath";
import { LeadForm } from "@/components/site/LeadForm";

interface Props {
  lang: Lang;
  variant: Direction;
  initial: Answers;
  /** Params to carry through a no-JS submit (lang, theme, start). */
  keep: Record<string, string>;
  action: string;
  /** Real checker page: steps 3–4, final route, contact, share, save. */
  full?: boolean;
  privacyHref?: string;
  shareHref?: string;
}

const KEYS = ["last", "pending", "board", "attempted", "goal", "mode"] as const;
const qs = (a: Answers) => {
  const q = new URLSearchParams();
  for (const k of KEYS) if (a[k]) q.set(k, a[k]!);
  return q.toString();
};

type Step2Key = "pending" | "board" | "attempted";

export function Checker({ lang, variant, initial, keep, action, full = false, privacyHref = "/privacy-policy", shareHref }: Props) {
  const t = homeCopy[lang].checker;
  const hero = homeCopy[lang].hero;
  const [a, setA] = useState<Answers>(initial);
  const step2Ref = useRef<HTMLFieldSetElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const [savedNote, setSavedNote] = useState(false);
  const mounted = useMounted();
  // Saved route (spec §6 "saved route"): offer to continue on this phone.
  const [savedRaw, saveRoute] = useLocalStorage("lts-route");
  const savedAnswers = (() => {
    if (!full || initial.last || !savedRaw) return null;
    try {
      return new URLSearchParams(JSON.parse(savedRaw).answers).toString();
    } catch {
      return null;
    }
  })();

  const rec = recommend(a, lang);
  const showStep2 = Boolean(a.last);
  const pendingNeeded = needsPendingStep(a.last);
  const showStep34 = full && rec !== null;
  const complete = showStep34 && Boolean(a.goal && a.mode);

  function update(next: Answers) {
    const clean: Answers = needsPendingStep(next.last)
      ? next
      : { last: next.last, goal: next.goal, mode: next.mode };
    setA(clean);
    const url = new URL(window.location.href);
    for (const k of KEYS) {
      const v = clean[k];
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    }
    window.history.replaceState(null, "", url);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (rec) resultRef.current?.focus();
    else if (a.last) step2Ref.current?.querySelector<HTMLElement>("legend")?.focus();
  }

  // Path: start where the learner is, then the route's real milestones.
  const route = rec?.route ?? routeView("nios-secondary", lang);
  const stops: PathStop[] = [
    { id: "start", label: a.last ? t.last[a.last] : hero.pathStart, kind: "start" },
    ...route.milestones.map((m, i, all) => ({
      id: m.id,
      label: m.label,
      kind: i === all.length - 1 ? ("goal" as const) : ("step" as const),
    })),
  ];

  const radio = <K extends keyof Answers>(name: K, value: string, label: string) => (
    <label className="opt" key={value}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={a[name] === value}
        onChange={() => update({ ...a, [name]: value })}
      />
      <span>{label}</span>
    </label>
  );

  return (
    <div className="checker">
      <form method="get" action={`${action}#checker`} onSubmit={onSubmit} className="checker-form" noValidate>
        {Object.entries(keep).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}

        <fieldset className="step">
          <legend tabIndex={-1}>
            <span className="step-count">{t.stepOf(1, 4)}</span>
            <span className="step-q">{t.q1}</span>
          </legend>
          <div className="opts">{LAST.map((v) => radio("last", v, t.last[v]))}</div>
        </fieldset>

        {showStep2 && (
          <fieldset className="step" ref={step2Ref}>
            <legend tabIndex={-1}>
              <span className="step-count">{t.stepOf(2, 4)}</span>
              <span className="step-q">{t.q2}</span>
            </legend>
            {pendingNeeded ? (
              (
                [
                  ["pending", t.pendingQ, PENDING, t.pending],
                  ["board", t.boardQ, BOARD, t.board],
                  ["attempted", t.attemptedQ, ATTEMPTED, t.attempted],
                ] as [Step2Key, string, readonly string[], Record<string, string>][]
              ).map(([name, q, values, labels]) => (
                <fieldset className="substep" key={name}>
                  <legend>{q}</legend>
                  <div className="opts opts-row">{values.map((v) => radio(name, v, labels[v]))}</div>
                </fieldset>
              ))
            ) : (
              <p className="step-skip">{t.q2Skip}</p>
            )}
          </fieldset>
        )}

        {showStep34 && (
          <>
            <fieldset className="step">
              <legend tabIndex={-1}>
                <span className="step-count">{t.stepOf(3, 4)}</span>
                <span className="step-q">{t.q3}</span>
              </legend>
              <div className="opts">{GOAL.map((v) => radio("goal", v, t.goal[v]))}</div>
            </fieldset>
            <fieldset className="step">
              <legend tabIndex={-1}>
                <span className="step-count">{t.stepOf(4, 4)}</span>
                <span className="step-q">{t.q4}</span>
              </legend>
              <div className="opts">{MODE.map((v) => radio("mode", v, t.mode[v]))}</div>
            </fieldset>
          </>
        )}

        {savedAnswers && !a.last && (
          <p>
            <a href={`${action}?${savedAnswers}#checker`}>{lang === "ml" ? "സേവ് ചെയ്ത വഴി തുടരാം" : "Continue your saved route"}</a>
          </p>
        )}

        {/* Always present: without JS this is the only way to move on or change an answer. */}
        <button type="submit" className="btn btn-secondary">
          {t.next}
        </button>
      </form>

      <div className="checker-side">
        <SmilePath
          stops={stops}
          variant={variant}
          title={t.pathTitle}
          youAreHere={hero.youAreHere}
          titleId={`${uid}-path`}
          // Re-key so the path redraws when the route changes.
          key={`${route.id}-${a.last ?? "none"}`}
        />

        {rec && (
          <div className="result" ref={resultRef} tabIndex={-1} aria-live="polite">
            <p className="result-kicker">{complete ? t.finalKicker : t.soFar}</p>
            <p className="result-route">{rec.route.name}</p>
            {rec.cheaperOrFasterElsewhere && <p className="result-honest">{t.notOurs}</p>}
            <ul className="result-reasons">
              {rec.reasons.map((r) => (
                <li key={r.text}>{r.text}</li>
              ))}
            </ul>
            {rec.alternatives.length > 0 && (
              <p className="result-alt">
                {t.alsoConsider}: {rec.alternatives.map((x) => x.name).join(", ")}
              </p>
            )}
            <p className="result-caution">{rec.cautions.join(" ")}</p>
            {!complete && <p className="result-next">{t.upNext}</p>}
            <details className="result-sources">
              <summary>{t.rulesNote(checkedOnLabel({ lastChecked: rec.lastChecked }, lang).replace(/^Checked on |^പരിശോധിച്ചത്: /, ""))}</summary>
              {rec.reasons.some((r) => r.sources.length) && (
                <>
                  <p>{t.sources}:</p>
                  <ul>
                    {[...new Set(rec.reasons.flatMap((r) => r.sources))].map((s) => (
                      <li key={s}>
                        <a href={s} rel="noopener noreferrer" target="_blank">
                          {new URL(s).hostname}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </details>
          </div>
        )}
      </div>

      {complete && rec && (
        <div className="checker-contact">
          <h2 className="step-q">{t.contactH}</h2>
          <p className="section-intro">{t.contactIntro}</p>
          <LeadForm
            lang={lang}
            source="checker"
            submitLabel={t.contactBtn}
            withName
            withLastClass={false}
            hidden={{ lastClass: a.last ?? "", details: `Route: ${rec.route.name} · ${qs(a)}` }}
            whatsappText={t.waText(rec.route.name)}
            privacyHref={privacyHref}
            idPrefix="chk"
          />
          <div className="actions no-print">
            {shareHref && (
              <a className="btn btn-secondary" href={`${shareHref}?${qs(a)}`}>
                {t.share}
              </a>
            )}
            {mounted && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                try {
                  saveRoute(JSON.stringify({ answers: Object.fromEntries(new URLSearchParams(qs(a))), route: rec.route.name, at: new Date().toISOString() }));
                  setSavedNote(true);
                } catch {}
              }}
            >
              {savedNote ? t.saved : t.save}
            </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
