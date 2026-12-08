import { bodies } from "./bodies";
import { programmes } from "./programmes";
import type { L10n } from "@/i18n/config";

export interface HomeCourse {
  id: string;
  title: L10n;
  level: "school" | "ug" | "pg";
  university: L10n;
  duration: L10n;
  tagline: L10n;
  href: string;
}

export const HOME_COURSES: HomeCourse[] = Object.values(programmes).flatMap((programme) =>
  programme.courses.map((course, index): HomeCourse => ({
    id: `${programme.slug}-${index + 1}`,
    title: course.name,
    level: course.level === "school" ? "school" : course.level === "degree" ? "ug" : "pg",
    university: bodies[course.body].name,
    duration: course.duration,
    tagline: programme.summary,
    href: `/courses/${programme.slug}`,
  })),
);
