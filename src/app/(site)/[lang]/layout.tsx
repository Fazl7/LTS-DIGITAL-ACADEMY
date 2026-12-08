import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { AssistantLauncher } from "@/components/assistant/AssistantLauncher";
import "../../globals.css";
import "../../exec.css";
import "../../sunny.css";
import "../../convocation.css";
import "../../site-loader.css";
import { SITE_DIRECTION } from "@/design/tokens";
import { SITE_PALETTE, paletteCss } from "@/design/palettes";
import { convocationFonts, directionFonts, execFonts, sunnyFonts } from "@/design/fonts";
import { SITE_SKIN, SKIN_CALL_FAB, SKIN_FORCE_DARK, type Skin } from "@/design/skin";
import { PHONE_DISPLAY, PHONE_TEL } from "@/content/contact";
import { V3_PALETTES, V3_SITE_PALETTE, v3Css, type V3PaletteId } from "@/design/v3/palettes";
import { PALETTE_HEADER, UI_HEADER } from "@/design/v3/routes";
import { Fx } from "@/components/x/Fx";
import { ExecFooter, ExecHeader } from "@/components/x/sections";
import { siteCopy } from "@/content/copy/site";
import { HTML_LANG, LANGS, ML_REVIEWED, isLang, localePath } from "@/i18n/config";
import { siteViewport } from "@/i18n/meta";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { HEAD_SCRIPT } from "@/lib/head-script";
import { analyticsConfig } from "@/lib/analytics";
import { whatsappHref } from "@/components/site/ui";
import { SiteLoader } from "@/components/site/SiteLoader";

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const viewport = siteViewport;

const oldFonts = directionFonts[SITE_DIRECTION];
const SKIN_FONTS: Record<Skin, typeof execFonts> = { grounded: execFonts, sunny: sunnyFonts, convocation: convocationFonts };
const paletteStyles = paletteCss(SITE_PALETTE);

export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = siteCopy[lang];
  const h = await headers();
  const nonce = h.get("x-nonce") ?? undefined;
  const analytics = analyticsConfig();
  // UI overhaul: only the rebuilt pages wear it until the feel is approved (src/design/v3/routes.ts).
  const v3 = h.get(UI_HEADER) === "v3";
  const asked = h.get(PALETTE_HEADER);
  const v3Palette: V3PaletteId = asked && (V3_PALETTES as readonly string[]).includes(asked) ? (asked as V3PaletteId) : V3_SITE_PALETTE;
  const fonts = v3 ? SKIN_FONTS[SITE_SKIN] : oldFonts;
  return (
    <html suppressHydrationWarning lang={HTML_LANG[lang]} data-direction={SITE_DIRECTION} data-palette={SITE_PALETTE} data-ui={v3 ? "x" : undefined} data-v3-palette={v3 ? v3Palette : undefined} data-skin={v3 ? SITE_SKIN : undefined} data-theme={v3 && SKIN_FORCE_DARK[SITE_SKIN] ? "dark" : undefined}>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <style nonce={nonce}>{v3 ? v3Css(v3Palette, `[data-ui="x"]`) : paletteStyles}</style>
        <noscript>
          <style nonce={nonce} dangerouslySetInnerHTML={{ __html: ".x-site-loader { display: none !important; }" }} />
        </noscript>
        {analytics && <script defer nonce={nonce} data-domain={analytics.domain} src={analytics.src} />}
      </head>
      <body
        className={`${v3 ? "x-body" : "proto site"} ${fonts.className}`}
        data-direction={SITE_DIRECTION}
        data-palette={SITE_PALETTE}
        style={{ ["--font-display" as string]: fonts.display, ["--font-text" as string]: fonts.text }}
      >
        <SiteLoader />
        <a href="#main" className="skip-link">
          {c.skip}
        </a>
        {v3 ? <ExecHeader lang={lang} /> : <SiteHeader lang={lang} />}
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        {lang === "ml" && !ML_REVIEWED && (
          <p className="draft-banner" role="note">
            {c.draftMl}
          </p>
        )}
        {v3 ? <ExecFooter lang={lang} /> : <SiteFooter lang={lang} />}
        {v3 && <Fx />}
        <AssistantLauncher lang={lang} href={localePath(lang, "/help")} />
        <a className="sticky-wa" href={whatsappHref(c.whatsappText)} rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
            <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
          </svg>
          <span className="sticky-wa-label">{c.whatsappShort}</span>
        </a>
        {v3 && SKIN_CALL_FAB[SITE_SKIN] && (
          <a className="x-fab-call" href={`tel:${PHONE_TEL}`} aria-label={lang === "ml" ? `വിളിക്കാം: ${PHONE_DISPLAY}` : `Call ${PHONE_DISPLAY}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
            </svg>
            <span className="x-fab-label" aria-hidden="true">
              {lang === "ml" ? "വിളിക്കാം" : "Call"}
            </span>
          </a>
        )}
      </body>
    </html>
  );
}
