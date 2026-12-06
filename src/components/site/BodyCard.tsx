/**
 * One board or university: logo, our relationship (study centre or
 * independent support), its status in its own words, sources, the date we
 * checked, and the programmes we guide learners through.
 */
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { bodies, LOGO_SIZE, RELATIONSHIP, type BodyId } from "@/content/bodies";
import { programmes, programmesOf } from "@/content/programmes";
import { checkedOnLabel } from "@/lib/content/publish";
import { Sources } from "./ui";

const T = {
  en: { status: "Status, in its own words", official: "Official website", programmes: "Our programmes" },
  ml: { status: "സ്ഥാപനത്തിന്റെ സ്വന്തം വാക്കുകളിൽ", official: "ഔദ്യോഗിക വെബ്സൈറ്റ്", programmes: "ഞങ്ങളുടെ കോഴ്സുകൾ" },
};

export function BodyCard({ id, lang, showStatus = true }: { id: BodyId; lang: Lang; showStatus?: boolean }) {
  const b = bodies[id];
  const r = RELATIONSHIP[b.relationship];
  const t = T[lang];
  const [w, h] = LOGO_SIZE[id];
  return (
    <article id={id} className="x-body-card">
      <header>
        {b.logo && <img src={b.logo} alt={`${b.short} logo`} width={Math.round((w * 48) / h)} height={48} loading="lazy" decoding="async" />}
        <div>
          <h3>{b.name[lang]}</h3>
          <p className={`x-rel-badge is-${b.relationship}`}>{r.label[lang]}</p>
        </div>
      </header>
      <p>{r.body(b.short, lang)}</p>
      {showStatus && (
        <div className="x-body-status">
          <h4>{t.status}</h4>
          <p>{b.status[lang]}</p>
          <p className="x-small">
            {checkedOnLabel({ lastChecked: b.checkedOn }, lang)} · <Sources urls={b.statusSources} lang={lang} />
          </p>
        </div>
      )}
      <p className="x-small">
        {t.official}:{" "}
        <a href={b.official} rel="noopener noreferrer">
          {b.official.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </a>
      </p>
      <p className="x-small">
        {t.programmes}:{" "}
        {programmesOf(id).map((s, i) => (
          <span key={s}>
            {i > 0 && " · "}
            <a href={localePath(lang, `/courses/${s}`)}>{programmes[s].name[lang]}</a>
          </span>
        ))}
      </p>
    </article>
  );
}
