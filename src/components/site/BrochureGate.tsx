"use client";
/**
 * Brochure download asks for a name and number once (spec v2 §6). After the
 * first time, this phone remembers and shows the link straight away.
 * Other resources are never gated.
 */
import { useLocalStorage } from "@/lib/client-store";
import type { Lang } from "@/i18n/config";
import { LeadForm } from "./LeadForm";

export function BrochureGate({ lang, url, title, privacyHref }: { lang: Lang; url: string; title: string; privacyHref: string }) {
  const [flag, setFlag] = useLocalStorage("lts-brochure");
  const known = flag === "1";
  const link = (
    <p style={{ marginTop: "0.75rem" }}>
      <a className="btn btn-primary" href={url} rel="noopener noreferrer" download>
        {lang === "ml" ? `${title} ഡൗൺലോഡ് ചെയ്യാം` : `Download ${title}`}
      </a>
    </p>
  );
  if (known) return link;
  return (
    <LeadForm
      lang={lang}
      source="brochure"
      submitLabel={lang === "ml" ? "ബ്രോഷർ നേടാം" : "Get the brochure"}
      whatsappText={lang === "ml" ? "നമസ്കാരം, വെബ്സൈറ്റിൽ നിന്ന് ബ്രോഷർ ഡൗൺലോഡ് ചെയ്തു." : "Hello, I downloaded the brochure from the website."}
      privacyHref={privacyHref}
      idPrefix="brochure"
      withLastClass={false}
      success={link}
      onSuccess={() => setFlag("1")}
    />
  );
}
