/**
 * Building blocks for the UI overhaul. Server components; motion comes from
 * data attributes that Motion.tsx enhances. Each block renders richer as
 * content files are added (photos, videos, stories, team, numbers) and
 * renders nothing for visitors when its content is missing. The team sees
 * a labelled gap slot instead.
 */
import type { ReactNode } from "react";
import type { Lang } from "@/i18n/config";
import { LEARNER_TYPE_LABEL, type Photo, type Story, type TeamMember, type Video } from "@/lib/trust/types";
import { GapBlock } from "@/components/ui/Gap";
import { Icon, IconChip, type IconName } from "./art";

export type Tone = "plain" | "primary" | "accent" | "highlight" | "fresh" | "surface";

/** A full-width colour band. Alternate tones so no two sections in a row look the same. */
export function Band({ id, tone = "plain", children, className = "", labelledBy, wave = false }: { id?: string; tone?: Tone; children: ReactNode; className?: string; labelledBy?: string; wave?: boolean }) {
  return (
    <section id={id} className={`v3-band v3-band-${tone} ${wave ? "v3-wave" : ""} ${className}`} aria-labelledby={labelledBy}>
      <div className="v3-wrap">{children}</div>
    </section>
  );
}

export function Head({ id, kicker, title, intro, icon, tone = "primary", center = false }: { id: string; kicker?: string; title: string; intro?: ReactNode; icon?: IconName; tone?: "primary" | "accent" | "highlight" | "fresh"; center?: boolean }) {
  return (
    <header className={`v3-head ${center ? "v3-center" : ""}`} data-reveal>
      {icon && <IconChip name={icon} tone={tone} />}
      {kicker && <p className="v3-kicker">{kicker}</p>}
      <h2 id={id}>{title}</h2>
      {intro && <p className="v3-intro">{intro}</p>}
    </header>
  );
}

/* ---------------- numbers ---------------- */

const fmtNum = (n: number, lang: Lang) => n.toLocaleString(lang === "ml" ? "ml-IN" : "en-IN");
export const fmtDate = (iso: string, lang: Lang) =>
  new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString(lang === "ml" ? "ml-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** A verified number that counts up once when it scrolls into view. The real value is in the HTML. */
export function Counter({ value, label, sub, lang, tone = "primary", suffix = "" }: { value: number; label: string; sub?: ReactNode; lang: Lang; tone?: "primary" | "accent" | "fresh" | "highlight"; suffix?: string }) {
  return (
    <div className={`v3-stat v3-tone-${tone}`} data-reveal>
      <p className="v3-stat-n">
        <span data-count={value} data-locale={lang === "ml" ? "ml-IN" : "en-IN"}>
          {fmtNum(value, lang)}
        </span>
        {suffix}
      </p>
      <p className="v3-stat-l">{label}</p>
      {sub && <p className="v3-stat-sub">{sub}</p>}
    </div>
  );
}

/* ---------------- photos and video ---------------- */

export function Pic({ photo, lang, sizes = "(min-width: 60rem) 30vw, 80vw", eager = false, className = "" }: { photo: Photo; lang: Lang; sizes?: string; eager?: boolean; className?: string }) {
  const set = (mime: string) =>
    photo.variants
      .filter((v) => v.mime === mime)
      .map((v) => `${v.url} ${v.width}w`)
      .join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("image/avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("image/webp")} sizes={sizes} />
      <img src={photo.fallback.url} width={photo.fallback.width} height={photo.fallback.height} alt={photo.alt[lang]} loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}

/** Polaroid-style photos, gently tilted. 1 photo = one frame, more = a fanned stack. */
export function Polaroids({ photos, lang, eager = false }: { photos: Photo[]; lang: Lang; eager?: boolean }) {
  if (!photos.length) return null;
  return (
    <div className={`v3-polaroids v3-n${Math.min(photos.length, 3)}`}>
      {photos.slice(0, 3).map((p, i) => (
        <figure key={p.id} className="v3-polaroid" style={{ ["--i" as string]: i }}>
          <Pic photo={p} lang={lang} eager={eager && i === 0} sizes="(min-width: 60rem) 18rem, 45vw" />
          {(p.caption[lang] || p.year) && <figcaption>{[p.caption[lang], p.year].filter(Boolean).join(" · ")}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

/** A gallery that grows: the first photo is big, the rest tile beside it. */
export function Gallery({ photos, lang, limit = 7 }: { photos: Photo[]; lang: Lang; limit?: number }) {
  const list = photos.slice(0, limit);
  if (!list.length) return null;
  return (
    <div className={`v3-gallery v3-g${Math.min(list.length, 5)}`}>
      {list.map((p, i) => (
        <figure key={p.id} className="v3-gallery-item" data-reveal style={{ ["--d" as string]: `${i * 60}ms` }}>
          <Pic photo={p} lang={lang} sizes={i === 0 ? "(min-width: 60rem) 50vw, 100vw" : "(min-width: 60rem) 25vw, 50vw"} />
          {p.caption[lang] && <figcaption>{[p.caption[lang], p.year].filter(Boolean).join(" · ")}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function VideoCard({ video, lang }: { video: Video; lang: Lang }) {
  return (
    <figure className="v3-video">
      {/* No autoplay, no sound by default (spec §5). Captions always. */}
      <video controls preload="none" poster={video.poster ?? undefined} width={video.width} height={video.height} playsInline>
        <source src={video.url} type="video/mp4" />
        {video.captions && <track kind="captions" src={video.captions} srcLang={lang === "ml" ? "ml" : "en"} label={lang === "ml" ? "മലയാളം" : "English"} default />}
      </video>
      {video.caption[lang] && <figcaption>{video.caption[lang]}</figcaption>}
      {video.transcript && (
        <details className="v3-why">
          <summary>{lang === "ml" ? "ട്രാൻസ്ക്രിപ്റ്റ്" : "Transcript"}</summary>
          <p>{video.transcript[lang]}</p>
        </details>
      )}
    </figure>
  );
}

/* ---------------- stories and team ---------------- */

const programmeName: Record<string, { en: string; ml: string }> = {
  "nios-10th-secondary": { en: "NIOS 10th", ml: "NIOS പത്താം ക്ലാസ്" },
  "nios-plus-two": { en: "NIOS Plus Two", ml: "NIOS പ്ലസ് ടു" },
  "bosse-jamia-urdu": { en: "BOSSE & Jamia Urdu", ml: "BOSSE & ജാമിഅ ഉർദു" },
  "ignou-programs": { en: "IGNOU", ml: "IGNOU" },
  "jain-university-online": { en: "Jain University Online", ml: "ജെയിൻ യൂണിവേഴ്സിറ്റി ഓൺലൈൻ" },
  "subharti-university-online": { en: "Subharti University (SVSU)", ml: "സുഭാർതി യൂണിവേഴ്സിറ്റി (SVSU)" },
  "sngou-calicut-programs": { en: "SNGOU & Calicut University", ml: "SNGOU & കാലിക്കറ്റ് സർവകലാശാല" },
};

/** Stories wall: tilted, colourful cards; photos and videos join in as they are added. */
export function StoryWall({ stories, lang }: { stories: Story[]; lang: Lang }) {
  if (!stories.length) return null;
  return (
    <div className="v3-wall">
      {stories.map((s, i) => (
        <article key={s.id} className={`v3-story v3-tone-${(["accent", "fresh", "highlight", "primary"] as const)[i % 4]}`} data-reveal style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
          {s.photo && <Pic photo={s.photo} lang={lang} className="v3-story-photo" sizes="5rem" />}
          {s.video && <VideoCard video={s.video} lang={lang} />}
          {s.quote && (
            <blockquote lang={s.quoteLang === "ml" ? "ml-IN" : "en-IN"}>
              <p>{s.quote}</p>
            </blockquote>
          )}
          <p className="v3-story-who">
            <strong>{s.firstName}</strong> · {programmeName[s.programme]?.[lang] ?? s.programme}
          </p>
          {s.learnerType && <p className="v3-small">{LEARNER_TYPE_LABEL[s.learnerType][lang]}</p>}
          {s.videoUrl && (
            <p>
              <a href={s.videoUrl} rel="noopener noreferrer">
                {lang === "ml" ? "അവരുടെ കഥ കാണാം" : "Watch their story"}
              </a>
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

export function MentorCards({ team, lang }: { team: TeamMember[]; lang: Lang }) {
  if (!team.length) return null;
  return (
    <div className="v3-grid v3-grid-3">
      {team.map((m, i) => (
        <article key={m.id} className="v3-card v3-lift v3-mentor" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
          {m.photo ? (
            <Pic photo={m.photo} lang={lang} className="v3-mentor-photo" sizes="7rem" />
          ) : (
            <span className={`v3-mentor-initial v3-tone-${(["primary", "accent", "fresh"] as const)[i % 3]}`} aria-hidden="true">
              {m.name.charAt(0)}
            </span>
          )}
          <h3>{m.name}</h3>
          <p className="v3-muted">{m.role[lang]}</p>
          {m.subjects.length > 0 && (
            <ul className="v3-tags">
              {m.subjects.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}
          {m.languages.length > 0 && <p className="v3-small">{m.languages.join(" · ")}</p>}
        </article>
      ))}
    </div>
  );
}

/* ---------------- the learning path (scroll storytelling) ---------------- */

/** Steps along a rail that draws itself as the section scrolls (transform only); each milestone pops in. */
export function LearningPath({ steps, icons }: { steps: { id: string; title: string; body: string }[]; icons?: IconName[] }) {
  const ICONS: IconName[] = icons ?? ["chat", "doc", "live", "form", "form", "ticket", "result", "path"];
  return (
    <div className="v3-path" data-progress>
      <div className="v3-path-rail" aria-hidden="true">
        <span />
      </div>
      <ol>
        {steps.map((s, i) => (
          <li key={s.id} className={`v3-path-step ${i % 2 ? "is-right" : ""}`} data-reveal>
            <span className={`v3-path-dot v3-tone-${(["primary", "accent", "fresh", "highlight"] as const)[i % 4]}`} aria-hidden="true">
              <Icon name={ICONS[i % ICONS.length]} />
            </span>
            <div className="v3-path-card">
              <p className="v3-path-n">{String(i + 1).padStart(2, "0")}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------- marquee ---------------- */

/** Board and university names (logos only once permitted, G05). Pauses on hover; static with reduced motion. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="v3-marquee-row" aria-hidden={hidden || undefined}>
      {items.map((b) => (
        <li key={b}>
          <span className="v3-marquee-mark" aria-hidden="true" />
          {b}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="v3-marquee">
      <div className="v3-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** Team-only slots for a section that has no content yet. Visitors get nothing. */
export function Slots({ slots }: { slots: { slot: string; shape?: "photo" | "card" | "wide"; note?: string }[] }) {
  return (
    <div className="v3-slots">
      {slots.map((s) => (
        <GapBlock key={s.slot} slot={s.slot} shape={s.shape} note={s.note} />
      ))}
    </div>
  );
}
