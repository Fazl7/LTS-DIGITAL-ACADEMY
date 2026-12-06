/**
 * Virtual campus (spec v2 §5). Navigation first: every place is a text link
 * to a real part of the academy. Atmosphere comes from real photos only;
 * until they exist the illustration is marked as such.
 */
import type { Metadata } from "next";
import { localePath } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { langOf } from "@/i18n/page";
import { getPhotos } from "@/lib/trust";
import { breadcrumbJsonLd } from "@/lib/seo";
import { siteCopy } from "@/content/copy/site";
import { CampusMap } from "@/components/site/CampusMap";
import { Gallery } from "@/components/site/proof";
import { Gap, JsonLd, PageHeader, Section } from "@/components/site/ui";
import { SmilePath } from "@/components/smile-path/SmilePath";
import { SITE_DIRECTION } from "@/design/tokens";
import { END_TO_END } from "@/content/programmes";
import { newestFirst } from "@/components/x/sections";

export const revalidate = 3600;

const C = {
  en: {
    title: "Virtual campus",
    meta: "Walk through the Live to Smile academy online: classroom, library, mentor room, notice board, exam hall, results and front office.",
    intro: "We teach online, but there is a real academy behind every link. Each place below takes you to that part of it.",
    mapH: "Places on the campus",
    routeH: "Your route through the campus",
    routeNote: "These are the steps. How far and how fast you go depends on you, and we'll be beside you at each one.",
    photosH: "Real photos from our classes",
    photosEmpty: "Real screenshots of live classes and mentor sessions, with consent",
    convoH: "From our convocations",
    you: "you start here",
  },
  ml: {
    title: "വെർച്വൽ ക്യാമ്പസ്",
    meta: "ലിവ് ടു സ്മൈൽ അക്കാദമിയിലൂടെ ഓൺലൈനായി: ക്ലാസ് മുറി, ലൈബ്രറി, മെന്റർ റൂം, നോട്ടീസ് ബോർഡ്, പരീക്ഷാ ഹാൾ, റിസൾട്ട്, ഫ്രണ്ട് ഓഫീസ്.",
    intro: "ഞങ്ങൾ ഓൺലൈനായാണ് പഠിപ്പിക്കുന്നത്, പക്ഷേ ഓരോ ലിങ്കിനും പിന്നിൽ ഒരു യഥാർത്ഥ അക്കാദമിയുണ്ട്. താഴെയുള്ള ഓരോ ഇടവും അതിന്റെ ആ ഭാഗത്തേക്ക് കൊണ്ടുപോകും.",
    mapH: "ക്യാമ്പസിലെ ഇടങ്ങൾ",
    routeH: "ക്യാമ്പസിലൂടെ നിങ്ങളുടെ വഴി",
    routeNote: "ഇവയാണ് ചുവടുകൾ. എത്ര ദൂരം, എത്ര വേഗം എന്നത് നിങ്ങളെ ആശ്രയിച്ചിരിക്കുന്നു; ഓരോ ചുവടിലും ഞങ്ങൾ കൂടെയുണ്ടാകും.",
    photosH: "ഞങ്ങളുടെ ക്ലാസുകളിൽ നിന്നുള്ള യഥാർത്ഥ ചിത്രങ്ങൾ",
    photosEmpty: "Real screenshots of live classes and mentor sessions, with consent",
    convoH: "ഞങ്ങളുടെ കോൺവൊക്കേഷനുകളിൽ നിന്ന്",
    you: "ഇവിടെ നിന്ന് തുടങ്ങാം",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/virtual-campus">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/virtual-campus", C[lang].title, C[lang].meta);
}

export default async function VirtualCampus({ params }: PageProps<"/[lang]/virtual-campus">) {
  const lang = await langOf(params);
  const c = C[lang];
  const photos = ["live-class", "mentor-session", "campus"].flatMap((k) => getPhotos(k as "live-class"));
  // Until class photos arrive (G04), show the newest convocation photos.
  const convo = newestFirst(getPhotos("convocation").concat(getPhotos("graduation"))).slice(0, 6);
  const crumbs = [{ label: c.title, path: "/virtual-campus" }];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, crumbs, siteCopy[lang].breadcrumbHome)} />
      <PageHeader lang={lang} title={c.title} intro={<p>{c.intro}</p>} crumbs={crumbs} />

      <Section id="places" title={c.mapH}>
        <CampusMap lang={lang} title={c.mapH} />
      </Section>

      <Section id="route" title={c.routeH} intro={c.routeNote}>
        <div style={{ marginTop: "1.25rem", maxWidth: "34rem" }}>
          <SmilePath
            variant={SITE_DIRECTION}
            title={c.routeH}
            youAreHere={c.you}
            stops={END_TO_END.map((s, i) => ({
              id: s.id,
              label: s.title[lang],
              kind: i === 0 ? "start" : i === END_TO_END.length - 1 ? "goal" : "step",
            }))}
          />
        </div>
      </Section>

      <Section id="photos" title={photos.length || !convo.length ? c.photosH : c.convoH}>
        {photos.length ? (
          <Gallery photos={photos} lang={lang} />
        ) : (
          <>
            <Gap id="G04" label={c.photosEmpty} />
            {convo.length > 0 && <Gallery photos={convo} lang={lang} />}
          </>
        )}
        <p className="muted small" style={{ marginTop: "1rem" }}>
          <a href={localePath(lang, "/results-reviews#convocation")}>{lang === "ml" ? "കോൺവൊക്കേഷൻ ഹാൾ" : "Convocation hall"}</a>
        </p>
      </Section>
    </>
  );
}
