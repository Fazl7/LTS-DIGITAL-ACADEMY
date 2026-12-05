/**
 * Proof blocks (spec §2, §3 "Trust: proof strip everywhere"). Every value
 * comes from the files in /content (complete + consented). When proof is
 * missing, visitors see nothing; the team sees a labelled gap slot.
 */
import type { ReactNode } from "react";
import { siteCopy } from "@/content/copy/site";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { getPhotos, getReviewSources, getStudentCount } from "@/lib/trust";
import { LEARNER_TYPE_LABEL, type Photo, type Story, type TeamMember } from "@/lib/trust/types";
import { CheckedOn, Gap } from "./ui";

const fmtDate = (iso: string, lang: Lang) =>
  new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString(lang === "ml" ? "ml-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const fmtNum = (n: number, lang: Lang) => n.toLocaleString(lang === "ml" ? "ml-IN" : "en-IN");

/* ---------------- images ---------------- */

export function Picture({ photo, lang, sizes = "(min-width: 48rem) 33vw, 50vw", eager = false, className }: { photo: Photo; lang: Lang; sizes?: string; eager?: boolean; className?: string }) {
  const set = (mime: string) =>
    photo.variants
      .filter((v) => v.mime === mime)
      .map((v) => `${v.url} ${v.width}w`)
      .join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("image/avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("image/webp")} sizes={sizes} />
      <img
        src={photo.fallback.url}
        width={photo.fallback.width}
        height={photo.fallback.height}
        alt={photo.alt[lang]}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}

export function Gallery({ photos, lang, limit }: { photos: Photo[]; lang: Lang; limit?: number }) {
  const list = limit ? photos.slice(0, limit) : photos;
  if (list.length === 0) return null;
  return (
    <div className="gallery">
      {list.map((p) => (
        <figure key={p.id}>
          <Picture photo={p} lang={lang} />
          <figcaption>
            {p.caption[lang]}
            {p.year ? ` · ${p.year}` : ""}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ---------------- numbers ---------------- */

const L = {
  en: {
    learners: (n: string, y: number) => `${n} learners since ${y}`,
    asOf: "as of",
    since: "Online classes since 2020",
    sinceL: "Udma, Kasaragod",
    rating: (r: number, c: number, p: string) => `${r.toFixed(1)} out of 5 from ${c} reviews on ${p}`,
  },
  ml: {
    learners: (n: string, y: number) => `${y} മുതൽ ${n} പഠിതാക്കൾ`,
    asOf: "വരെയുള്ള കണക്ക്",
    since: "2020 മുതൽ ഓൺലൈൻ ക്ലാസുകൾ",
    sinceL: "ഉദുമ, കാസർകോട്",
    rating: (r: number, c: number, p: string) => `${p}-ൽ ${c} അഭിപ്രായങ്ങളിൽ നിന്ന് 5-ൽ ${r.toFixed(1)}`,
  },
};

/** "1,240 learners since 2020 (as of 30 Nov 2026)". Never rounded up. Nothing at all for visitors when missing. */
export function StudentCountLine({ lang }: { lang: Lang }) {
  const c = getStudentCount();
  if (!c) return <Gap slot="student-count" />;
  return (
    <span className="student-count">
      <strong>{L[lang].learners(fmtNum(c.count, lang), c.startYear)}</strong>{" "}
      <span className="muted small">
        ({lang === "ml" ? `${fmtDate(c.asOf, lang)} ${L[lang].asOf}` : `${L[lang].asOf} ${fmtDate(c.asOf, lang)}`})
      </span>
    </span>
  );
}

/** Proof strip: count, years running, verified rating, convocation photos. */
export function ProofStrip({ lang, photos = 4 }: { lang: Lang; photos?: number }) {
  const count = getStudentCount();
  const reviews = getReviewSources();
  const convocation = getPhotos("convocation").concat(getPhotos("graduation"));
  const l = L[lang];
  return (
    <div className="proof-strip">
      <div className="stat-row">
        {count ? (
          <p className="stat">
            <span className="stat-n">{fmtNum(count.count, lang)}</span>
            <span className="stat-l">
              {lang === "ml" ? `${count.startYear} മുതൽ പഠിതാക്കൾ` : `learners since ${count.startYear}`} · <CheckedOn date={count.asOf} lang={lang} />
            </span>
          </p>
        ) : (
          <Gap slot="student-count" />
        )}
        <p className="stat">
          <span className="stat-n">2020</span>
          <span className="stat-l">
            {l.since} · {l.sinceL}
          </span>
        </p>
        {reviews.map((r) => (
          <p className="stat" key={r.url}>
            <span className="stat-n">{r.rating.toFixed(1)} ★</span>
            <span className="stat-l">
              <a href={r.url} rel="noopener noreferrer">
                {l.rating(r.rating, r.count, r.platform)}
              </a>{" "}
              · <CheckedOn date={r.asOf} lang={lang} />
            </span>
          </p>
        ))}
      </div>
      {convocation.length > 0 ? <Gallery photos={convocation} lang={lang} limit={photos} /> : <Gap slot="convocation-any" />}
    </div>
  );
}

/* ---------------- stories ---------------- */

const storyCopy = {
  en: { video: "Watch their story", consent: "Shared with their consent." },
  ml: { video: "അവരുടെ കഥ കാണാം", consent: "അവരുടെ സമ്മതത്തോടെ പങ്കുവെക്കുന്നത്." },
};

export function StoryCard({ s, lang, programmeName }: { s: Story; lang: Lang; programmeName: string }) {
  return (
    <article className="card story">
      {s.quote && (
        <blockquote lang={s.quoteLang === "ml" ? "ml-IN" : "en-IN"}>
          {s.quote.split(/\n+/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </blockquote>
      )}
      <p className="story-who">
        {s.firstName} · <span className="muted">{programmeName}</span>
      </p>
      {s.learnerType && <p className="muted small">{LEARNER_TYPE_LABEL[s.learnerType][lang]}</p>}
      {s.videoUrl && (
        <p>
          <a href={s.videoUrl} rel="noopener noreferrer">
            {storyCopy[lang].video}
          </a>
        </p>
      )}
    </article>
  );
}

export function StoryGrid({ stories, lang }: { stories: Story[]; lang: Lang }) {
  const name = (slug: string) => (siteCopy[lang].programmes as Record<string, string>)[slug] ?? (lang === "ml" ? "മറ്റു കോഴ്സുകൾ" : "Other programmes");
  return (
    <>
      {stories.length > 0 && (
        <div className="card-grid">
          {stories.map((s) => (
            <StoryCard key={s.id} s={s} lang={lang} programmeName={name(s.programme)} />
          ))}
        </div>
      )}
    </>
  );
}

/* ---------------- team ---------------- */

const teamCopy = {
  en: { languages: "Languages", subjects: "Subjects", hours: "Hours" },
  ml: { languages: "ഭാഷകൾ", subjects: "വിഷയങ്ങൾ", hours: "സമയം" },
};

export function TeamCard({ m, lang }: { m: TeamMember; lang: Lang }) {
  const c = teamCopy[lang];
  return (
    <article className="card team-card">
      {m.photo ? (
        <Picture photo={m.photo} lang={lang} sizes="80px" className="team-photo" />
      ) : (
        <span className="team-initial" aria-hidden="true">
          {m.name.charAt(0)}
        </span>
      )}
      <div className="card-body">
        <h3>{m.name}</h3>
        <p className="muted">{m.role[lang]}</p>
        {m.bio && <p>{m.bio[lang]}</p>}
        <dl className="dl-inline">
          {m.languages.length > 0 && (
            <>
              <dt>{c.languages}</dt>
              <dd>{m.languages.join(", ")}</dd>
            </>
          )}
          {m.subjects.length > 0 && (
            <>
              <dt>{c.subjects}</dt>
              <dd>{m.subjects.join(", ")}</dd>
            </>
          )}
          {m.hours && (
            <>
              <dt>{c.hours}</dt>
              <dd>{m.hours}</dd>
            </>
          )}
        </dl>
      </div>
    </article>
  );
}

export function TeamGrid({ team, lang, empty }: { team: TeamMember[]; lang: Lang; empty?: ReactNode }) {
  return (
    <>
      {team.length > 0 ? (
        <div className="card-grid">
          {team.map((m) => (
            <TeamCard key={m.id} m={m} lang={lang} />
          ))}
        </div>
      ) : (
        empty
      )}
    </>
  );
}

export { fmtDate, fmtNum };
export const homeHref = (lang: Lang) => localePath(lang, "/");
