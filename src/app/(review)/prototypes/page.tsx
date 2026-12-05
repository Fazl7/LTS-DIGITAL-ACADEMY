import Link from "next/link";
import { GAPS } from "@/content/gaps";
import { SITE_PALETTE, paletteCss } from "@/design/palettes";

/**
 * Phase 1–2 review index. Becomes the real Home in phase 3, after a
 * direction is chosen.
 */
export default function ReviewIndex() {
  return (
    <main className="review-index" data-palette={SITE_PALETTE}>
      <style>{paletteCss(SITE_PALETTE)}</style>
      <p className="ri-kicker">Live to Smile Digital Academy · review build</p>
      <h1>Pick a direction and a palette</h1>
      <p>
        <Link href="/prototypes/colour-lab">Open the Colour Lab</Link> to compare the four palettes on the real hero,
        checker, fee card and footer, with measured contrast for every pair.
      </p>
      <p>
        Three coded prototypes of the Home hero and the first two checker steps. The content is the same in all
        three, so only the art direction differs (spec §6). Each one works with JavaScript off, in Malayalam and
        English, and in light and dark mode.
      </p>
      <ol className="ri-list">
        <li>
          <Link href="/prototypes/warm-notebook">Warm Notebook</Link>: friendly, hand-made, encouraging
        </li>
        <li>
          <Link href="/prototypes/clear-campus">Clear Campus</Link>: modern, trustworthy, institutional
        </li>
        <li>
          <Link href="/prototypes/quiet-morning">Quiet Morning</Link>: calm, spacious, low-pressure
        </li>
      </ol>
      <p>
        Try: <Link href="/prototypes/warm-notebook?last=10-pending&pending=2&board=kerala&attempted=this-year#checker">a learner who could take the SAY exam instead</Link>,{" "}
        <Link href="/prototypes/clear-campus?lang=ml&start=12">the Malayalam version</Link>,{" "}
        <Link href="/prototypes/quiet-morning?theme=dark">dark mode</Link>.
      </p>

      <h2>Open gaps ({GAPS.length})</h2>
      <p>These are never invented. Each one shows as a marked placeholder until you supply it. Full list: docs/GAPS.md.</p>
      <ul className="ri-gaps">
        {GAPS.map((g) => (
          <li key={g.id}>
            <strong>{g.id}</strong> {g.title}
            {g.blocks && <span> (blocks {g.blocks})</span>}
          </li>
        ))}
      </ul>
    </main>
  );
}
