/**
 * Sunny skin hero backdrop: an original, flat illustration of a sunlit
 * courtyard (arches, steps, clouds, potted plants) in tones of yellow.
 * Decorative only. Colours come from classes in src/app/sunny.css, and the
 * whole drawing is hidden unless html[data-skin="sunny"].
 * The middle of the frame is kept empty so the headline stays readable.
 */
export function SunnyArt() {
  return (
    <svg className="x-sunny-art" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {/* sun glow */}
      <circle cx="720" cy="300" r="300" className="sa-sun" />
      <circle cx="720" cy="300" r="210" className="sa-sun-2" />

      {/* clouds */}
      <g className="sa-cloud sa-cloud-1">
        <ellipse cx="190" cy="150" rx="90" ry="34" />
        <ellipse cx="240" cy="128" rx="60" ry="40" />
        <ellipse cx="150" cy="134" rx="44" ry="30" />
      </g>
      <g className="sa-cloud sa-cloud-2">
        <ellipse cx="1220" cy="110" rx="100" ry="36" />
        <ellipse cx="1270" cy="86" rx="62" ry="42" />
        <ellipse cx="1170" cy="94" rx="48" ry="32" />
      </g>
      <g className="sa-cloud sa-cloud-3">
        <ellipse cx="900" cy="64" rx="56" ry="20" />
        <ellipse cx="926" cy="50" rx="34" ry="24" />
      </g>

      {/* left arches */}
      <path className="sa-arch" d="M40 760V330a110 110 0 0 1 220 0v430Z" />
      <path className="sa-arch-in" d="M80 760V350a70 70 0 0 1 140 0v410Z" />
      <path className="sa-arch-2" d="M250 760V420a80 80 0 0 1 160 0v340Z" />
      <path className="sa-arch-in" d="M280 760V436a50 50 0 0 1 100 0v324Z" />

      {/* right arches */}
      <path className="sa-arch" d="M1180 760V310a120 120 0 0 1 240 0v450Z" />
      <path className="sa-arch-in" d="M1222 760V330a78 78 0 0 1 156 0v430Z" />
      <path className="sa-arch-2" d="M1030 760V430a78 78 0 0 1 156 0v330Z" />
      <path className="sa-arch-in" d="M1060 760V446a48 48 0 0 1 96 0v314Z" />

      {/* steps, rising toward the middle */}
      <path className="sa-step" d="M0 760V690h180v-34h150v-34h150v-34h480v34h150v34h150v34h180v70Z" />
      <path className="sa-step-edge" d="M180 656h150M330 622h150M480 588h480M960 622h150M1110 656h150" />

      <g className="sa-pots">
      {/* plants: left pot */}
      <path className="sa-pot" d="M440 760l-14-80h92l-14 80Z" />
      <path className="sa-leaf" d="M472 680c-40-30-58-80-40-130 30 26 46 70 40 130Z" />
      <path className="sa-leaf-2" d="M472 680c22-44 60-74 104-74-14 40-52 66-104 74Z" />
      <path className="sa-leaf" d="M472 680c-4-56 14-104 52-130 10 46-8 96-52 130Z" />

      {/* plants: right pot */}
      <path className="sa-pot" d="M944 760l-12-70h80l-12 70Z" />
      <path className="sa-leaf-2" d="M972 690c-36-22-56-62-46-104 28 20 44 56 46 104Z" />
      <path className="sa-leaf" d="M972 690c18-40 52-64 92-64-12 36-46 58-92 64Z" />
      </g>

      {/* plants: tall grass by the arches */}
      <path className="sa-leaf" d="M24 760c0-60 10-120 34-170 8 60 0 120-14 170Z" />
      <path className="sa-leaf-2" d="M60 760c6-50 26-96 60-126-2 50-20 94-42 126Z" />
      <path className="sa-leaf" d="M1404 760c0-64-12-124-38-176-8 62 2 124 16 176Z" />
      <path className="sa-leaf-2" d="M1368 760c-8-52-30-98-64-128 2 52 22 96 44 128Z" />
    </svg>
  );
}
