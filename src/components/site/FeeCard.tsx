import type { Lang } from "@/i18n/config";
import type { Fee } from "@/lib/trust/types";
import { CheckedOn } from "./ui";

const C = {
  en: { total: "Full fee", includes: "Included", excludes: "Not included", instalments: "Pay in instalments", emi: "EMI", source: "From" },
  ml: { total: "ആകെ ഫീസ്", includes: "ഉൾപ്പെടുന്നത്", excludes: "ഉൾപ്പെടാത്തത്", instalments: "തവണകളായി അടയ്ക്കാം", emi: "EMI", source: "ഉറവിടം" },
};

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** A fee from content/fees/: nothing hidden, always dated. */
export function FeeCard({ fee, lang, id }: { fee: Fee; lang: Lang; id?: string }) {
  const c = C[lang];
  return (
    <article className="fee-card" id={id}>
      <h3>{fee.label[lang]}</h3>
      <p className="fee-amount">
        {c.total}: {inr(fee.total)}
      </p>
      {fee.includes.length > 0 && (
        <div>
          <p className="fee-kicker">{c.includes}</p>
          <ul className="prose">
            {fee.includes.map((x) => (
              <li key={x.en}>{x[lang]}</li>
            ))}
          </ul>
        </div>
      )}
      {fee.excludes.length > 0 && (
        <div>
          <p className="fee-kicker">{c.excludes}</p>
          <ul className="prose">
            {fee.excludes.map((x) => (
              <li key={x.en}>{x[lang]}</li>
            ))}
          </ul>
        </div>
      )}
      {fee.instalments.length > 0 && (
        <div>
          <p className="fee-kicker">{c.instalments}</p>
          <ul className="prose">
            {fee.instalments.map((i) => (
              <li key={i.label.en}>
                {i.label[lang]}: {inr(i.amount)}
                {i.due ? ` (${i.due[lang]})` : ""}
              </li>
            ))}
          </ul>
        </div>
      )}
      {fee.emiAvailable && fee.emiNote && (
        <p className="fee-meta">
          <strong>{c.emi}:</strong> {fee.emiNote[lang]}
        </p>
      )}
      <p className="fee-checked">
        <CheckedOn date={fee.lastChecked} lang={lang} /> · {c.source}: {fee.source}
      </p>
    </article>
  );
}
