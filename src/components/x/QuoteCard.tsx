/**
 * One learner quote: clamped to six lines, with a "Read more" toggle that
 * works without JavaScript (details/summary + :has() in exec.css). Used by
 * the home Stories section and the Results page.
 */
import type { Lang } from "@/i18n/config";
import { siteCopy } from "@/content/copy/site";
import type { Story } from "@/lib/trust/types";

const LEARNER_TYPE: Record<string, { en: string; ml: string }> = {
  gulf: { en: "Studied from the Gulf", ml: "ഗൾഫിൽ നിന്ന് പഠിച്ചു" },
  "working-adult": { en: "Studied while working", ml: "ജോലിക്കൊപ്പം പഠിച്ചു" },
  homemaker: { en: "Studied between home duties", ml: "വീട്ടുജോലിക്കിടയിൽ പഠിച്ചു" },
  "gap-10th": { en: "Came back after a break", ml: "ഇടവേളയ്ക്കു ശേഷം തിരിച്ചെത്തി" },
};

const T = {
  en: { more: "Read more", less: "Show less", video: "Watch the video", learner: "Live to Smile learner" },
  ml: { more: "മുഴുവൻ വായിക്കാം", less: "ചുരുക്കാം", video: "വീഡിയോ കാണാം", learner: "ലിവ് ടു സ്മൈൽ പഠിതാവ്" },
};

const initials = (n: string) =>
  n
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function QuoteCard({ s, lang }: { s: Story; lang: Lang }) {
  const t = T[lang];
  const programme = (siteCopy[lang].programmes as Record<string, string>)[s.programme] ?? t.learner;
  const place = s.learnerType ? (LEARNER_TYPE[s.learnerType]?.[lang] ?? "") : "";
  // One line break between paragraphs; the clamp needs plain text, not block children.
  const quote = (s.quote ?? "").trim().replace(/\n\s*\n+/g, "\n");
  return (
    <figure className="x-quote">
      <svg viewBox="0 0 32 24" className="x-quote-mark" aria-hidden="true">
        <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0Zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19Z" />
      </svg>
      {quote && <blockquote lang={s.quoteLang}>{quote}</blockquote>}
      {quote.length > 160 && (
        <details className="x-quote-more">
          <summary>
            <span className="x-more-open">{t.more}</span>
            <span className="x-more-close">{t.less}</span>
          </summary>
        </details>
      )}
      {s.videoUrl && (
        <a className="x-quote-video" href={s.videoUrl} rel="noopener noreferrer">
          {t.video}
        </a>
      )}
      <figcaption>
        <span className="x-avatar" aria-hidden="true">
          {initials(s.firstName)}
        </span>
        <span>
          <b>{s.firstName}</b>
          <small>
            {programme}
            {place ? ` · ${place}` : ""}
          </small>
        </span>
      </figcaption>
    </figure>
  );
}
