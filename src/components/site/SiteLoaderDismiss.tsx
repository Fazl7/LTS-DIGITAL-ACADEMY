"use client";

import { useEffect } from "react";

export function SiteLoaderDismiss() {
  useEffect(() => {
    const root = document.documentElement;
    const loader = document.getElementById("x-site-loader");
    if (!loader) return;

    if (root.classList.contains("x-loader-skip")) {
      loader.remove();
      return;
    }

    const startedAt = Number(root.dataset.loaderStarted);
    const started = Number.isFinite(startedAt) ? startedAt : Date.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fadeDuration = reducedMotion ? 160 : 500;
    let exiting = loader.classList.contains("is-exiting");
    let readyTimer = 0;
    let failSafeTimer = 0;
    let removeTimer = 0;

    const removeLoader = () => {
      loader.remove();
      root.classList.remove("x-loader-active");
      root.classList.add("x-loader-done");
    };

    const beginExit = () => {
      if (exiting) return;
      exiting = true;
      loader.setAttribute("aria-hidden", "true");
      loader.classList.add("is-exiting");
      const timeLeft = Math.max(0, started + 2500 - Date.now());
      const duration = Math.min(fadeDuration, timeLeft);
      if (duration === 0) {
        removeLoader();
        return;
      }
      removeTimer = window.setTimeout(removeLoader, duration);
    };

    const scheduleReadyExit = () => {
      if (exiting) return;
      const minVisibleDelay = Math.max(0, started + 700 - Date.now());
      const latestStartDelay = Math.max(0, started + 2000 - Date.now());
      readyTimer = window.setTimeout(beginExit, Math.min(minVisibleDelay, latestStartDelay));
    };

    const onLoad = () => scheduleReadyExit();
    if (document.readyState === "complete") {
      scheduleReadyExit();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }
    failSafeTimer = window.setTimeout(beginExit, Math.max(0, started + 2000 - Date.now()));

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(readyTimer);
      window.clearTimeout(failSafeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return null;
}
