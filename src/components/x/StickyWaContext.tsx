"use client";
import { useEffect } from "react";

/**
 * Points the layout's mobile WhatsApp bar (.sticky-wa) at a page-specific
 * message while this page is open, and puts the generic one back on leave.
 * Without JavaScript the bar keeps its generic message, which still works.
 */
export function StickyWaContext({ href }: { href: string }) {
  useEffect(() => {
    const bar = document.querySelector<HTMLAnchorElement>("a.sticky-wa");
    if (!bar) return;
    const before = { href: bar.href, target: bar.target };
    bar.href = href;
    bar.target = "_blank";
    return () => {
      bar.href = before.href;
      bar.target = before.target;
    };
  }, [href]);
  return null;
}
