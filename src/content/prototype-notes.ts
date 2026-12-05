import type { Direction } from "@/design/tokens";

/**
 * Spec §6: each prototype ships with what it gets right, what it gets wrong,
 * and the agent's recommendation. Written after reviewing 360px and 1280px
 * screenshots in light, dark and Malayalam on 2026-12-05.
 */
export const prototypeNotes: Record<Direction, { right: string; wrong: string; recommendation: string }> = {
  "warm-notebook": {
    right:
      "Feels the most like someone made it for this learner, and the least like an admission site. The hand-drawn path makes the Smile Path personal. The honesty line works naturally as a margin note. Baloo Chettan 2 gives Malayalam headlines the same warmth as the English. The ruled paper prints well.",
    wrong:
      "The busiest of the three: ruled lines, tilted cards and hand-cut button edges together can tip toward 'school notebook', which a 40-year-old working adult may find childish. Ruled lines behind body text cost a little legibility in sunlight. Fraunces is the heaviest Latin font here (118KB). Fee and approval tables will need a calmer treatment.",
    recommendation:
      "Recommended as the base, with discipline: keep the paper, ink path, margin notes and soft serif; keep ruled lines out of reading areas; drop the card tilt; and use Clear Campus's plain grid for fees, rules and approvals.",
  },
  "clear-campus": {
    right:
      "The most trustworthy for fees, rules and approvals, and the easiest to print for family. Anek plus Noto Sans Malayalam is the most legible Malayalam pairing at small sizes. The thin, precise path reads like an official route.",
    wrong:
      "This is the risk the spec names: it looks like many admission sites. Navy blocks and an uppercase eyebrow feel institutional rather than 'someone will walk with me'. It has the heaviest Malayalam pages (Noto Sans Malayalam is ~196KB; 623KB total).",
    recommendation:
      "Not as the main direction. Borrow its grid, table and rule-box styles for /approvals-validity, fee tables and program rules inside the chosen direction.",
  },
  "quiet-morning": {
    right:
      "The calmest and most spacious, with the largest body text (18px). It is the lightest page (330KB in English) and had the lowest blocking time in Lighthouse. The soft path suits a calm, low-pressure tone.",
    wrong:
      "As the spec warns, the softness weakens authority on fee and approval content. The light serif headline passes AA but reads thin on cheap screens in sunlight, and the gradient is nearly invisible on low-end displays. At 360px the hero is the longest of the three.",
    recommendation:
      "Not as the main direction. Its generous spacing and larger body size are worth adopting for the chosen direction's reading pages (blog, how-we-teach).",
  },
};
