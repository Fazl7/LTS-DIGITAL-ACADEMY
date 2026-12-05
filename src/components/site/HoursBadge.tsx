"use client";
/**
 * Help-desk hours with an "open now" badge and an India / Gulf time switch
 * (spec v2 §3 "Hours"). Hours come from content/hours.json and are written in
 * IST. Without JS the full IST schedule is still shown as text.
 */
import { useLocalStorage, useTick } from "@/lib/client-store";
import type { SiteCopy } from "@/content/copy/site";

import { isOpen, shift, ZONES, type HoursRow, type Zone } from "@/lib/hours";
export { isOpen, shift, ZONES, type HoursRow, type Zone };

export function HoursBadge({ rows, copy, days }: { rows: HoursRow[]; copy: SiteCopy["hours"]; days: string[] }) {
  const [stored, setStored] = useLocalStorage("lts-zone");
  const zone: Zone = stored && stored in ZONES ? (stored as Zone) : "india";
  // Re-checked every minute; null on the server, so no badge without JS.
  const tick = useTick(60_000);
  const open = tick === null ? null : isOpen(rows, new Date());

  if (rows.length === 0) return null;

  return (
    <details className="hours">
      <summary>
        <span className="hours-label">{copy.label}</span>
        {open !== null && (
          <span className={`hours-state ${open ? "is-open" : "is-closed"}`}>
            {open ? "● " : "○ "}
            {open ? copy.open : copy.closed}
          </span>
        )}
      </summary>
      <div className="hours-panel">
        <label>
          {copy.showIn}{" "}
          <select
            value={zone}
            onChange={(e) => {
              setStored(e.target.value);
            }}
          >
            <option value="india">{copy.india}</option>
            <option value="uae">{copy.uae}</option>
            <option value="saudi">{copy.saudi}</option>
          </select>
        </label>
        <ul>
          {rows.map((r) => (
            <li key={`${r.day}-${r.open}`}>
              <span>{days[r.day]}</span> {shift(r.open, zone)}–{shift(r.close, zone)}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
