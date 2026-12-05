"use client";
/** The chat panel. Loaded on demand by AssistantLauncher. */
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/i18n/config";
import type { AssistantEvent } from "@/lib/assistant/engine";
import type { Card } from "@/lib/assistant/tools";
import { AssistantCard } from "./Cards";
import { assistantCopy } from "./copy";

interface Msg {
  role: "user" | "assistant";
  text: string;
  cards: Card[];
  sources: { title: string; url: string; checkedOn: string | null }[];
}

export function AssistantPanel({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const c = assistantCopy[lang];
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      abort.current?.abort();
      (document.querySelector(".assistant-launch") as HTMLElement | null)?.focus();
    };
  }, [onClose]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [msgs]);

  const update = (fn: (m: Msg) => Msg) => setMsgs((all) => [...all.slice(0, -1), fn(all[all.length - 1])]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const history = msgs.filter((m) => m.text.trim()).map((m) => ({ role: m.role, text: m.text }));
    setMsgs((m) => [...m, { role: "user", text: q, cards: [], sources: [] }, { role: "assistant", text: "", cards: [], sources: [] }]);
    setInput("");
    setBusy(true);
    abort.current = new AbortController();
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lang, message: q, history }),
        signal: abort.current.signal,
      });
      if (!res.ok || !res.body) throw new Error(String(res.status));
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, i);
          buf = buf.slice(i + 1);
          if (!line) continue;
          const ev = JSON.parse(line) as AssistantEvent;
          if (ev.t === "text") update((m) => ({ ...m, text: m.text + ev.v }));
          else if (ev.t === "replace") update((m) => ({ ...m, text: ev.v }));
          else if (ev.t === "card") update((m) => ({ ...m, cards: [...m.cards, ev.card] }));
          else if (ev.t === "sources") update((m) => ({ ...m, sources: ev.list }));
        }
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") update((m) => ({ ...m, text: m.text || "…", cards: [...m.cards, { type: "whatsapp", href: "/contact#whatsapp" }] }));
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    <section id="assistant-panel" className="assistant-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title">
      <header className="assistant-head">
        <h2 id="assistant-title">{c.title}</h2>
        <button type="button" className="assistant-close" onClick={onClose}>
          {c.close}
        </button>
      </header>
      <p className="assistant-note">{c.note}</p>
      <div className="assistant-log" ref={logRef} aria-live="polite" aria-busy={busy}>
        {msgs.length === 0 && (
          <ul className="assistant-suggest">
            {c.suggestions.map((s) => (
              <li key={s}>
                <button type="button" className="chip" onClick={() => send(s)}>
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`a-msg a-${m.role}`}>
            {m.text ? <p>{m.text}</p> : m.role === "assistant" && busy && i === msgs.length - 1 ? <p className="muted">{c.thinking}</p> : null}
            {m.cards.map((card, j) => (
              <AssistantCard key={j} card={card} lang={lang} />
            ))}
            {m.sources.length > 0 && (
              <p className="small a-sources">
                {c.sources}:{" "}
                {m.sources.map((s, j) => (
                  <span key={s.url}>
                    {j > 0 && " · "}
                    <a href={s.url}>{s.title}</a>
                    {s.checkedOn && ` (${c.checked} ${s.checkedOn})`}
                  </span>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>
      <form
        className="assistant-form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="assistant-input" className="sr-only">
          {c.placeholder}
        </label>
        <textarea
          id="assistant-input"
          ref={inputRef}
          rows={2}
          maxLength={600}
          value={input}
          placeholder={c.placeholder}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
        />
        <button type="submit" className="btn btn-primary" disabled={busy || !input.trim()}>
          {c.send}
        </button>
      </form>
    </section>
  );
}
