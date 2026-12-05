/**
 * Header (spec v2 §8): Courses ▾ | How We Teach | Fees | Gulf / NRI |
 * Resources | [Free Demo & Guidance]. Menus are <details>, so they work
 * with JS off. Our Team, Virtual Campus and Partners live in the footer.
 */
import type { ReactNode } from "react";
import { siteCopy } from "@/content/copy/site";
import { PROGRAMME_SLUGS } from "@/content/programmes";
import { localePath, type Lang } from "@/i18n/config";
import { LangSwitch } from "./LangSwitch";

function NavLinks({ lang }: { lang: Lang }) {
  const c = siteCopy[lang];
  const L = (p: string) => localePath(lang, p);
  return (
    <ul className="nav-list">
      <li>
        <details className="nav-sub">
          <summary>{c.nav.courses}</summary>
          <ul>
            {PROGRAMME_SLUGS.map((s) => (
              <li key={s}>
                <a href={L(`/courses/${s}`)}>{c.programmes[s]}</a>
              </li>
            ))}
            <li>
              <a href={L("/courses")}>{c.nav.allCourses}</a>
            </li>
          </ul>
        </details>
      </li>
      <li>
        <a href={L("/how-we-teach")}>{c.nav.howWeTeach}</a>
      </li>
      <li>
        <a href={L("/fees")}>{c.nav.fees}</a>
      </li>
      <li>
        <a href={L("/gulf-nri-admissions")}>{c.nav.gulf}</a>
      </li>
      <li>
        <a href={L("/resources")}>{c.nav.resources}</a>
      </li>
      <li>
        <a className="btn btn-primary btn-sm" href={L("/free-demo-class")}>
          {c.nav.cta}
        </a>
      </li>
    </ul>
  );
}

export function SiteHeader({ lang, extra }: { lang: Lang; extra?: ReactNode }) {
  const c = siteCopy[lang];
  return (
    <header className="site-header">
      <a href={localePath(lang, "/")} className="brand">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="brand-mark">
          <path d="M4 24 C 10 8, 20 30, 28 8" className="brand-path" />
          <circle cx="4" cy="24" r="3.4" className="brand-dot" />
        </svg>
        <span>
          {c.brand.name} <span className="brand-sub">{c.brand.sub}</span>
        </span>
      </a>
      <LangSwitch lang={lang} label={c.otherLang} />
      {extra}
      <nav aria-label={lang === "ml" ? "പ്രധാന മെനു" : "Main"} className="nav-desktop">
        <NavLinks lang={lang} />
      </nav>
      <details className="nav-mobile">
        <summary>{c.menu}</summary>
        <nav aria-label={lang === "ml" ? "പ്രധാന മെനു (മൊബൈൽ)" : "Main (mobile)"}>
          <NavLinks lang={lang} />
        </nav>
      </details>
    </header>
  );
}
