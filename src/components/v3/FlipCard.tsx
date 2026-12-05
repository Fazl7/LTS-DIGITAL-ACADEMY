"use client";
/**
 * Flip card (spec "UI overhaul" #8): the front asks, the back answers.
 * Before hydration (and with JS off) both faces show, stacked, so the rule
 * is always readable. Once running, a button flips it (3D transform).
 */
import { useState, type ReactNode } from "react";
import { useMounted } from "@/lib/client-store";

export function FlipCard({ front, back, flipLabel, backLabel, tone }: { front: ReactNode; back: ReactNode; flipLabel: string; backLabel: string; tone: string }) {
  const mounted = useMounted();
  const [flipped, setFlipped] = useState(false);
  if (!mounted)
    return (
      <div className={`v3-flip is-static v3-tone-${tone}`}>
        <div className="v3-flip-face v3-flip-front">{front}</div>
        <div className="v3-flip-face v3-flip-back">{back}</div>
      </div>
    );
  return (
    <div className={`v3-flip v3-tone-${tone} ${flipped ? "is-flipped" : ""}`}>
      <div className="v3-flip-inner">
        <div className="v3-flip-face v3-flip-front" aria-hidden={flipped}>
          {front}
          <button type="button" className="v3-btn v3-btn-soft v3-ripple" onClick={() => setFlipped(true)} tabIndex={flipped ? -1 : 0}>
            {flipLabel} ↻
          </button>
        </div>
        <div className="v3-flip-face v3-flip-back" aria-hidden={!flipped}>
          {back}
          <button type="button" className="v3-link-btn" onClick={() => setFlipped(false)} tabIndex={flipped ? 0 : -1}>
            ← {backLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
