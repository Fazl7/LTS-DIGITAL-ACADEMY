"use client";
import { useState } from "react";

/** "Copy tokens" button. Without JS the tokens are still visible to select. */
export function CopyTokens({ css }: { css: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="copy-tokens">
      <button
        type="button"
        className="btn btn-primary btn-sm"
        onClick={async () => {
          await navigator.clipboard.writeText(css);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        }}
      >
        {done ? "✓ Copied" : "Copy tokens"}
      </button>
      <details>
        <summary>Show CSS</summary>
        <pre>{css}</pre>
      </details>
    </div>
  );
}
