"use client";
/**
 * Fee and instalment slider (spec "UI overhaul" #5). Slide through the
 * instalments the team entered in content/fees/: how much is paid after
 * each step and what is left. It never invents a plan or an EMI amount;
 * with no instalments it is not rendered. With JS off, the server lists
 * the same instalments as a table.
 */
import { useState } from "react";

export interface SliderFee {
  total: number;
  instalments: { label: string; amount: number; due: string | null }[];
}

const X = {
  en: { slide: "Slide through the instalments", paid: "Paid so far", left: "Left to pay", step: (n: number, of: number) => `After instalment ${n} of ${of}` },
  ml: { slide: "തവണകൾ ഓരോന്നായി കാണാം", paid: "ഇതുവരെ അടച്ചത്", left: "ഇനി അടയ്ക്കാനുള്ളത്", step: (n: number, of: number) => `${of} തവണകളിൽ ${n}-ാമത്തേതിന് ശേഷം` },
};

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function FeeSlider({ fee, lang, id }: { fee: SliderFee; lang: "en" | "ml"; id: string }) {
  const x = X[lang];
  const [i, setI] = useState(0);
  const n = fee.instalments.length;
  if (n === 0) return null;
  const paid = fee.instalments.slice(0, i + 1).reduce((s, it) => s + it.amount, 0);
  const cur = fee.instalments[i];
  return (
    <div className="v3-fee-slider">
      <label htmlFor={id} className="v3-kicker">
        {x.slide}
      </label>
      <input id={id} type="range" min={0} max={n - 1} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-valuetext={`${cur.label}: ${inr(cur.amount)}`} />
      <p className="v3-small" aria-live="polite">
        {x.step(i + 1, n)}: <strong>{cur.label}</strong> {inr(cur.amount)}
        {cur.due ? ` · ${cur.due}` : ""}
      </p>
      <div className="v3-meter" aria-hidden="true">
        <span style={{ transform: `scaleX(${paid / fee.total})` }} />
      </div>
      <dl className="v3-fee-split">
        <div>
          <dt>{x.paid}</dt>
          <dd>{inr(paid)}</dd>
        </div>
        <div>
          <dt>{x.left}</dt>
          <dd>{inr(fee.total - paid)}</dd>
        </div>
      </dl>
    </div>
  );
}
