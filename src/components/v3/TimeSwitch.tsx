"use client";
/**
 * India / Gulf time switch with a live clock (spec "UI overhaul" #5).
 * Shows the time now in India and in the Gulf, and converts the help-desk
 * hours and Gulf-friendly batches into the chosen zone. Remembered on this
 * phone. With JS off, the server renders the India times and no clock.
 */
import { useLocalStorage, useTick } from "@/lib/client-store";
import { ZONES, isOpen, shift, type HoursRow, type Zone } from "@/lib/hours";

const X = {
  en: {
    label: "Show times for",
    zones: { india: "India", uae: "UAE · Oman", saudi: "Saudi · Qatar · Kuwait · Bahrain" } as Record<Zone, string>,
    now: "Now",
    open: "Help desk open now",
    closed: "Help desk closed now",
    hours: "Help-desk hours",
    batches: "Gulf-friendly batches",
    days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  },
  ml: {
    label: "സമയം കാണിക്കേണ്ടത്",
    zones: { india: "ഇന്ത്യ", uae: "UAE · ഒമാൻ", saudi: "സൗദി · ഖത്തർ · കുവൈത്ത് · ബഹ്റൈൻ" } as Record<Zone, string>,
    now: "ഇപ്പോൾ",
    open: "സഹായ ഡെസ്ക് ഇപ്പോൾ തുറന്നിരിക്കുന്നു",
    closed: "സഹായ ഡെസ്ക് ഇപ്പോൾ അടച്ചിരിക്കുന്നു",
    hours: "സഹായ ഡെസ്ക് സമയം",
    batches: "ഗൾഫിന് യോജിച്ച ബാച്ചുകൾ",
    days: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"],
  },
};

const clock = (now: number, zone: Zone) => {
  const d = new Date(now + ZONES[zone].offsetMin * 60_000);
  return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
};

export function TimeSwitch({ lang, hours, batches }: { lang: "en" | "ml"; hours: HoursRow[]; batches: { label: string; start: string; end: string; days: number[] }[] }) {
  const x = X[lang];
  const [stored, setStored] = useLocalStorage("lts-zone");
  const zone: Zone = stored === "uae" || stored === "saudi" ? stored : "india";
  const tick = useTick(5_000);
  const now = tick === null ? null : tick * 5_000;
  const t = (hhmm: string) => (zone === "india" ? hhmm : shift(hhmm, zone));

  return (
    <div className="v3-time">
      <div className="v3-seg" role="radiogroup" aria-label={x.label}>
        {(Object.keys(ZONES) as Zone[]).map((z) => (
          <button key={z} type="button" role="radio" aria-checked={zone === z} className="v3-seg-btn v3-ripple" onClick={() => setStored(z)}>
            {x.zones[z]}
          </button>
        ))}
      </div>
      {now !== null && (
        <div className="v3-clocks" aria-live="off">
          <p className={`v3-clock ${zone === "india" ? "is-on" : ""}`}>
            <span className="v3-clock-zone">{x.zones.india}</span>
            <span className="v3-clock-time">{clock(now, "india")}</span>
          </p>
          <p className={`v3-clock ${zone !== "india" ? "is-on" : ""}`}>
            <span className="v3-clock-zone">{x.zones[zone === "india" ? "uae" : zone]}</span>
            <span className="v3-clock-time">{clock(now, zone === "india" ? "uae" : zone)}</span>
          </p>
        </div>
      )}
      {hours.length > 0 && now !== null && (
        <p className={`v3-open ${isOpen(hours, new Date(now)) ? "is-open" : ""}`}>
          <span className="v3-open-dot" aria-hidden="true" />
          {isOpen(hours, new Date(now)) ? x.open : x.closed}
        </p>
      )}
      {hours.length > 0 && (
        <div>
          <p className="v3-kicker">
            {x.hours} · {x.zones[zone]}
          </p>
          <ul className="v3-hours">
            {hours.map((h) => (
              <li key={`${h.day}-${h.open}`}>
                <span>{x.days[h.day]}</span>
                <span>
                  {t(h.open)}–{t(h.close)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {batches.length > 0 && (
        <div>
          <p className="v3-kicker">
            {x.batches} · {x.zones[zone]}
          </p>
          <ul className="v3-hours">
            {batches.map((b) => (
              <li key={b.label + b.start}>
                <span>{b.label}</span>
                <span>
                  {b.days.map((d) => x.days[d]).join(", ")} {t(b.start)}–{t(b.end)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
