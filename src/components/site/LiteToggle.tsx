"use client";
/**
 * Lite mode (spec v2 §9): no animation, fewer and smaller images. Turned on
 * automatically for Save-Data / 2G by the head script in the site layout;
 * this button lets the visitor choose, remembered locally. Hidden without JS
 * (the site is already light then).
 */
import { useHtmlAttribute, useLocalStorage, useMounted } from "@/lib/client-store";

export function LiteToggle({ on, off, hint }: { on: string; off: string; hint: string }) {
  const mounted = useMounted();
  const lite = useHtmlAttribute("data-lite");
  const [, remember] = useLocalStorage("lts-lite");
  if (!mounted) return null;
  return (
    <button
      type="button"
      className="lite-toggle"
      aria-pressed={lite}
      title={hint}
      onClick={() => {
        const next = !lite;
        if (next) document.documentElement.setAttribute("data-lite", "1");
        else document.documentElement.removeAttribute("data-lite");
        remember(next ? "1" : "0");
      }}
    >
      {lite ? on : off}
    </button>
  );
}
