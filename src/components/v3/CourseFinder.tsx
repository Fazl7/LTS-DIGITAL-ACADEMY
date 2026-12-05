"use client";
/**
 * Interactive course finder (spec "UI overhaul" #3): big tappable cards
 * instead of a form. Each answer animates into the next step and the
 * recommended route builds on screen, milestone by milestone. Same engine
 * and versioned rules as /eligibility-checker; nothing is sent anywhere.
 *
 * No JS: step 1 is a plain GET form to the full checker, which continues
 * the questions on the server.
 */
import { useRef, useState } from "react";
import { useMounted } from "@/lib/client-store";
import { homeCopy } from "@/content/copy/home";
import { ATTEMPTED, BOARD, GOAL, LAST, MODE, PENDING, needsPendingStep, recommend, type Answers, type Lang } from "@/lib/checker/engine";
import { checkedOnLabel } from "@/lib/content/publish";
import { Icon, type IconName } from "./art";

const LAST_ICON: Record<(typeof LAST)[number], IconName> = {
  "below-8": "book",
  "8": "book",
  "10-pending": "form",
  "10": "check",
  "12-pending": "form",
  "12": "check",
  degree: "result",
  unsure: "chat",
};
const GOAL_ICON: Record<(typeof GOAL)[number], IconName> = { job: "users", "govt-exam": "exam", promotion: "spark", pride: "result", gulf: "globe", "further-study": "book" };
const MODE_ICON: Record<(typeof MODE)[number], IconName> = { evening: "clock", weekend: "live", "gulf-time": "globe", "recorded-first": "replay" };
const TONES = ["primary", "accent", "fresh", "highlight"] as const;

type Step = "last" | "pending" | "goal" | "mode" | "done";

const X = {
  en: { back: "Back", restart: "Start again", full: "See full details, save and share", wa: "Ask a mentor to confirm on WhatsApp", step: (n: number, total: number | null) => (total ? `Step ${n} of ${total}` : `Step ${n}`), built: "Your route, step by step", why: "Why this route", pendingH: "A little more about the pending subjects" },
  ml: { back: "പിന്നോട്ട്", restart: "വീണ്ടും തുടങ്ങാം", full: "വിശദമായി കാണാം, സേവ് ചെയ്യാം, പങ്കിടാം", wa: "WhatsApp-ൽ മെന്ററോട് ഉറപ്പിക്കാം", step: (n: number, total: number | null) => (total ? `ഘട്ടം ${n} / ${total}` : `ഘട്ടം ${n}`), built: "നിങ്ങളുടെ വഴി, ഓരോ ചുവടായി", why: "എന്തുകൊണ്ട് ഈ വഴി", pendingH: "ബാക്കിയുള്ള വിഷയങ്ങളെക്കുറിച്ച് കുറച്ചുകൂടി" },
};

export function CourseFinder({ lang, action, whatsappNumber }: { lang: Lang; action: string; whatsappNumber: string }) {
  const t = homeCopy[lang].checker;
  const x = X[lang];
  const mounted = useMounted();
  const [a, setA] = useState<Answers>({});
  const [step, setStep] = useState<Step>("last");
  const [history, setHistory] = useState<Step[]>([]);
  const box = useRef<HTMLDivElement>(null);

  const go = (next: Step) => {
    setHistory((h) => [...h, step]);
    setStep(next);
    // Move focus to the new question so keyboard and screen-reader users follow along.
    requestAnimationFrame(() => box.current?.querySelector<HTMLElement>("[data-step-focus]")?.focus({ preventScroll: true }));
    if (next === "done") {
      const r = box.current?.getBoundingClientRect();
      window.dispatchEvent(new CustomEvent("v3:celebrate", { detail: r ? { x: r.left + r.width / 2, y: r.top + 80 } : {} }));
    }
  };
  const back = () => {
    const h = [...history];
    const prev = h.pop();
    if (!prev) return;
    setHistory(h);
    setStep(prev);
  };
  const pick = <K extends keyof Answers>(k: K, v: Answers[K]) => {
    const n = { ...a, [k]: v };
    setA(n);
    if (k === "last") go(needsPendingStep(v as Answers["last"]) ? "pending" : "goal");
    else if (k === "attempted" || (k === "pending" && n.board && n.attempted) || (k === "board" && n.pending && n.attempted)) {
      if (n.pending && n.board && n.attempted) go("goal");
    } else if (k === "goal") go("mode");
    else if (k === "mode") go("done");
  };

  // Learners with nothing pending skip the "pending subjects" question, so their route has 3 steps, not 4.
  const withPending = a.last ? needsPendingStep(a.last) : null;
  const total = withPending === null ? null : withPending ? 4 : 3;
  const off = withPending === false ? 1 : 0;
  const n = { last: 1, pending: 2, goal: 3 - off, mode: 4 - off, done: 4 - off }[step];
  const rec = step === "done" ? recommend(a, lang) : null;
  const params = new URLSearchParams(Object.entries(a).filter(([, v]) => v) as [string, string][]).toString();

  const cards = <K extends "last" | "pending" | "board" | "attempted" | "goal" | "mode">({ k, values, labels, icons, small = false, legend }: { k: K; values: readonly string[]; labels: Record<string, string>; icons?: Record<string, IconName>; small?: boolean; legend: string }) => (
    <fieldset className={`v3-cards ${small ? "v3-cards-small" : ""}`}>
      <legend className="v3-q" data-step-focus={k === "last" || k === "goal" || k === "mode" || k === "pending" ? "" : undefined} tabIndex={-1}>
        {legend}
      </legend>
      <div className="v3-cards-grid">
        {values.map((v, i) =>
          mounted ? (
            <button key={v} type="button" className={`v3-card-opt v3-ripple v3-tone-${TONES[i % 4]}`} aria-pressed={a[k] === v} onClick={() => pick(k, v as Answers[K])}>
              {icons && (
                <span className="v3-chip-icon" aria-hidden="true">
                  <Icon name={icons[v]} />
                </span>
              )}
              <span className="v3-card-opt-label">{labels[v]}</span>
            </button>
          ) : (
            <label key={v} className={`v3-card-opt v3-tone-${TONES[i % 4]}`}>
              <input type="radio" name={k} value={v} required />
              {icons && (
                <span className="v3-chip-icon" aria-hidden="true">
                  <Icon name={icons[v]} />
                </span>
              )}
              <span className="v3-card-opt-label">{labels[v]}</span>
            </label>
          ),
        )}
      </div>
    </fieldset>
  );

  return (
    <div className="v3-finder" ref={box}>
      <div className="v3-finder-top">
        <p className="v3-finder-step" aria-live="polite">
          {step === "done" ? t.finalKicker : x.step(n, total)}
        </p>
        <div className="v3-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${step === "done" ? 1 : (n - 1) / (total ?? 4)})` }} />
        </div>
      </div>

      {/* Step 1 renders on the server too: with JS off it is a GET form to the full checker. */}
      {step === "last" && (
        <form method="get" action={`${action}#checker`} className="v3-step" key="last">
          {cards({ k: "last", values: LAST, labels: t.last, icons: LAST_ICON, legend: t.q1 })}
          {!mounted && (
            <button className="v3-btn v3-btn-primary" type="submit">
              {t.next}
            </button>
          )}
        </form>
      )}

      {step === "pending" && (
        <div className="v3-step" key="pending">
          <p className="v3-q" data-step-focus="" tabIndex={-1}>
            {x.pendingH}
          </p>
          {cards({ k: "pending", values: PENDING, labels: t.pending, small: true, legend: t.pendingQ })}
          {cards({ k: "board", values: BOARD, labels: t.board, small: true, legend: t.boardQ })}
          {cards({ k: "attempted", values: ATTEMPTED, labels: t.attempted, small: true, legend: t.attemptedQ })}
        </div>
      )}

      {step === "goal" && (
        <div className="v3-step" key="goal">
          {cards({ k: "goal", values: GOAL, labels: t.goal, icons: GOAL_ICON, legend: t.q3 })}
        </div>
      )}

      {step === "mode" && (
        <div className="v3-step" key="mode">
          {cards({ k: "mode", values: MODE, labels: t.mode, icons: MODE_ICON, legend: t.q4 })}
        </div>
      )}

      {step === "done" && (
        <div className="v3-step v3-route" key="done">
          {rec ? (
            <>
              <h3 className="v3-route-name" data-step-focus="" tabIndex={-1}>
                {rec.route.name}
              </h3>
              {rec.cheaperOrFasterElsewhere && <p className="v3-note">{t.notOurs}</p>}
              <p className="v3-kicker">{x.built}</p>
              <ol className="v3-route-steps">
                {rec.route.milestones.map((m, i) => (
                  <li key={m.id} style={{ animationDelay: `${150 + i * 220}ms` }}>
                    <span className="v3-route-dot" aria-hidden="true">
                      {i + 1}
                    </span>
                    {m.label}
                  </li>
                ))}
              </ol>
              {rec.reasons.length > 0 && (
                <details className="v3-why">
                  <summary>{x.why}</summary>
                  <ul>
                    {rec.reasons.map((r) => (
                      <li key={r.text}>{r.text}</li>
                    ))}
                  </ul>
                </details>
              )}
              <p className="v3-small">
                {t.rulesNote(checkedOnLabel({ lastChecked: rec.lastChecked }, lang).replace(/^(Checked on|പരിശോധിച്ചത്:?)\s*/, ""))}
              </p>
              <div className="v3-cta-row">
                <a className="v3-btn v3-btn-primary v3-ripple" href={`${action}?${params}#checker`}>
                  {x.full}
                </a>
                <a className="v3-btn v3-btn-soft v3-ripple" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.waText(rec.route.name))}`} rel="noopener noreferrer">
                  {x.wa}
                </a>
              </div>
            </>
          ) : (
            <p data-step-focus="" tabIndex={-1}>
              <a href={`${action}?${params}#checker`}>{x.full}</a>
            </p>
          )}
        </div>
      )}

      {history.length > 0 && (
        <div className="v3-finder-nav">
          <button type="button" className="v3-link-btn" onClick={back}>
            ← {x.back}
          </button>
          {step === "done" && (
            <button
              type="button"
              className="v3-link-btn"
              onClick={() => {
                setA({});
                setHistory([]);
                setStep("last");
              }}
            >
              {x.restart}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
