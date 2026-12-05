/** Assistant answers as cards (spec v2 §7): a route, a fee, a resource, a booking. */
import type { Lang } from "@/i18n/config";
import type { Card } from "@/lib/assistant/tools";
import { assistantCopy } from "./copy";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function AssistantCard({ card, lang }: { card: Card; lang: Lang }) {
  const c = assistantCopy[lang];
  switch (card.type) {
    case "program":
      return (
        <div className="a-card">
          <p className="a-card-title">{card.title}</p>
          <p>{card.summary}</p>
          <a href={card.url}>{c.open_}</a>
        </div>
      );
    case "compare":
      return (
        <div className="a-card a-compare">
          <p className="a-card-kicker">{c.compare}</p>
          <AssistantCard card={card.a} lang={lang} />
          <AssistantCard card={card.b} lang={lang} />
        </div>
      );
    case "fees":
      return (
        <div className="a-card">
          <p className="a-card-title">
            {c.fees}: {card.title}
          </p>
          {card.items.length ? (
            <ul>
              {card.items.map((f) => (
                <li key={f.label}>
                  {f.label}: <strong>{inr(f.total)}</strong>{" "}
                  <span className="small muted">
                    ({c.checked} {f.checkedOn})
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p>{c.noFees}</p>
          )}
          <a href={card.url}>{c.open_}</a>
        </div>
      );
    case "resource":
      return (
        <div className="a-card">
          <p className="a-card-kicker">{c.resource}</p>
          <p className="a-card-title">{card.title}</p>
          {card.checkedOn && (
            <p className="small muted">
              {c.checked} {card.checkedOn}
            </p>
          )}
          <a href={card.url}>{c.open_}</a>
        </div>
      );
    case "checker":
      return (
        <a className="btn btn-primary a-btn" href={card.url}>
          {c.checker}
        </a>
      );
    case "demo":
      return (
        <a className="btn btn-secondary a-btn" href={card.url}>
          {c.demo}
        </a>
      );
    case "whatsapp":
      return (
        <a className="btn btn-secondary a-btn" href={card.href} rel="noopener noreferrer">
          {c.wa}
        </a>
      );
    case "callback":
      return (
        <a className="btn btn-secondary a-btn" href={card.url}>
          {c.callback}
        </a>
      );
    case "handover":
      return (
        <a className="btn btn-primary a-btn" href={card.href} rel="noopener noreferrer">
          {c.handover}
        </a>
      );
  }
}
