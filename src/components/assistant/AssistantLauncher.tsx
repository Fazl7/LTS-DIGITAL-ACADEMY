"use client";
/**
 * Docked, clearly labelled help button (spec v2 §7 design). Without JS it is
 * a link to /help (search and FAQ, server-rendered). With JS, the chat panel
 * is loaded only when first opened, so pages don't pay for it up front.
 */
import { useState, type ComponentType } from "react";
import type { Lang } from "@/i18n/config";
import { assistantCopy } from "./copy";

type PanelProps = { lang: Lang; onClose: () => void };

export function AssistantLauncher({ lang, href }: { lang: Lang; href: string }) {
  const [Panel, setPanel] = useState<ComponentType<PanelProps> | null>(null);
  const [open, setOpen] = useState(false);
  const c = assistantCopy[lang];

  return (
    <>
      <a
        className="assistant-launch"
        href={href}
        aria-expanded={open}
        aria-controls="assistant-panel"
        onClick={async (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          if (!Panel) {
            const m = await import("./AssistantPanel");
            setPanel(() => m.AssistantPanel);
          }
          setOpen(true);
        }}
      >
        <span aria-hidden="true" className="assistant-dot" />
        {c.open}
      </a>
      {open && Panel && <Panel lang={lang} onClose={() => setOpen(false)} />}
    </>
  );
}
