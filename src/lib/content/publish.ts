import type { Provenance } from "@/content/schema";

type HasProvenance = { provenance: Provenance };

/** Spec §13: unverified records never publish. */
export function publishable<T extends HasProvenance>(records: readonly T[]): T[] {
  return records.filter((r) => r.provenance.status === "verified");
}

/** "Checked on 5 Dec 2026" — every fee, date and rule shows this (spec §3, §13). */
export function checkedOnLabel(
  p: Pick<Provenance, "lastChecked">,
  lang: "en" | "ml" = "en",
): string {
  if (!p.lastChecked) return lang === "ml" ? "ഇതുവരെ പരിശോധിച്ചിട്ടില്ല" : "Not yet checked";
  const d = new Date(`${p.lastChecked}T00:00:00Z`);
  const formatted = d.toLocaleDateString(lang === "ml" ? "ml-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return lang === "ml" ? `പരിശോധിച്ചത്: ${formatted}` : `Checked on ${formatted}`;
}
