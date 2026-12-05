/**
 * The virtual campus (spec v2 §5). Navigation first, decoration second:
 * the list of text links is the real navigation (no-JS, screen readers,
 * Lite mode, phones). The illustrated map is an extra for wider screens;
 * it repeats the same links, hidden from assistive tech so nothing is read
 * twice. No fake activity. The path shows the order of steps, not arrival.
 */
import type { L10n, Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";

export interface Place {
  id: string;
  name: L10n;
  href: string;
  shows: L10n;
  icon: string; // SVG path data, 24x24
}

export const PLACES: Place[] = [
  { id: "gate", name: { en: "Gate", ml: "പ്രവേശന കവാടം" }, href: "/eligibility-checker", shows: { en: "Where am I starting? Check your route.", ml: "ഞാൻ എവിടെ നിന്ന് തുടങ്ങണം? നിങ്ങളുടെ വഴി നോക്കാം." }, icon: "M4 21V9l8-5 8 5v12M9 21v-7h6v7" },
  { id: "front-office", name: { en: "Front office", ml: "ഫ്രണ്ട് ഓഫീസ്" }, href: "/contact", shows: { en: "Fees, hours and WhatsApp.", ml: "ഫീസ്, സമയം, WhatsApp." }, icon: "M3 10h18M5 10v10h14V10M8 6h8l2 4H6z" },
  { id: "classroom", name: { en: "Classroom", ml: "ക്ലാസ് മുറി" }, href: "/how-we-teach", shows: { en: "Live classes, timetable and replays.", ml: "ലൈവ് ക്ലാസുകൾ, ടൈംടേബിൾ, റെക്കോർഡഡ് ക്ലാസുകൾ." }, icon: "M3 5h18v11H3zM8 20h8M12 16v4" },
  { id: "library", name: { en: "Library", ml: "ലൈബ്രറി" }, href: "/resources", shows: { en: "Papers, TMA guides, templates, brochures.", ml: "ചോദ്യപേപ്പറുകൾ, TMA ഗൈഡുകൾ, ടെംപ്ലേറ്റുകൾ, ബ്രോഷറുകൾ." }, icon: "M4 19V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM8 7h6" },
  { id: "mentor-room", name: { en: "Mentor room", ml: "മെന്റർ റൂം" }, href: "/our-team", shows: { en: "Named mentors and coordinators, and their hours.", ml: "മെന്റർമാരും കോർഡിനേറ്റർമാരും, അവരുടെ സമയവും." }, icon: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 6 2 6 5" },
  { id: "notice-board", name: { en: "Notice board", ml: "നോട്ടീസ് ബോർഡ്" }, href: "/notifications", shows: { en: "Dates and exam alerts.", ml: "തീയതികളും പരീക്ഷാ അറിയിപ്പുകളും." }, icon: "M4 4h16v12H4zM9 20l3-4 3 4M8 8h8M8 12h5" },
  { id: "exam-hall", name: { en: "Exam hall", ml: "പരീക്ഷാ ഹാൾ" }, href: "/courses", shows: { en: "Exam steps, hall-ticket help, mock tests.", ml: "പരീക്ഷാ ഘട്ടങ്ങൾ, ഹാൾ ടിക്കറ്റ് സഹായം, മോക്ക് ടെസ്റ്റുകൾ." }, icon: "M9 3h6l1 3H8zM6 6h12v15H6zM9 11h6M9 15h4" },
  { id: "results-wall", name: { en: "Results wall", ml: "റിസൾട്ട് ഭിത്തി" }, href: "/results-reviews", shows: { en: "Verified results and reviews.", ml: "പരിശോധിച്ച റിസൾട്ടുകളും അഭിപ്രായങ്ങളും." }, icon: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
  { id: "convocation-hall", name: { en: "Convocation hall", ml: "കോൺവൊക്കേഷൻ ഹാൾ" }, href: "/results-reviews#convocation", shows: { en: "Graduation photos, shared with consent.", ml: "ബിരുദദാന ചിത്രങ്ങൾ, സമ്മതത്തോടെ." }, icon: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5" },
];

// Map layout: 3 x 3 grid in a 900 x 600 viewBox, in route order.
const POS = [
  [120, 470], [450, 470], [780, 470],
  [780, 290], [450, 290], [120, 290],
  [120, 110], [450, 110], [780, 110],
];

export function CampusMap({ lang, title }: { lang: Lang; title: string }) {
  const path = POS.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y + 30}`).join(" ");
  return (
    <div className="campus">
      <div className="campus-map decor" aria-hidden="true">
        <svg viewBox="0 0 900 600" role="presentation" focusable="false">
          <rect className="cm-ground" x="0" y="0" width="900" height="600" rx="28" />
          <path className="cm-path" d={path} />
          {PLACES.map((p, i) => {
            const [x, y] = POS[i];
            return (
              <a key={p.id} href={localePath(lang, p.href)} tabIndex={-1}>
                <rect className="cm-bldg" x={x - 95} y={y - 20} width="190" height="80" rx="14" />
                <rect className="cm-roof" x={x - 95} y={y - 20} width="190" height="10" rx="5" />
                <text className="cm-label" x={x} y={y + 30} textAnchor="middle">
                  {p.name[lang]}
                </text>
              </a>
            );
          })}
          <text x="24" y="584" className="cm-label" style={{ fontSize: 12, opacity: 0.8 }}>
            {lang === "ml" ? "ചിത്രീകരണം · യഥാർത്ഥ ഫോട്ടോകൾ ഉടൻ" : "Illustration · real photos to come"}
          </text>
        </svg>
      </div>
      <nav aria-label={title}>
        <ol className="campus-list">
          {PLACES.map((p) => (
            <li key={p.id}>
              <a href={localePath(lang, p.href)}>
                <span className="campus-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d={p.icon} />
                  </svg>
                </span>
                <span>
                  <span className="campus-name">{p.name[lang]}</span>
                  <span className="campus-shows">{p.shows[lang]}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
