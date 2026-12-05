"use client";
import { useMounted } from "@/lib/client-store";

/** Shown only with JS (window.print); without JS the hint text explains the phone's own print menu. */
export function PrintButton({ label }: { label: string }) {
  const mounted = useMounted();
  if (!mounted || typeof window.print !== "function") return null;
  return (
    <button type="button" className="btn btn-primary" onClick={() => window.print()}>
      {label}
    </button>
  );
}
