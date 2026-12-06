/**
 * Illustrations for the UI overhaul (spec "Visuals"): learner types drawn in
 * SVG, diverse and friendly, and the campus path for the hero. Colours come
 * from tokens only (currentColor and CSS variables), so a palette switch
 * repaints them. Every illustration is decorative (aria-hidden): the words
 * beside it carry the meaning.
 */
import type { CSSProperties } from "react";

export type LearnerKind = "returning" | "homemaker" | "working" | "gulf";

const SKIN = { a: "#8D5524", b: "#C68642", c: "#A0673A", d: "#6B3E1F" }; // hex-allowed: illustration skin/prop colour
const HAIR = "#2B1B12"; // hex-allowed: illustration skin/prop colour
const GREY = "#9A9A9A"; // hex-allowed: illustration skin/prop colour

/** One friendly person. viewBox 0 0 120 150. */
function Person({ kind }: { kind: LearnerKind }) {
  const skin = { returning: SKIN.c, homemaker: SKIN.b, working: SKIN.d, gulf: SKIN.a }[kind];
  const top = { returning: "var(--primary)", homemaker: "var(--accent)", working: "var(--fresh)", gulf: "var(--primary)" }[kind];
  return (
    <g>
      {/* hair behind the head */}
      {kind === "homemaker" && <path d="M38 60c0-20 10-32 22-32s22 12 22 32v34c-3 10-9 14-9 14H47s-9-5-9-14z" fill={HAIR} />}
      {/* body */}
      <path d="M24 150c0-34 15-52 36-52s36 18 36 52z" fill={top} />
      {kind === "working" && <path d="M52 99l8 18 8-18" fill="none" stroke="var(--surface)" strokeWidth="3" strokeLinejoin="round" />}
      {/* neck and head */}
      <rect x="53" y="80" width="14" height="20" rx="6" fill={skin} />
      {kind === "gulf" && <path d="M33 64c0-19 12-32 27-32s27 13 27 32c0 16-5 30-10 36H43c-5-6-10-20-10-36z" fill="var(--fresh)" />}
      <circle cx="60" cy="62" r="21" fill={skin} />
      {/* hair on top */}
      {kind === "returning" && <path d="M39 58c0-14 9-20 21-20s21 6 21 20c-5-6-12-8-21-8s-16 2-21 8z" fill={GREY} />}
      {kind === "working" && <path d="M39 60c0-15 9-23 21-23s21 8 21 23c-3-4-8-9-21-9s-18 5-21 9z" fill={HAIR} />}
      {kind === "homemaker" && (
        <>
          <path d="M39 60c0-15 9-22 21-22s21 7 21 22c-6-7-13-10-21-10s-15 3-21 10z" fill={HAIR} />
          {/* jasmine in the hair */}
          <circle cx="80" cy="50" r="2.6" fill="#FFFFFF" /> {/* hex-allowed */}
          <circle cx="83" cy="55" r="2.6" fill="#FFFFFF" /> {/* hex-allowed */}
          <circle cx="84" cy="61" r="2.6" fill="#FFFFFF" /> {/* hex-allowed */}
        </>
      )}
      {kind === "gulf" && <path d="M38 62c0-16 10-25 22-25s22 9 22 25c-6-8-13-11-22-11s-16 3-22 11z" fill="var(--fresh)" />}
      {/* face */}
      <circle cx="52" cy="63" r="2.3" fill="var(--ink)" />
      <circle cx="68" cy="63" r="2.3" fill="var(--ink)" />
      <path d="M51 71q9 8 18 0" fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="46" cy="70" r="3.4" fill="var(--accent)" opacity=".28" />
      <circle cx="74" cy="70" r="3.4" fill="var(--accent)" opacity=".28" />
      {kind === "returning" && (
        <>
          <circle cx="52" cy="63" r="6" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <circle cx="68" cy="63" r="6" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <path d="M58 63h4" stroke="var(--ink)" strokeWidth="1.8" />
          <path d="M44 72c2 10 9 13 16 13s14-3 16-13c-4 4-9 5-16 5s-12-1-16-5z" fill={GREY} />
        </>
      )}
      {/* what they carry */}
      {kind === "returning" && (
        <g>
          <path d="M34 120l26 6 26-6v20l-26 6-26-6z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M60 126v20" stroke="var(--ink)" strokeWidth="2" />
          <path d="M40 127l14 3M40 133l14 3M66 130l14-3M66 136l14-3" stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
      {kind === "homemaker" && (
        <g>
          <rect x="40" y="114" width="34" height="26" rx="4" fill="var(--ink)" />
          <rect x="43" y="117" width="28" height="20" rx="2" fill="var(--primary-tint)" />
          <path d="M48 131l6-6 5 4 7-8" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="80" y="122" width="12" height="14" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
          <path d="M92 126c4 0 4 6 0 6" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <path d="M84 118c0-3 2-3 2-6M88 118c0-3 2-3 2-6" stroke="var(--muted)" strokeWidth="1.4" strokeLinecap="round" className="v3-steam" />
        </g>
      )}
      {kind === "working" && (
        <g>
          <rect x="56" y="100" width="8" height="12" rx="2" fill="var(--highlight)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M30 128h60l-6 14H36z" fill="var(--ink)" />
          <rect x="36" y="110" width="48" height="20" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
          <circle cx="60" cy="120" r="3" fill="var(--fresh)" />
        </g>
      )}
      {kind === "gulf" && (
        <g>
          <rect x="66" y="108" width="17" height="30" rx="4" fill="var(--ink)" />
          <rect x="68.5" y="112" width="12" height="20" rx="1.5" fill="var(--fresh-tint)" />
          <path d="M71 118h7M71 122h5M71 126h7" stroke="var(--fresh-text)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="66" cy="126" r="5" fill={SKIN.a} />
        </g>
      )}
    </g>
  );
}

/** Small scene props that say where each learner is studying from. */
function Props({ kind }: { kind: LearnerKind }) {
  if (kind === "gulf")
    return (
      <g className="v3-float-slow">
        <path d="M10 30l26-6 8-10 4 1-4 11 14-3 4-5 3 1-2 7-5 2-48 6z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="104" cy="22" r="10" fill="var(--highlight)" />
      </g>
    );
  if (kind === "homemaker")
    return (
      <g className="v3-float-slow">
        <path d="M96 18c8 0 12 6 12 12H84c0-6 4-12 12-12z" fill="var(--fresh)" />
        <rect x="94" y="30" width="4" height="10" fill="var(--ink)" />
      </g>
    );
  if (kind === "working")
    return (
      <g className="v3-float-slow">
        <circle cx="20" cy="24" r="12" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
        <path d="M20 16v8l6 4" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </g>
    );
  return (
    <g className="v3-float-slow">
      <path d="M86 20l20-8 20 8-20 8z" fill="var(--ink)" transform="translate(-14 2)" />
      <path d="M98 24v8c4 3 12 3 16 0v-8" fill="var(--ink)" transform="translate(-14 2)" />
      <path d="M112 22v10" stroke="var(--highlight)" strokeWidth="2" transform="translate(-14 2)" />
    </g>
  );
}

export function LearnerArt({ kind, className = "", style }: { kind: LearnerKind; className?: string; style?: CSSProperties }) {
  const blob = { returning: "var(--highlight-tint)", homemaker: "var(--accent-tint)", working: "var(--fresh-tint)", gulf: "var(--primary-tint)" }[kind];
  return (
    <svg viewBox="0 0 120 150" className={`v3-learner ${className}`} style={style} aria-hidden="true" focusable="false">
      <path d="M60 8c30 0 54 20 54 56s-14 78-54 78S6 106 6 66 30 8 60 8z" fill={blob} />
      <Props kind={kind} />
      <g className="v3-bob">
        <Person kind={kind} />
      </g>
    </svg>
  );
}

/* ---------------- hero: the campus path from gate to graduation ---------------- */

/** The route the learner walks. Exported so the client can measure stops along it. */
export const HERO_PATH = "M70 372 C150 360 170 300 240 300 S330 318 360 262 S330 190 410 182 S520 196 548 128";
/** Where each starting point sits on the path (0 = gate, 1 = convocation hall). */
export const HERO_STOPS: Record<string, number> = { start: 0, "8": 0.2, "10": 0.45, "12": 0.7, degree: 0.88 };

function Palm({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0c4-24 2-46 10-70" fill="none" stroke="#8A5A2B" strokeWidth="6" strokeLinecap="round" /> {/* hex-allowed */}
      <g className="v3-sway" style={{ animationDelay: `${delay}s` }}>
        <g transform="translate(10 -70)">
          <path d="M0 0c-14-10-30-8-40 2 14-4 26-2 40-2z" fill="var(--fresh)" />
          <path d="M0 0c14-12 30-10 40-2-14-2-26 0-40 2z" fill="var(--fresh)" />
          <path d="M0 0c-6-16-2-28 8-34-4 12-6 22-8 34z" fill="var(--fresh-text)" />
          <path d="M0 0c-16 2-26 14-28 26 8-12 16-20 28-26z" fill="var(--fresh-text)" />
          <path d="M0 0c16 0 26 12 28 24-8-10-16-18-28-24z" fill="var(--fresh)" />
          <circle cx="-2" cy="4" r="3.5" fill="#8A5A2B" /> {/* hex-allowed */}
          <circle cx="4" cy="5" r="3.5" fill="#8A5A2B" /> {/* hex-allowed */}
        </g>
      </g>
    </g>
  );
}

export function HeroScene({ labels }: { labels: { gate: string; classroom: string; exams: string; hall: string } }) {
  return (
    <svg viewBox="0 0 640 420" className="v3-scene" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="v3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--primary-tint)" />
          <stop offset="1" stopColor="var(--bg)" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#v3-sky)" />
      {/* sun with slowly turning rays */}
      <g transform="translate(96 82)">
        <g className="v3-spin">
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x="-3" y="-58" width="6" height="16" rx="3" fill="var(--highlight)" transform={`rotate(${i * 30})`} />
          ))}
        </g>
        <circle r="34" fill="var(--highlight)" />
        <circle cx="-10" cy="-4" r="3" fill="var(--ink)" />
        <circle cx="10" cy="-4" r="3" fill="var(--ink)" />
        <path d="M-11 8q11 10 22 0" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* clouds drift */}
      <g className="v3-drift" fill="var(--surface)" opacity=".95">
        <path d="M250 70c0-12 10-20 22-20 8-12 30-12 36 2 14-2 24 8 22 18z" />
        <path d="M470 50c0-9 8-15 17-15 6-9 23-9 28 2 11-2 19 6 17 13z" />
      </g>
      {/* hills */}
      <path d="M0 250c90-40 170-30 250-6s180 26 260-10 110-30 130-26v212H0z" fill="var(--fresh-tint)" />
      <path d="M0 300c110-30 190-14 290 8s200 6 270-22 70-18 80-16v150H0z" fill="var(--fresh)" opacity=".55" />
      <path d="M0 340c120-20 220-6 320 10s220 2 320-24v94H0z" fill="var(--fresh)" opacity=".8" />
      <Palm x={22} y={330} s={1.1} />
      <Palm x={600} y={300} s={0.9} delay={-1.2} />
      <Palm x={300} y={236} s={0.7} delay={-2.1} />
      {/* the path */}
      <path d={HERO_PATH} fill="none" stroke="var(--surface)" strokeWidth="26" strokeLinecap="round" />
      <path d={HERO_PATH} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" className="v3-path-dash" data-hero-path />
      {/* gate */}
      <g transform="translate(46 330)">
        <rect x="0" y="0" width="10" height="46" rx="3" fill="var(--primary)" />
        <rect x="44" y="0" width="10" height="46" rx="3" fill="var(--primary)" />
        <path d="M-4 4C10-18 44-18 58 4" fill="none" stroke="var(--primary)" strokeWidth="7" strokeLinecap="round" />
        <circle cx="27" cy="-11" r="5" fill="var(--accent)" />
      </g>
      {/* classroom */}
      <g transform="translate(206 246)">
        <path d="M0 22L30 0l30 22z" fill="var(--accent)" />
        <rect x="4" y="22" width="52" height="34" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <rect x="14" y="30" width="32" height="16" rx="2" fill="var(--primary)" />
        <path d="M19 41l6-5 5 3 7-6" fill="none" stroke="var(--primary-ink)" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* exam hall */}
      <g transform="translate(388 132)">
        <rect x="0" y="16" width="56" height="40" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M-4 18h64L28 0z" fill="var(--primary)" />
        <path d="M14 30h28M14 38h20M14 46h24" stroke="var(--muted)" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* convocation hall with flag */}
      <g transform="translate(514 64)">
        <rect x="0" y="28" width="76" height="46" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M6 30a32 30 0 0 1 64 0z" fill="var(--highlight)" stroke="var(--ink)" strokeWidth="2" />
        <rect x="30" y="50" width="16" height="24" rx="8" fill="var(--primary)" />
        <path d="M38 0v-0" />
        <path d="M38 0V-26" stroke="var(--ink)" strokeWidth="2" />
        <path d="M38 -26h22l-6 6 6 6H38z" fill="var(--accent)" className="v3-flag" />
      </g>
      {/* stop markers */}
      <g className="v3-stops" fontFamily="var(--font-display)" fontWeight="700" fontSize="13" fill="var(--ink)">
        <text x="40" y="404">{labels.gate}</text>
        <text x="200" y="232">{labels.classroom}</text>
        <text x="384" y="120">{labels.exams}</text>
        <text x="510" y="160">{labels.hall}</text>
      </g>
      {/* the walker: placed at the gate; motion.ts walks them along the path */}
      <g className="v3-walker" data-walker data-stops={JSON.stringify(HERO_STOPS)} transform="translate(70 372)">
        <g className="v3-walker-bob">
          <ellipse cx="0" cy="2" rx="12" ry="3.5" fill="var(--ink)" opacity=".18" />
          <path d="M-9 0c0-14 4-22 9-22s9 8 9 22z" fill="var(--primary)" />
          <rect x="-11" y="-20" width="7" height="12" rx="3" fill="var(--accent)" />
          <circle cx="0" cy="-29" r="8" fill={SKIN.b} />
          <path d="M-8-31c0-6 4-9 8-9s8 3 8 9c-2-3-5-4-8-4s-6 1-8 4z" fill={HAIR} />
          <path d="M-3-27q3 3 6 0" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
          <g className="v3-walker-cap" opacity="0">
            <path d="M-11-38l11-5 11 5-11 5z" fill="var(--ink)" />
            <path d="M8-37v6" stroke="var(--highlight)" strokeWidth="1.6" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/* ---------------- small icon chips ---------------- */

const ICONS: Record<string, string> = {
  book: "M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM8 7h6M8 11h6",
  live: "M3 5h18v11H3zM8 20h8M12 16v4M10 8.5v5l4-2.5z",
  replay: "M4 12a8 8 0 1 0 3-6.2M4 4v4h4M11 9v4l3 2",
  mentor: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 8h4M19 6v4",
  exam: "M9 3h6l1 3H8zM6 6h12v15H6zM9 11h6M9 15h4",
  result: "M12 2l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 15.4 6.8 18.1l1-5.8L3.5 8.2l5.9-.9z",
  form: "M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h3",
  ticket: "M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3zM9 4v12",
  money: "M3 6h18v12H3zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 9v.01M18 15v.01",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  chat: "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z",
  check: "M5 12l4 4 10-10",
  spark: "M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5",
  path: "M5 19c4 0 4-6 8-6s4-8 8-8M5 19a2 2 0 1 0 0 .01M19 5a2 2 0 1 0 0 .01",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  map: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
  users: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 6 2 6 5",
  phone: "M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z",
  download: "M12 3v12M7 10l5 5 5-5M4 21h16",
  play: "M7 4v16l13-8z",
};
export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`v3-icon ${className}`} aria-hidden="true" focusable="false">
      <path d={ICONS[name]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A coloured round chip holding an icon (every card gets one). */
export function IconChip({ name, tone = "primary" }: { name: IconName; tone?: "primary" | "accent" | "highlight" | "fresh" }) {
  return (
    <span className={`v3-chip-icon v3-tone-${tone}`}>
      <Icon name={name} />
    </span>
  );
}
