"use client";
/**
 * Browser-only values read safely during hydration (React's
 * useSyncExternalStore): the server snapshot is the "no JS" state, and the
 * browser value takes over after hydration without a setState-in-effect.
 */
import { useCallback, useSyncExternalStore } from "react";

const noop = () => () => {};

/** false on the server and during hydration, true once running in the browser. */
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

const LS_EVENT = "lts-storage";

function readLs(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** A localStorage value that updates across components and tabs. */
export function useLocalStorage(key: string): [string | null, (v: string) => void] {
  const subscribe = useCallback((cb: () => void) => {
    const onStorage = (e: Event) => {
      if (e instanceof StorageEvent ? e.key === key : (e as CustomEvent<string>).detail === key) cb();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(LS_EVENT, onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(LS_EVENT, onStorage);
    };
  }, [key]);
  const value = useSyncExternalStore(subscribe, () => readLs(key), () => null);
  const set = useCallback(
    (v: string) => {
      try {
        localStorage.setItem(key, v);
      } catch {}
      window.dispatchEvent(new CustomEvent(LS_EVENT, { detail: key }));
    },
    [key],
  );
  return [value, set];
}

/** Whether <html> has an attribute (e.g. data-lite), kept in sync. */
export function useHtmlAttribute(name: string): boolean {
  const subscribe = useCallback(
    (cb: () => void) => {
      const mo = new MutationObserver(cb);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: [name] });
      return () => mo.disconnect();
    },
    [name],
  );
  return useSyncExternalStore(subscribe, () => document.documentElement.hasAttribute(name), () => false);
}

/** A counter that changes every `ms` in the browser; null on the server. */
export function useTick(ms: number): number | null {
  const subscribe = useCallback(
    (cb: () => void) => {
      const id = setInterval(cb, ms);
      return () => clearInterval(id);
    },
    [ms],
  );
  return useSyncExternalStore(subscribe, () => Math.floor(Date.now() / ms), () => null);
}
