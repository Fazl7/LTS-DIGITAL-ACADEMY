/**
 * Convocation skin decorations (src/design/skin.ts). Decorative only: both
 * are aria-hidden and hidden unless html[data-skin="convocation"]. Colours
 * come from classes in src/app/convocation.css.
 *
 * - ConvoArt: hero backdrop. The logo's "smile arc" drawn large, a line
 *   mortarboard and an open book, and confetti in the brand colours. The
 *   middle-left of the frame stays empty so the headline stays readable.
 * - SmileRibbon: a yellow band with the brand tagline in script, scrolling.
 */

const CONFETTI: { x: number; y: number; r: number; k: "y" | "c" | "l" | "a"; s: "rect" | "dot" | "tri" }[] = [
  { x: 120, y: 120, r: 18, k: "y", s: "rect" },
  { x: 360, y: 70, r: -24, k: "c", s: "tri" },
  { x: 640, y: 110, r: 30, k: "l", s: "dot" },
  { x: 860, y: 60, r: 12, k: "y", s: "dot" },
  { x: 1010, y: 160, r: -16, k: "a", s: "rect" },
  { x: 1340, y: 120, r: 40, k: "c", s: "rect" },
  { x: 1240, y: 300, r: -8, k: "y", s: "tri" },
  { x: 1400, y: 420, r: 22, k: "l", s: "rect" },
  { x: 70, y: 420, r: -30, k: "a", s: "tri" },
  { x: 220, y: 600, r: 10, k: "c", s: "dot" },
  { x: 980, y: 640, r: -20, k: "y", s: "rect" },
  { x: 1180, y: 700, r: 16, k: "c", s: "dot" },
  { x: 540, y: 690, r: 28, k: "l", s: "tri" },
  { x: 30, y: 240, r: 0, k: "y", s: "dot" },
];

export function ConvoArt() {
  return (
    <svg className="x-convo-art" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {/* spotlight */}
      <circle cx="1080" cy="300" r="420" className="ca-glow" />

      {/* the smile arc from the logo, drawn large */}
      <path className="ca-arc" d="M-40 560 Q720 980 1480 560" pathLength={1} />
      <path className="ca-arc-2" d="M140 640 Q720 900 1300 640" pathLength={1} />

      {/* mortarboard (line art), top right */}
      <g className="ca-line ca-cap">
        <path d="M1100 170 L1250 110 L1400 170 L1250 230 Z" />
        <path d="M1170 200 V260 Q1250 300 1330 260 V200" />
        <path d="M1400 170 V250" />
        <circle cx="1400" cy="258" r="8" className="ca-tassel" />
      </g>

      {/* open book (line art), bottom left */}
      <g className="ca-line ca-book">
        <path d="M80 720 Q170 680 260 720 V600 Q170 560 80 600 Z" />
        <path d="M260 720 Q350 680 440 720 V600 Q350 560 260 600 Z" />
        <path d="M110 625 Q170 600 230 625 M110 655 Q170 630 230 655 M290 625 Q350 600 410 625 M290 655 Q350 630 410 655" />
      </g>

      {/* confetti */}
      <g className="ca-confetti">
        {CONFETTI.map((c, i) => (
          <g key={i} className={`ca-bit ca-${c.k}`} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`} style={{ ["--i" as string]: i }}>
            {c.s === "rect" ? <rect x="-9" y="-4" width="18" height="8" rx="2" /> : c.s === "dot" ? <circle r="6" /> : <path d="M0 -9 L8 6 L-8 6 Z" />}
          </g>
        ))}
      </g>
    </svg>
  );
}

const TAGLINE = "Spread Smile · Redesign the World";

export function SmileRibbon() {
  const row = (hidden: boolean) => (
    <ul className="x-ribbon-row" aria-hidden={hidden || undefined}>
      {[0, 1, 2, 3].map((i) => (
        <li key={i}>
          <span lang="en">{TAGLINE}</span>
          <svg viewBox="0 0 40 16" className="x-ribbon-arc" aria-hidden="true">
            <path d="M3 4 Q20 20 37 4" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="x-ribbon" aria-hidden="true">
      <div className="x-ribbon-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
