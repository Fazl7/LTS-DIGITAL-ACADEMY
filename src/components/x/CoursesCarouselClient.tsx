import type { ExecCopy } from "@/content/copy/exec";
import type { HomeCourse } from "@/content/home-courses";
import { localePath, type Lang } from "@/i18n/config";
import { AutoMarquee } from "./AutoMarquee";

export function CoursesCarouselClient({
  items,
  copy,
  lang,
}: {
  items: HomeCourse[];
  copy: ExecCopy["coursesCarousel"];
  lang: Lang;
}) {
  const cards = items.map((item) => (
    <article className="x-course-card" key={item.id}>
      <span className="x-course-level">{copy.levels[item.level]}</span>
      <h3>{item.title[lang]}</h3>
      <p className="x-course-university">{item.university[lang]}</p>
      <p className="x-course-tagline">{item.tagline[lang]}</p>
      <div className="x-course-card-bottom">
        <span className="x-course-duration">{item.duration[lang]}</span>
        <a className="x-course-link" href={localePath(lang, item.href)}>
          {copy.knowMore} <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  ));
  const midpoint = Math.ceil(cards.length / 2);

  return (
    <AutoMarquee
      className="x-auto-marquee--courses"
      label={copy.region}
      rows={[
        { id: "courses-first", className: "x-auto-marquee-row--desktop", content: cards.slice(0, midpoint) },
        { id: "courses-second", className: "x-auto-marquee-row--desktop", content: cards.slice(midpoint), reverse: true },
        { id: "courses-mobile", className: "x-auto-marquee-row--mobile", content: cards },
      ]}
    />
  );
}
