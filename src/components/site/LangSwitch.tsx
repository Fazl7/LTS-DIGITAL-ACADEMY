"use client";
/**
 * Language switch. Works from the current path, so it is correct on every
 * page; the server-rendered href works with JS off. Remembers the choice
 * locally (spec v2 §6: remembered locally).
 */
import { usePathname } from "next/navigation";
import type { Lang } from "@/i18n/config";

/** "/en/about", "/ml/about", "/about" -> { lang, rest: "/about" } */
export function splitLang(pathname: string): { lang: Lang; rest: string } {
  const m = pathname.match(/^\/(en|ml)(?=\/|$)(.*)$/);
  if (m) return { lang: m[1] as Lang, rest: m[2] || "/" };
  return { lang: "en", rest: pathname || "/" };
}

export function otherLangHref(pathname: string): string {
  const { lang, rest } = splitLang(pathname);
  return lang === "ml" ? rest : rest === "/" ? "/ml" : `/ml${rest}`;
}

export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname() ?? "/";
  const other: Lang = lang === "en" ? "ml" : "en";
  return (
    <a
      className="lang-switch"
      href={otherLangHref(pathname)}
      hrefLang={other}
      lang={other}
      onClick={() => {
        try {
          localStorage.setItem("lts-lang", other);
        } catch {}
      }}
    >
      {label}
    </a>
  );
}
