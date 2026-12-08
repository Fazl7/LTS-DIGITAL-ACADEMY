import type { ReactNode } from "react";

export interface AutoMarqueeRow {
  id: string;
  content: ReactNode;
  className?: string;
  reverse?: boolean;
}

export function AutoMarquee({
  rows,
  label,
  className = "",
}: {
  rows: AutoMarqueeRow[];
  label: string;
  className?: string;
}) {
  return (
    <div className={`x-auto-marquee ${className}`} role="region" aria-label={label}>
      {rows.map((row) => (
        <div className={`x-auto-marquee-row ${row.className ?? ""}`} key={row.id}>
          <div className={`x-auto-marquee-track${row.reverse ? " x-auto-marquee-track--reverse" : ""}`}>
            <div className="x-auto-marquee-set">{row.content}</div>
            <div className="x-auto-marquee-set x-auto-marquee-set--duplicate" aria-hidden="true" inert>
              {row.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
