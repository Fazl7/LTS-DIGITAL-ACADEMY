/**
 * The Smile Path (spec §4): one parametric object used everywhere.
 *
 * - Real HTML list (<ol>) so it reads, prints and ranks with JS off.
 * - SVG connectors between milestones are decorative (aria-hidden).
 * - Progress is shown by node SHAPE and a text label, never colour alone:
 *     start = filled disc with the friendly mark + "you are here"
 *     step  = open ring
 *     goal  = ring with a centre dot
 * - Draw-in animation is CSS only, under 1s, and off for reduced motion.
 * - No countdowns, no percentages, no "arrival" promise: steps, not results.
 */
import type { CSSProperties } from "react";
import type { Direction } from "@/design/tokens";

export interface PathStop {
  id: string;
  label: string;
  kind: "start" | "step" | "goal";
  /** Optional small line under the label (e.g. "Where you are now"). */
  hint?: string;
}

interface Props {
  stops: PathStop[];
  variant: Direction;
  title: string;
  youAreHere: string;
  animate?: boolean;
  titleId?: string;
  className?: string;
}

/** Connector shape per art direction; i alternates the curve's side. */
export function segmentPath(variant: Direction, i: number): string {
  const s = i % 2 === 0 ? 1 : -1;
  switch (variant) {
    case "warm-notebook":
      // A slightly wobbly, hand-drawn line.
      return `M24 0 C ${24 + 11 * s} 14, ${24 - 9 * s} 30, ${24 + 3 * s} 44 S ${24 - 2 * s} 60, 24 64`;
    case "clear-campus":
      return "M24 0 L24 64";
    case "quiet-morning":
      return `M24 0 C ${24 + 18 * s} 22, ${24 - 18 * s} 42, 24 64`;
  }
}

function Node({ kind }: { kind: PathStop["kind"] }) {
  if (kind === "start") {
    return (
      <svg viewBox="0 0 28 28" className="sp-node" aria-hidden="true">
        <circle cx="14" cy="14" r="11" className="sp-node-fill" />
        {/* the friendly mark: two eyes and a small smile, abstract */}
        <circle cx="10.5" cy="12" r="1.3" className="sp-node-face" />
        <circle cx="17.5" cy="12" r="1.3" className="sp-node-face" />
        <path d="M9.5 16.2 Q14 20 18.5 16.2" className="sp-node-smile" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" className="sp-node" aria-hidden="true">
      <circle cx="14" cy="14" r="8" className="sp-node-ring" />
      {kind === "goal" && <circle cx="14" cy="14" r="3.2" className="sp-node-dot" />}
    </svg>
  );
}

export function SmilePath({ stops, variant, title, youAreHere, animate = true, titleId, className }: Props) {
  return (
    <figure className={`sp ${className ?? ""}`} data-animate={animate || undefined} aria-labelledby={titleId}>
      <figcaption id={titleId} className="sp-title">
        {title}
      </figcaption>
      <ol className="sp-list">
        {stops.map((stop, i) => (
          <li
            key={stop.id}
            className="sp-stop"
            data-kind={stop.kind}
            aria-current={stop.kind === "start" ? "step" : undefined}
            style={{ "--i": i } as CSSProperties}
          >
            {i < stops.length - 1 && (
              <svg className="sp-seg" viewBox="0 0 48 64" preserveAspectRatio="none" aria-hidden="true">
                {variant === "warm-notebook" && (
                  <path d={segmentPath(variant, i + 1)} pathLength={1} className="sp-seg-ghost" />
                )}
                <path d={segmentPath(variant, i)} pathLength={1} />
              </svg>
            )}
            <Node kind={stop.kind} />
            <span className="sp-label">
              <span className="sp-label-main">{stop.label}</span>
              {stop.kind === "start" && <span className="sp-here"> · {youAreHere}</span>}
              {stop.hint && <span className="sp-hint">{stop.hint}</span>}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
