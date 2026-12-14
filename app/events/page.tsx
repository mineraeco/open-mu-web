import { publicPageMetadata } from "@/lib/seo";
import { copy, locale } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { liveWorldActivities, worldEvents } from "@/lib/serverFacts";
import { EventClock, EventCountdown } from "./eventCountdown";
import { RefreshServerData } from "../_components/refreshServerData";
import { NewEvents } from "../_components/newEvents";

export function generateMetadata() {
  return publicPageMetadata("/events");
}

export default async function EventsPage() {
  const [language, events, live] = await Promise.all([
    getLanguage(), worldEvents().catch(() => null), liveWorldActivities().catch(() => null),
  ]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const weekday = new Intl.DateTimeFormat(locale[language], { timeZone: "UTC", weekday: "short" });
  const phases: Record<string, string> = {
    Active: t("Em andamento", "In progress", "En curso"),
    Open: t("Entrada aberta", "Entry open", "Entrada abierta"),
    Ticket: t("Entrada por ingresso", "Ticket entry", "Entrada con boleto"),
    Available: t("Disponível", "Available", "Disponible"),
    Registration: t("Registro aberto", "Registration open", "Registro abierto"),
  };
  const extraActivities = [
    { key: "LuckyCoins", label: t("Moedas da sorte", "Lucky Coins", "Monedas de la suerte") },
    { key: "GoldenArcher", label: "Golden Archer" },
  ].flatMap(activity => {
    const phase = live?.events.find(entry => entry.key === activity.key)?.phase;
    return phase && phases[phase] ? [{ ...activity, status: phases[phase] }] : [];
  });
  const kalima = Array.from({length: 7}, (_, index) => ({
    level: index + 1,
    alive: live?.kalima?.[index],
  }));
  const phase = live?.raklionState;
  const reopening = phase === "Notify4";
  const preparing = phase === "Standby";
  const eggs = live?.raklionEggs;
  const eggsReady = (phase === "Idle" || phase === "Notify1") && typeof eggs === "number" && eggs > 0;
  const raklionLabel = reopening ? t("Covil fechado após a batalha", "Hatchery closed after battle", "Guarida cerrada tras la batalla")
    : preparing ? t("Selupan prestes a aparecer", "Selupan about to spawn", "Selupan está por aparecer")
    : live?.selupan === true ? t("Vivo", "Alive", "Vivo")
    : eggsReady ? t(`Covil aberto · Ovos disponíveis: ${eggs}. Entre e destrua os ovos para invocar Selupan.`,
      `Hatchery open · Eggs available: ${eggs}. Enter and destroy the eggs to summon Selupan.`,
      `Guarida abierta · Huevos disponibles: ${eggs}. Entra y destruye los huevos para invocar a Selupan.`)
    : phase === "Idle" || phase === "Notify1" ? t("Fase dos ovos", "Egg phase", "Fase de los huevos")
    : live?.selupan === false ? t("Ainda não apareceu", "Not spawned", "Aún no apareció")
    : t("Sem leitura ao vivo", "Live status unavailable", "Sin estado en vivo");
  const raklionNext = live?.raklionNextUtc ? Date.parse(live.raklionNextUtc) : null;
  const updating = t("Atualizando…", "Updating…", "Actualizando…");
  return (
    <EventClock initialTime={Date.now()}>
    <div className="portal-stack">
      <RefreshServerData interval={15_000} />
      <section className="panel">
        <h1>{t("Eventos e horários", "Event schedule", "Eventos y horarios")}</h1>
        <p>{t("Agenda do canal principal. Use o relógio no cabeçalho como referência para os horários.", "Main channel schedule. Use the clock in the header as a reference for event times.", "Agenda del canal principal. Usa el reloj del encabezado como referencia.")}</p>
      </section>
      <NewEvents language={language} />
      <section className="panel" aria-labelledby="bosses-title">
        <h2 id="bosses-title">{t("Chefes no mapa", "World bosses", "Jefes del mapa")}</h2>
        <ul className="boss-list">
          {kalima.map(boss => <li key={boss.level}>
            <h3>{boss.level === 7 ? "Kundun" : t("Ilusão de Kundun", "Illusion of Kundun", "Ilusión de Kundun")} <span>· Kalima {boss.level}</span></h3>
            <span className={boss.alive === true ? "boss-status boss-alive" : "boss-status"}>
              {boss.alive === true ? t("Vivo", "Alive", "Vivo") : boss.alive === false
                ? t("Fora do mapa", "Not present", "Fuera del mapa")
                : live ? t("Mapa ainda não carregado", "Map not loaded yet", "Mapa aún sin cargar")
                : t("Sem leitura ao vivo", "Live status unavailable", "Sin estado en vivo")}
            </span>
          </li>)}
          <li>
            <h3>Selupan <span>· Raklion</span></h3>
            <span className={live?.selupan || eggsReady ? "boss-status boss-alive" : "boss-status"}>{raklionLabel}</span>
            {(reopening || preparing) && raklionNext !== null && <div>
              {reopening ? t("Reabre em", "Reopens in", "Reabre en") : t("Aparece em", "Spawns in", "Aparece en")}{" "}
              <EventCountdown start={raklionNext} updating={updating} /> · {new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo", timeZoneName: "short" }).format(raklionNext)}
            </div>}
          </li>
        </ul>
      </section>
      {extraActivities.length > 0 && <section className="panel" aria-labelledby="other-activities-title">
        <h2 id="other-activities-title">{t("Outras atividades", "Other activities", "Otras actividades")}</h2>
        <ul className="boss-list">{extraActivities.map(activity => <li key={activity.key}><h3>{activity.label}</h3><span className="boss-status">{activity.status}</span></li>)}</ul>
      </section>}
      <section className="panel" aria-labelledby="schedule-title">
        <h2 id="schedule-title">{t("Agenda do servidor", "Server schedule", "Agenda del servidor")}</h2>
        {events?.length ? <div className="table-scroll">
          <table className="ranking-table">
            <thead><tr><th>{t("Evento", "Event", "Evento")}</th><th>{t("Horários", "Times", "Horarios")}</th><th>{t("Próximo início", "Next start", "Próximo inicio")}</th><th>{t("Falta", "Starts in", "Falta")}</th></tr></thead>
            <tbody>{events.map(event => {
              const current = live?.events.find(activity => activity.key === event.liveKey);
              const phase = current && phases[current.phase];
              const next = current?.nextStartUtc ? new Date(current.nextStartUtc) : event.next;
              const local = new Intl.DateTimeFormat(locale[language], {
                timeZone: event.zone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
              });
              return <tr key={event.id}>
                <th scope="row">{event.name}{phase && <div><span className="event-time">{phase}</span></div>}</th>
                <td>{event.times.length ? <>
                  {event.times.map(time => <span className="event-time" key={time}>{time}</span>)}
                  {event.days.length < 7 && <div><small>{event.days.map(day => weekday.format(Date.UTC(2024, 0, 7 + day))).join(" · ")}</small></div>}
                </> : t("Sem horário fixo", "No fixed time", "Sin horario fijo")}</td>
                <td>{next ? <time dateTime={next.toISOString()}>{local.format(next)}</time> : "—"}</td>
                <td>{next ? <EventCountdown start={next.getTime()} updating={updating} /> : "—"}</td>
              </tr>;
            })}</tbody>
          </table>
        </div> : <p role="status">{events ? t("Nenhum horário programado.", "No events scheduled.", "No hay eventos programados.") : t("Agenda temporariamente indisponível.", "Schedule temporarily unavailable.", "Agenda temporalmente no disponible.")}</p>}
      </section>
    </div>
    </EventClock>
  );
}
