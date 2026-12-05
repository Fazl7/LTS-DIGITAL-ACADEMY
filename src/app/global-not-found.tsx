import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { SITE_DIRECTION } from "@/design/tokens";
import { SITE_PALETTE, paletteCss } from "@/design/palettes";
import { directionFonts } from "@/design/fonts";
import { SmilePath } from "@/components/smile-path/SmilePath";
import { siteViewport } from "@/i18n/meta";

export const metadata: Metadata = {
  title: "Page not found · Live to Smile Digital Academy",
  robots: { index: false, follow: true },
};
export const viewport = siteViewport;

const D = SITE_DIRECTION;

/** Spec §4: a path with a gentle "you took a detour" line and a way back, in both languages. */
export default async function GlobalNotFound() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const f = directionFonts[D];
  return (
    <html lang="en-IN">
      <body
        data-direction={D}
        data-palette={SITE_PALETTE}
        className={`proto site ${f.className}`}
        style={{ ["--font-display" as string]: f.display, ["--font-text" as string]: f.text }}
      >
        <style nonce={nonce}>{paletteCss(SITE_PALETTE)}</style>
        <main className="hero" style={{ maxWidth: "40rem" }}>
          <div>
            <p className="eyebrow">404</p>
            <h1>You took a small detour.</h1>
            <p className="lede">
              This page isn&apos;t here. Maybe it moved. It happens, and the way back is short.
            </p>
            <p lang="ml-IN">ഈ പേജ് ഇവിടെയില്ല. തിരികെ പോകാൻ എളുപ്പമാണ്.</p>
            <div className="actions">
              <a className="btn btn-primary" href="/">
                Back to the start
              </a>
              <a className="btn btn-secondary" href="/ml" lang="ml-IN" hrefLang="ml">
                മലയാളം
              </a>
            </div>
          </div>
          <SmilePath
            variant={D}
            title="Your way back"
            youAreHere="you are here"
            stops={[
              { id: "here", label: "This missing page", kind: "start" },
              { id: "home", label: "Home", kind: "step" },
              { id: "route", label: "Your route", kind: "goal" },
            ]}
          />
        </main>
      </body>
    </html>
  );
}
