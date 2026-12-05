/** Help-desk hours maths (IST <-> Gulf). Pure, usable on server and client. */
export interface HoursRow {
  /** 0 = Sunday … 6 = Saturday */
  day: number;
  open: string; // "09:30" IST
  close: string; // "18:00" IST
}

export const ZONES = {
  india: { offsetMin: 330 }, // IST UTC+5:30
  uae: { offsetMin: 240 }, // UTC+4
  saudi: { offsetMin: 180 }, // UTC+3
} as const;
export type Zone = keyof typeof ZONES;

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const fmt = (min: number) => {
  const m = ((min % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

/** Convert an IST time to another zone. */
export const shift = (hhmm: string, zone: Zone) => fmt(toMin(hhmm) - (ZONES.india.offsetMin - ZONES[zone].offsetMin));

/** Is the help desk open at `now` (any timezone; computed in IST)? */
export function isOpen(rows: HoursRow[], now: Date): boolean {
  const istMin = (now.getUTCHours() * 60 + now.getUTCMinutes() + ZONES.india.offsetMin) % 1440;
  const dayShift = now.getUTCHours() * 60 + now.getUTCMinutes() + ZONES.india.offsetMin >= 1440 ? 1 : 0;
  const istDay = (now.getUTCDay() + dayShift) % 7;
  return rows.some((r) => r.day === istDay && istMin >= toMin(r.open) && istMin < toMin(r.close));
}

