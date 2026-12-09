import { copy, locale, type Language } from "@/lib/language";

const openBeta = "2026-12-12T12:00:00-03:00";
const launch = "2027-01-01T12:00:00-03:00";
const openBetaDate = new Date(openBeta);
const launchDate = new Date(launch);

function format(language: Language, date: Date) {
  return new Intl.DateTimeFormat(locale[language], {
    timeZone: "America/Sao_Paulo", day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).format(date);
}

export function AlphaNotice({ language }: { language: Language }) {
  const now = Date.now();
  if (now >= launchDate.getTime()) return null;
  const beta = now >= openBetaDate.getTime();
  return <aside className="alpha-notice">
    <div className="site-width">
      <strong>{beta
        ? copy(language, "Beta aberto", "Open beta", "Beta abierta")
        : copy(language, "Teste alpha aberto", "Open alpha test", "Prueba alfa abierta")}</strong>
      {!beta && <span>{copy(language, "Beta aberto", "Open beta", "Beta abierta")} · <time dateTime={openBeta}>{format(language, openBetaDate)} (GMT−3)</time></span>}
      <span>{copy(language, "Lançamento oficial", "Official launch", "Lanzamiento oficial")} · <time dateTime={launch}>{format(language, launchDate)} (GMT−3)</time></span>
    </div>
  </aside>;
}
