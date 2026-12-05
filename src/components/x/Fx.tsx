"use client";
/**
 * Motion engine for the Grounded & Executive UI. No library; ~4 KB.
 * Only transform and opacity animate. Everything is an enhancement:
 * JS off, reduced motion and Data saver (html[data-lite]) all leave the
 * content fully visible and usable.
 *
 *  [data-reveal]      rises in when scrolled into view (titles split by word)
 *  [data-count]       counts up once (verified numbers only)
 *  [data-progress]    sets --p 0..1 while the element crosses the viewport
 *  [data-tilt]        3D tilt + glare toward the pointer (fine pointers only)
 *  [data-magnetic]    button leans toward the pointer
 *  [data-spotlight]   soft light follows the pointer inside a card grid
 *  [data-journey]     scroll story: marks the active step, drives the sticky visual
 *  [data-stepper]     sticky page stepper follows the section in view
 *  [data-header]      header hides on scroll down, returns on scroll up
 *  [data-scrollbar]   reading progress bar
 *  .x-ripple          tap ripple
 *  window "v3:celebrate" → confetti (from the course finder)
 */
import { useEffect } from "react";
import { celebrate } from "@/components/v3/Motion";

const html = () => document.documentElement;
const motionOn = () => html().classList.contains("motion") && !html().hasAttribute("data-lite");
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const ease = (t: number) => 1 - (1 - t) ** 4;

function reveal() {
  // Cards, steps and list items in the shared blocks rise in one after another.
  document.querySelectorAll(".x-card-grid, .x-rules, .stack, .campus-list, .opts").forEach((g) =>
    [...g.children].forEach((c, i) => {
      if (!(c instanceof HTMLElement) || c.hasAttribute("data-reveal")) return;
      c.setAttribute("data-reveal", "");
      c.style.setProperty("--d", `${Math.min(i, 8) * 80}ms`);
    }),
  );
  const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")];
  const vh = window.innerHeight;
  els.forEach((e) => e.getBoundingClientRect().top < vh * 0.92 && e.classList.add("is-in"));
  html().classList.add("x-ready");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
  );
  els.forEach((e) => io.observe(e));
  // Anything added later (tab switches) reveals immediately.
  const mo = new MutationObserver(() => document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((e) => io.observe(e)));
  mo.observe(document.body, { childList: true, subtree: true });
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

function counters() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        const to = Number(el.dataset.count);
        if (!Number.isFinite(to)) return;
        const fmt = new Intl.NumberFormat(el.dataset.locale || "en-IN");
        const t0 = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - t0) / 1800);
          el.textContent = fmt.format(Math.round(to * ease(t)));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    { threshold: 0.5 },
  );
  document.querySelectorAll("[data-count]").forEach((e) => io.observe(e));
  return () => io.disconnect();
}

/** One scroll listener for progress, header and reading bar. */
function scroller() {
  const prog = [...document.querySelectorAll<HTMLElement>("[data-progress]")];
  const header = document.querySelector<HTMLElement>("[data-header]");
  const bar = document.querySelector<HTMLElement>("[data-scrollbar]");
  let lastY = window.scrollY;
  let raf = 0;
  const update = () => {
    raf = 0;
    const y = window.scrollY;
    const vh = window.innerHeight;
    for (const el of prog) {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      el.style.setProperty("--p", p.toFixed(4));
    }
    if (header) {
      header.classList.toggle("is-solid", y > 24);
      const menuOpen = header.querySelector("details[open]");
      header.classList.toggle("is-hidden", !menuOpen && y > 320 && y > lastY + 4);
      if (y < lastY - 4) header.classList.remove("is-hidden");
    }
    if (bar) {
      const max = document.documentElement.scrollHeight - vh;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }
    lastY = y;
  };
  const on = () => (raf ||= requestAnimationFrame(update));
  update();
  window.addEventListener("scroll", on, { passive: true });
  window.addEventListener("resize", on);
  return () => {
    window.removeEventListener("scroll", on);
    window.removeEventListener("resize", on);
    cancelAnimationFrame(raf);
  };
}

function tilt() {
  if (!finePointer()) return;
  const els = [...document.querySelectorAll<HTMLElement>("[data-tilt]")];
  const offs = els.map((el) => {
    const max = Number(el.dataset.tilt) || 8;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
        el.classList.add("is-tilting");
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  });
  return () => offs.forEach((o) => o());
}

function magnetic() {
  if (!finePointer()) return;
  const els = [...document.querySelectorAll<HTMLElement>("[data-magnetic]")];
  const offs = els.map((el) => {
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${(x * 0.22).toFixed(1)}px, ${(y * 0.3).toFixed(1)}px)`;
    };
    const leave = () => (el.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  });
  return () => offs.forEach((o) => o());
}

function spotlight() {
  if (!finePointer()) return;
  const grids = [...document.querySelectorAll<HTMLElement>("[data-spotlight]")];
  const offs = grids.map((g) => {
    const move = (e: PointerEvent) => {
      g.querySelectorAll<HTMLElement>(".x-spot").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
        card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
      });
    };
    g.addEventListener("pointermove", move);
    return () => g.removeEventListener("pointermove", move);
  });
  return () => offs.forEach((o) => o());
}

function journey() {
  const box = document.querySelector<HTMLElement>("[data-journey]");
  if (!box) return;
  const steps = [...box.querySelectorAll<HTMLElement>("[data-step]")];
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const n = (e.target as HTMLElement).dataset.step!;
        box.dataset.active = n;
        steps.forEach((s) => s.classList.toggle("is-active", s.dataset.step === n));
      }
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  steps.forEach((s) => io.observe(s));
  return () => io.disconnect();
}

function stepper() {
  const nav = document.querySelector<HTMLElement>("[data-stepper]");
  if (!nav) return;
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter((x): x is HTMLElement => !!x);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a, i) => {
          const on = a.hash === `#${e.target.id}`;
          if (on) {
            a.setAttribute("aria-current", "step");
            nav.style.setProperty("--k", String(i));
            const list = a.closest("ol");
            if (list) list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.clientWidth / 2, behavior: motionOn() ? "smooth" : "auto" });
          } else a.removeAttribute("aria-current");
        });
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  targets.forEach((t) => io.observe(t));
  return () => io.disconnect();
}

function ripple() {
  const on = (e: PointerEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>(".x-ripple");
    if (!el) return;
    const r = el.getBoundingClientRect();
    const s = document.createElement("span");
    s.className = "x-ripple-ink";
    s.style.left = `${e.clientX - r.left}px`;
    s.style.top = `${e.clientY - r.top}px`;
    el.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  };
  document.addEventListener("pointerdown", on);
  return () => document.removeEventListener("pointerdown", on);
}

/** Close the mobile menu when a link inside it is followed. */
function menu() {
  const d = document.querySelector<HTMLDetailsElement>("[data-menu]");
  if (!d) return;
  const close = (e: Event) => (e.target as HTMLElement).closest("a") && (d.open = false);
  const toggle = () => html().classList.toggle("x-menu-open", d.open);
  d.addEventListener("click", close);
  d.addEventListener("toggle", toggle);
  return () => {
    d.removeEventListener("click", close);
    d.removeEventListener("toggle", toggle);
  };
}

export function Fx() {
  useEffect(() => {
    const offs: (void | (() => void))[] = [stepper(), journey(), menu(), scroller()];
    if (motionOn()) offs.push(reveal(), counters(), tilt(), magnetic(), spotlight(), ripple());
    else document.querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("is-in"));
    const onCelebrate = (e: Event) => {
      const d = (e as CustomEvent<{ x?: number; y?: number }>).detail ?? {};
      celebrate(d.x, d.y);
    };
    window.addEventListener("v3:celebrate", onCelebrate);
    return () => {
      offs.forEach((o) => o?.());
      window.removeEventListener("v3:celebrate", onCelebrate);
    };
  }, []);
  return null;
}
