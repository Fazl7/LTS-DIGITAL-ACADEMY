"use client";
/**
 * The motion layer for the UI overhaul. One small script, no library.
 * Everything here only enhances: with JS off, in Lite mode or with
 * reduced motion, content is already there and readable.
 *
 *  - [data-reveal]        fades/rises in when scrolled into view
 *  - [data-count]         counts up once to its real value (verified numbers only)
 *  - [data-progress]      sets --p (0..1) as the section scrolls; the path rail scales with it
 *  - [data-walker]        hero learner walks the campus path; chips move them
 *  - [data-hero-chip]     starting-point chips: show that route preview instead of leaving the page
 *  - [data-stepper]       sticky stepper marks the section in view
 *  - .v3-ripple           tap ripple
 *  - window "v3:celebrate" event: a gentle confetti burst
 * Only transform and opacity animate (60 fps on a mid-range phone).
 */
import { useEffect } from "react";

const motionOn = () => document.documentElement.classList.contains("motion") && !document.documentElement.hasAttribute("data-lite");
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function reveal() {
  const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)");
  if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("is-in"));
  // Anything already on screen stays visible (no flash); only what is below the fold waits to rise in.
  const vh = window.innerHeight;
  els.forEach((e) => {
    if (e.getBoundingClientRect().top < vh) e.classList.add("is-in");
  });
  document.documentElement.classList.add("v3-ready");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  els.forEach((e) => io.observe(e));
  return () => io.disconnect();
}

function counters() {
  const els = document.querySelectorAll<HTMLElement>("[data-count]");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        const to = Number(el.dataset.count);
        const fmt = new Intl.NumberFormat(el.dataset.locale || "en-IN");
        if (!Number.isFinite(to)) return;
        const t0 = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - t0) / 1400);
          el.textContent = fmt.format(Math.round(to * easeInOut(t)));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    { threshold: 0.6 },
  );
  els.forEach((e) => io.observe(e));
  return () => io.disconnect();
}

function progress() {
  const els = [...document.querySelectorAll<HTMLElement>("[data-progress]")];
  if (!els.length) return;
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height));
      el.style.setProperty("--p", p.toFixed(3));
    }
  };
  const on = () => (raf ||= requestAnimationFrame(update));
  update();
  window.addEventListener("scroll", on, { passive: true });
  window.addEventListener("resize", on);
  return () => {
    window.removeEventListener("scroll", on);
    window.removeEventListener("resize", on);
  };
}

/* ---------------- confetti ---------------- */

const COLOURS = ["var(--accent)", "var(--highlight)", "var(--fresh)", "var(--primary)"];
export function celebrate(x = window.innerWidth / 2, y = window.innerHeight / 3) {
  if (!motionOn()) return;
  const box = document.createElement("div");
  box.className = "v3-confetti";
  box.setAttribute("aria-hidden", "true");
  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
  for (let i = 0; i < 28; i++) {
    const s = document.createElement("i");
    const a = (Math.PI * 2 * i) / 28 + Math.random() * 0.4;
    const d = 70 + Math.random() * 110;
    s.style.setProperty("--dx", `${Math.cos(a) * d}px`);
    s.style.setProperty("--dy", `${Math.sin(a) * d - 60}px`);
    s.style.setProperty("--r", `${Math.random() * 540 - 270}deg`);
    s.style.background = COLOURS[i % COLOURS.length];
    s.style.animationDelay = `${Math.random() * 80}ms`;
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 1600);
}

/* ---------------- hero walker ---------------- */

function hero() {
  const walker = document.querySelector<SVGGElement>("[data-walker]");
  const path = document.querySelector<SVGPathElement>("[data-hero-path]");
  if (!walker || !path) return;
  const len = path.getTotalLength();
  let at = 0;
  let anim = 0;
  const place = (f: number) => {
    const pt = path.getPointAtLength(f * len);
    walker.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
  };
  const walkTo = (to: number, ms: number, done?: () => void) => {
    cancelAnimationFrame(anim);
    const from = at;
    const t0 = performance.now();
    walker.classList.add("is-walking");
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      at = from + (to - from) * easeInOut(t);
      place(at);
      if (t < 1) anim = requestAnimationFrame(step);
      else {
        walker.classList.remove("is-walking");
        done?.();
      }
    };
    anim = requestAnimationFrame(step);
  };
  const stops = JSON.parse(walker.dataset.stops || "{}") as Record<string, number>;
  const scene = walker.closest("svg");
  const toHall = () => {
    walker.classList.add("is-graduate");
    const r = scene?.getBoundingClientRect();
    if (r) celebrate(r.left + r.width * 0.86, r.top + r.height * 0.24);
  };
  // First visit: walk the whole campus once, gate to graduation.
  const first = setTimeout(() => walkTo(1, 5200, toHall), 700);

  const chips = [...document.querySelectorAll<HTMLAnchorElement>("[data-hero-chip]")];
  const previews = [...document.querySelectorAll<HTMLElement>("[data-hero-preview]")];
  const onChip = (e: MouseEvent) => {
    const chip = e.currentTarget as HTMLAnchorElement;
    const key = chip.dataset.heroChip!;
    if (!previews.some((p) => p.dataset.heroPreview === key)) return; // no preview: follow the link
    e.preventDefault();
    clearTimeout(first);
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    previews.forEach((p) => {
      const on = p.dataset.heroPreview === key;
      p.hidden = !on;
      p.classList.toggle("is-in", on);
    });
    walker.classList.remove("is-graduate");
    walkTo(stops[key] ?? 0, 1400);
  };
  chips.forEach((c) => {
    c.setAttribute("aria-pressed", "false");
    c.setAttribute("role", "button");
    c.addEventListener("click", onChip);
  });
  return () => {
    clearTimeout(first);
    cancelAnimationFrame(anim);
    chips.forEach((c) => c.removeEventListener("click", onChip));
  };
}

/** Chips still work without motion: they show the preview, just without the walk. */
function heroChipsNoMotion() {
  const chips = [...document.querySelectorAll<HTMLAnchorElement>("[data-hero-chip]")];
  const previews = [...document.querySelectorAll<HTMLElement>("[data-hero-preview]")];
  const onChip = (e: MouseEvent) => {
    const chip = e.currentTarget as HTMLAnchorElement;
    const key = chip.dataset.heroChip!;
    if (!previews.some((p) => p.dataset.heroPreview === key)) return;
    e.preventDefault();
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    previews.forEach((p) => (p.hidden = p.dataset.heroPreview !== key));
  };
  chips.forEach((c) => {
    c.setAttribute("aria-pressed", "false");
    c.setAttribute("role", "button");
    c.addEventListener("click", onChip);
  });
  return () => chips.forEach((c) => c.removeEventListener("click", onChip));
}

/* ---------------- sticky stepper ---------------- */

function stepper() {
  const nav = document.querySelector<HTMLElement>("[data-stepper]");
  if (!nav) return;
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter((x): x is HTMLElement => !!x);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => {
          const on = a.hash === `#${e.target.id}`;
          if (on) a.setAttribute("aria-current", "step");
          else a.removeAttribute("aria-current");
          if (on) a.scrollIntoView({ block: "nearest", inline: "center", behavior: motionOn() ? "smooth" : "auto" });
        });
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  targets.forEach((t) => io.observe(t));
  return () => io.disconnect();
}

/* ---------------- ripple ---------------- */

function ripple() {
  const on = (e: PointerEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>(".v3-ripple");
    if (!el) return;
    const r = el.getBoundingClientRect();
    const s = document.createElement("span");
    s.className = "v3-ripple-ink";
    s.style.left = `${e.clientX - r.left}px`;
    s.style.top = `${e.clientY - r.top}px`;
    el.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  };
  document.addEventListener("pointerdown", on);
  return () => document.removeEventListener("pointerdown", on);
}

export function Motion() {
  useEffect(() => {
    const offs: (void | (() => void))[] = [stepper()];
    if (motionOn()) {
      offs.push(reveal(), counters(), progress(), hero(), ripple());
    } else {
      document.querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("is-in"));
      offs.push(heroChipsNoMotion());
    }
    const onCelebrate = (e: Event) => {
      const d = (e as CustomEvent<{ x?: number; y?: number }>).detail ?? {};
      celebrate(d.x, d.y);
    };
    window.addEventListener("v3:celebrate", onCelebrate);
    return () => {
      offs.forEach((off) => off?.());
      window.removeEventListener("v3:celebrate", onCelebrate);
    };
  }, []);
  return null;
}
