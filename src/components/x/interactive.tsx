"use client";
/**
 * Client pieces of the Grounded & Executive UI.
 *  - Catalogue: level tabs with a sliding indicator; rows rise in on switch.
 *    Before hydration (or with JS off) every level is shown, stacked.
 *  - Batches: IST / Gulf switch, live "now" needle, live-now and next badges.
 *    Server render shows IST times without the live state.
 */
import { useState } from "react";
import { useLocalStorage, useMounted, useTick } from "@/lib/client-store";
import type { CatalogueItem } from "@/lib/content-files/types";
import type { ExecCopy } from "@/content/copy/exec";

type Level = CatalogueItem["level"];
const LEVELS: Level[] = ["10th", "plus-two", "degree", "pg"];

export function Catalogue({ items, copy, lang, waNumber, askTemplate, moreHref }: { items: CatalogueItem[]; copy: ExecCopy["catalogue"]; lang: "en" | "ml"; waNumber: string; askTemplate: string; moreHref: string }) {
  const mounted = useMounted();
  const [level, setLevel] = useState<Level>("10th");
  const levels = LEVELS.filter((l) => items.some((i) => i.level === l));
  const idx = Math.max(0, levels.indexOf(level));

  const panel = (l: Level) => (
    <ul className="x-cat-list" key={l}>
      {items
        .filter((i) => i.level === l)
        .map((i, n) => (
          <li key={i.course} className="x-cat-row" style={{ ["--i" as string]: n }}>
            <div className="x-cat-main">
              <h4 className="x-cat-course">{i.course}</h4>
              <ul className="x-cat-unis" aria-label={copy.from}>
                {i.universities.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
            <p className="x-cat-dur">
              <span className="x-sr">{copy.duration}: </span>
              {lang === "ml" ? i.duration_ml : i.duration_en}
            </p>
            <a className="x-cat-ask" href={`https://wa.me/${waNumber}?text=${encodeURIComponent(askTemplate.replace("{course}", i.course))}`} rel="noopener noreferrer" aria-label={`${copy.ask}: ${i.course}`}>
              <span aria-hidden="true">→</span>
            </a>
          </li>
        ))}
    </ul>
  );

  if (!mounted) {
    return (
      <div className="x-cat">
        {levels.map((l) => (
          <section key={l} aria-label={copy.levels[l]}>
            <h3 className="x-cat-level">{copy.levels[l]}</h3>
            {panel(l)}
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="x-cat" data-reveal>
      <div className="x-tabs" role="tablist" aria-label={copy.kicker} style={{ ["--n" as string]: levels.length, ["--i" as string]: idx }}>
        <span className="x-tabs-ink" aria-hidden="true" />
        {levels.map((l, i) => (
          <button
            key={l}
            role="tab"
            id={`cat-tab-${l}`}
            aria-selected={l === level}
            aria-controls="cat-panel"
            tabIndex={l === level ? 0 : -1}
            className="x-tab"
            onClick={() => setLevel(l)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              const next = levels[(i + (e.key === "ArrowRight" ? 1 : levels.length - 1)) % levels.length];
              setLevel(next);
              document.getElementById(`cat-tab-${next}`)?.focus();
            }}
          >
            {copy.levels[l]}
            <span className="x-tab-count">{items.filter((x) => x.level === l).length}</span>
          </button>
        ))}
      </div>
      <div id="cat-panel" role="tabpanel" aria-labelledby={`cat-tab-${level}`} className="x-cat-panel">
        {panel(level)}
      </div>
      {level === "10th" && (
        <a className="x-arrow" href={moreHref}>
          {copy.more} <span aria-hidden="true">→</span>
        </a>
      )}
    </div>
  );
}

/* ---------------- batch timeline ---------------- */

export interface BatchSlot {
  label: string;
  start: string; // IST HH:MM
  end: string;
}

const GULF_SHIFT = -90; // GST (UTC+4) is 1h30 behind IST (UTC+5:30)
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const fmt = (m: number, lang: "en" | "ml") => {
  const h = Math.floor((((m % 1440) + 1440) % 1440) / 60);
  const mm = ((m % 60) + 60) % 60;
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(mm).padStart(2, "0")} ${h < 12 ? (lang === "ml" ? "AM" : "AM") : "PM"}`;
};

export function Batches({ slots, copy, lang }: { slots: BatchSlot[]; copy: ExecCopy["batches"]; lang: "en" | "ml" }) {
  const [stored, setStored] = useLocalStorage("lts-zone2");
  const zone: "ist" | "gulf" = stored === "gulf" ? "gulf" : "ist";
  const tick = useTick(15_000);
  const shift = zone === "gulf" ? GULF_SHIFT : 0;
  const sorted = [...slots].sort((a, b) => toMin(a.start) - toMin(b.start));
  if (!sorted.length) return null;
  const first = toMin(sorted[0].start);
  const last = toMin(sorted[sorted.length - 1].end);
  const span = last - first;

  // "Now" in IST minutes (UTC+5:30), and Sunday has no batches.
  let istNow: number | null = null;
  let sunday = false;
  if (tick !== null) {
    const d = new Date(tick * 15_000 + 330 * 60_000);
    istNow = d.getUTCHours() * 60 + d.getUTCMinutes();
    sunday = d.getUTCDay() === 0;
  }
  const liveIdx = istNow === null || sunday ? -1 : sorted.findIndex((s) => istNow! >= toMin(s.start) && istNow! < toMin(s.end));
  const nextIdx = istNow === null || sunday || liveIdx >= 0 ? -1 : sorted.findIndex((s) => toMin(s.start) > istNow!);
  const needle = istNow !== null && !sunday && istNow >= first && istNow <= last ? (istNow - first) / span : null;
  const zoneNow = istNow === null ? null : fmt(istNow + shift, lang);

  return (
    <div className="x-batches" data-reveal>
      <div className="x-batches-top">
        <div className="x-seg" role="radiogroup" aria-label={copy.kicker} style={{ ["--i" as string]: zone === "ist" ? 0 : 1 }}>
          <span className="x-seg-ink" aria-hidden="true" />
          {(["ist", "gulf"] as const).map((z) => (
            <button key={z} type="button" role="radio" aria-checked={zone === z} className="x-seg-btn" onClick={() => setStored(z)}>
              {copy.zones[z]}
            </button>
          ))}
        </div>
        {zoneNow && (
          <p className="x-clock" aria-live="off">
            <span className="x-clock-dot" aria-hidden="true" />
            {copy.now} {copy.zones[zone]} · <strong>{zoneNow}</strong>
          </p>
        )}
      </div>

      <div className="x-track" aria-hidden="true">
        {sorted.map((s, i) => (
          <span key={s.label} className={`x-track-seg${i === liveIdx ? " is-live" : ""}`} style={{ ["--i" as string]: i }} />
        ))}
        {needle !== null && <span className="x-needle" style={{ transform: `translateX(calc(${needle} * (100cqw - 2px)))` }} />}
      </div>

      <ol className="x-batch-list">
        {sorted.map((s, i) => (
          <li key={s.label} className={`x-batch${i === liveIdx ? " is-live" : ""}${i === nextIdx ? " is-next" : ""}`} style={{ ["--i" as string]: i }}>
            <span className="x-batch-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="x-batch-label">{s.label}</span>
            <span className="x-batch-time">
              {/* each time stays whole ("10:00 PM"); a narrow row breaks only at the dash */}
              <span>{fmt(toMin(s.start) + shift, lang)}</span> – <span>{fmt(toMin(s.end) + shift, lang)}</span>
            </span>
            {i === liveIdx && <span className="x-badge x-badge-live">{copy.live}</span>}
            {i === nextIdx && <span className="x-badge">{copy.next}</span>}
          </li>
        ))}
      </ol>
      <p className="x-small">
        {copy.days} · {copy.note}
      </p>
    </div>
  );
}
