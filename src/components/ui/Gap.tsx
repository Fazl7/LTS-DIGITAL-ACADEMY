/**
 * A labelled gap slot for content we do not have yet (spec rule 1).
 *
 * Team (dev, preview builds, ?gaps=1): a dashed label that says what to add
 * and where, e.g. "ADD PHOTO: convocation 2025 → content/media/convocations/2025/".
 * Visitors: only the visitor-safe fallback (children), or nothing at all.
 * A gap is never shown to visitors as text like "G03 Student count".
 *
 *   <Gap slot="student-count" />                 a file the team drops in
 *   <Gap id="G05" label="approval wording" />    a decision or wording in code
 *   <GapBlock slot="convocation-2025" />          a block-sized slot (photo frame, card)
 */
import type { ReactNode } from "react";
import { GAPS } from "@/content/gaps";
import { findSlot } from "@/lib/content-files/slots";
import { showGaps } from "@/lib/gaps";

export { showGaps };

function describe(id?: string, slot?: string, label?: string) {
  const s = slot ? findSlot(slot) : null;
  if (s) return { verb: s.verb, what: s.what, where: s.where, gap: s.gap };
  const g = GAPS.find((x) => x.id === id);
  return { verb: "TO DO", what: label || g?.title || id || "", where: g?.where ?? "", gap: id ?? "" };
}

export async function Gap({ id, slot, label, children }: { id?: string; slot?: string; label?: string; children?: ReactNode }) {
  if (!(await showGaps())) return <>{children ?? null}</>;
  const d = describe(id, slot, label);
  return (
    <span className="gap" data-gap={d.gap} data-slot={slot}>
      <span className="gap-verb">{d.verb}:</span> {d.what}
      {d.where && <span className="gap-where"> → {d.where}</span>}
      {children ? <span className="gap-fallback"> · visitors see: {children}</span> : null}
    </span>
  );
}

/** Block-sized slot: a dashed frame where the photo, card or video will go. Nothing at all for visitors. */
export async function GapBlock({ slot, id, label, note, shape = "card", className = "" }: { slot?: string; id?: string; label?: string; note?: string; shape?: "photo" | "card" | "wide"; className?: string }) {
  if (!(await showGaps())) return null;
  const d = describe(id, slot, label);
  return (
    <div className={`gap-block gap-block-${shape} ${className}`} data-gap={d.gap} data-slot={slot}>
      <p className="gap-block-verb">{d.verb}</p>
      <p className="gap-block-what">{d.what}</p>
      {d.where && <p className="gap-block-where">{d.where}</p>}
      {note && <p className="gap-block-note">{note}</p>}
    </div>
  );
}
