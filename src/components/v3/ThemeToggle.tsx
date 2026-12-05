"use client";
/** Light by default; dark is optional (spec "UI overhaul"). Remembered on this phone; applied before paint by the head script. */
import { useHtmlAttribute, useLocalStorage } from "@/lib/client-store";

export function ThemeToggle({ lang }: { lang: "en" | "ml" }) {
  const [, setStored] = useLocalStorage("lts-theme");
  const dark = useHtmlAttribute("data-theme");
  return (
    <button
      type="button"
      className="v3-theme v3-ripple"
      aria-pressed={dark}
      onClick={() => {
        if (dark) document.documentElement.removeAttribute("data-theme");
        else document.documentElement.setAttribute("data-theme", "dark");
        setStored(dark ? "light" : "dark");
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="v3-icon">
        {dark ? (
          <path d="M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        )}
      </svg>
      <span className="v3-sr">{lang === "ml" ? "ഇരുണ്ട തീം" : "Dark theme"}</span>
    </button>
  );
}
