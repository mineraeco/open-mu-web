import { copy, locale, type Language } from "@/lib/language";

const launch = "2026-12-12T12:00:00-03:00";
const launchDate = new Date(launch);

export function AlphaNotice({ language }: { language: Language }) {
  if (Date.now() >= launchDate.getTime()) return null;
  const date = new Intl.DateTimeFormat(locale[language], {
    timeZone: "America/Sao_Paulo", day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).format(launchDate);
  return <aside className="alpha-notice">
    <div className="site-width">
      <strong>{copy(language, "Teste alpha aberto", "Open alpha test", "Prueba alfa abierta")}</strong>
      <span>{copy(language, "Lançamento oficial", "Official launch", "Lanzamiento oficial")} · <time dateTime={launch}>{date} (GMT−3)</time></span>
    </div>
  </aside>;
}
