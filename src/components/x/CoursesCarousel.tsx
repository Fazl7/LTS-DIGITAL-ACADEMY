import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { localePath, type Lang } from "@/i18n/config";
import { AutoMarquee } from "./AutoMarquee";

/** Copies of the four pills per marquee half (at least 3): 4 x 4 = 16 pills is
 * about 3,000px, wider than a 1920px+ screen, so the loop never shows an empty
 * stretch. Only the first copy is read out and focusable; the rest are decoration. */
const REPEATS = 4;

/** The slim courses band under the hero: 10th, Plus Two, Degree, PG. The full
 * course list lives on /courses. */
export function CoursesCarousel({ lang }: { lang: Lang }) {
  const copy = (EXEC[lang] as ExecCopy).coursesCarousel;
  const pills = Array.from({ length: REPEATS }, (_, r) =>
    copy.items.map((item, i) => (
      <a
        key={`${r}-${i}`}
        className="x-course-pill"
        href={localePath(lang, item.href)}
        {...(r > 0 ? { "aria-hidden": true, tabIndex: -1, "data-repeat": "" } : {})}
      >
        {item.label}
        <span className="x-course-pill-arrow" aria-hidden="true">
          →
        </span>
      </a>
    )),
  ).flat();

  return (
    <section className="x-courses-band" data-surface="black" aria-labelledby="courses-band-title">
      <p id="courses-band-title" className="x-wrap x-courses-eyebrow">
        {copy.eyebrow}
      </p>
      <AutoMarquee className="x-auto-marquee--courses" label={copy.region} rows={[{ id: "courses", content: pills }]} />
    </section>
  );
}
