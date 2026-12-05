/**
 * Language routing, retired URLs and the strict CSP (spec v2 §1, §8, §9).
 *  - Out-of-scope legacy URLs answer 410 Gone (never redirected into the academy).
 *  - /en/... is redirected to the clean English URL.
 *  - /ml/... and review pages are served as they are.
 *  - Every other site path is served from the internal /en tree.
 *  - Every HTML response gets a per-request CSP nonce.
 *  - Gap slots: on in dev and preview builds, or with ?gaps=1 (remembered
 *    for the browser session; ?gaps=0 turns it off). Visitors never see them.
 * Legacy 301s run earlier, from next.config redirects().
 */
import { NextResponse, type NextRequest } from "next/server";
import { GONE_PATHS } from "../redirects/index";
import { buildCsp, newNonce } from "./lib/csp";
import { analyticsConfig } from "./lib/analytics";
import { GAPS_COOKIE, GAPS_HEADER, gapsBuild, wantsGaps } from "./lib/gaps";
import { PALETTE_HEADER, UI_HEADER, isV3Path } from "./design/v3/routes";
import { V3_PALETTES } from "./design/v3/palettes";

const GONE_HTML = `<!doctype html><html lang="en-IN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>This page has been removed</title><body style="font:1.0625rem/1.6 system-ui,sans-serif;max-width:36rem;margin:3rem auto;padding:0 1rem"><h1>This page has been removed</h1><p>This website is now only about the Live to Smile Digital Academy: online study for 10th, Plus Two, degree and PG.</p><p><a href="/">Go to the academy home page</a></p></body></html>`;

const dev = process.env.NODE_ENV === "development";

export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const clean = path.replace(/\/$/, "") || "/";

  if (GONE_PATHS.has(clean)) {
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex",
        "cache-control": "public, max-age=3600",
        "content-security-policy": "default-src 'none'; style-src-attr 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
      },
    });
  }

  if (path === "/en" || path.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = path.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  // Review pages (prototypes, colour lab) switch off at launch (phase 10).
  if (path.startsWith("/prototypes") && process.env.REVIEW_PAGES === "off") {
    return new NextResponse("Not found", { status: 404, headers: { "x-robots-tag": "noindex" } });
  }

  const nonce = newNonce();
  // The prototypes are static review pages (no nonce possible); removed at launch.
  const csp = buildCsp(nonce, { dev, review: path.startsWith("/prototypes"), analyticsOrigin: analyticsConfig()?.origin });
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("content-security-policy", csp);

  const gapsParam = req.nextUrl.searchParams.get("gaps");
  const gaps = wantsGaps({ build: gapsBuild(), param: gapsParam, cookie: req.cookies.get(GAPS_COOKIE)?.value });
  // Only the proxy may set this header; drop any copy a browser sends.
  requestHeaders.delete(GAPS_HEADER);
  if (gaps) requestHeaders.set(GAPS_HEADER, "1");
  // UI overhaul: which pages wear the new layout (header, footer, palette).
  requestHeaders.delete(UI_HEADER);
  if (isV3Path(path)) requestHeaders.set(UI_HEADER, "v3");
  // Palette preview on rebuilt pages: ?palette=fresh-campus (review aid until one is locked).
  requestHeaders.delete(PALETTE_HEADER);
  const pal = req.nextUrl.searchParams.get("palette");
  if (pal && (V3_PALETTES as readonly string[]).includes(pal)) requestHeaders.set(PALETTE_HEADER, pal);

  const passThrough = path === "/ml" || path.startsWith("/ml/") || path.startsWith("/prototypes");
  let res: NextResponse;
  if (passThrough) {
    res = NextResponse.next({ request: { headers: requestHeaders } });
  } else {
    const url = req.nextUrl.clone();
    url.pathname = `/en${path === "/" ? "" : path}`;
    res = NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  }
  res.headers.set("content-security-policy", csp);
  if (gaps) {
    res.headers.set("x-robots-tag", "noindex");
    res.headers.set("cache-control", "private, no-store");
  }
  if (gapsParam === "1" || gapsParam === "0") {
    res.cookies.set(GAPS_COOKIE, gapsParam === "1" ? "1" : "", {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: req.nextUrl.protocol === "https:",
      maxAge: gapsParam === "1" ? undefined : 0,
    });
  }
  return res;
}

export const config = {
  matcher: [
    // Everything except Next internals, media, API and files with an extension.
    "/((?!_next/|media/|api/|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
