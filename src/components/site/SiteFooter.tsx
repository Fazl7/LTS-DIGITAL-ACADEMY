import { siteCopy } from "@/content/copy/site";
import { PROGRAMME_SLUGS } from "@/content/programmes";
import { WHATSAPP_DISPLAY } from "@/content/contact";
import { localePath, type Lang } from "@/i18n/config";
import { getHours } from "@/lib/trust";
import { HoursBadge } from "./HoursBadge";
import { LiteToggle } from "./LiteToggle";
import { whatsappHref } from "./ui";

const DAYS = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  ml: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"],
};

/** Footer (spec v2 §8): Our Team, Virtual Campus and Partners live here. */
export function SiteFooter({ lang }: { lang: Lang }) {
  const c = siteCopy[lang];
  const f = c.footer;
  const L = (p: string) => localePath(lang, p);
  const hours = getHours();
  const col = (title: string, links: [string, string][]) => (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {links.map(([href, label]) => (
          <li key={href}>
            <a href={L(href)}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <p className="footer-name">
          {c.brand.name} {c.brand.sub}
        </p>
        <p>{f.tagline}</p>
        <p>
          {c.brand.place} · {f.since}
        </p>
        <p>
          <a href={whatsappHref(c.whatsappText)} rel="noopener noreferrer">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </p>
        <HoursBadge rows={hours} copy={c.hours} days={DAYS[lang]} />
      </div>
      {col(f.academy, [
        ["/about", f.about],
        ["/our-team", f.team],
        ["/virtual-campus", f.campus],
        ["/results-reviews", f.results],
        ["/partners", f.partners],
        ["/kerala-centers", f.kerala],
      ])}
      {col(f.learn, [
        ...PROGRAMME_SLUGS.map((s): [string, string] => [`/courses/${s}`, c.programmes[s]]),
        ["/blog", f.blog],
        ["/resources", c.nav.resources],
        ["/notifications", f.notifications],
        ["/student-portal", f.portal],
      ])}
      {col(f.help, [
        ["/eligibility-checker", f.checker],
        ["/free-demo-class", f.demo],
        ["/fees", c.nav.fees],
        ["/gulf-nri-admissions", c.nav.gulf],
        ["/contact", f.contact],
        ["/approvals-validity", f.approvals],
        ["/privacy-policy", f.privacy],
        ["/terms", f.terms],
        ["/refund-policy", f.refund],
      ])}
      <div className="footer-tools">
        <LiteToggle on={c.lite.on} off={c.lite.off} hint={c.lite.hint} />
      </div>
    </footer>
  );
}
