import { EXEC, type ExecCopy } from "@/content/copy/exec";
import { HOME_COURSES } from "@/content/home-courses";
import type { Lang } from "@/i18n/config";
import { Kicker, Title } from "./brand";
import { CoursesCarouselClient } from "./CoursesCarouselClient";

export function CoursesCarousel({ lang }: { lang: Lang }) {
  const copy = (EXEC[lang] as ExecCopy).coursesCarousel;
  return (
    <section className="x-courses" aria-labelledby="courses-carousel-title">
      <div className="x-wrap x-courses-heading">
        <Kicker>{copy.eyebrow}</Kicker>
        <Title id="courses-carousel-title" a={copy.title} hi={copy.highlight} />
      </div>
      <CoursesCarouselClient items={HOME_COURSES} copy={copy} lang={lang} />
    </section>
  );
}
