import Link from "next/link";
import { copy, localizedPath, type Language } from "@/lib/language";

// The new events, with their guide and ranking: shown on the home page and on the events page.
export function NewEvents({ language, heading = "h2" }: { language: Language; heading?: "h2" | "h3" }) {
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const Heading = heading;
  const events = [
    { guide: "coliseu", ranking: "/ranking/coliseum", name: t("Coliseu", "Coliseum", "Coliseo"),
      text: t("Desafie outro jogador para uma luta PvP melhor de 3, com aposta de WCoin opcional. O público assiste e aposta.", "Challenge another player to a best-of-3 PvP fight, with an optional WCoin stake. Spectators watch and bet.", "Desafía a otro jugador a una pelea PvP al mejor de 3, con apuesta de WCoin opcional. El público mira y apuesta.") },
    { guide: "torre-infinita", ranking: "/ranking/tower", name: t("Torre Infinita", "Infinite Tower", "Torre Infinita"),
      text: t("Suba sozinho ou em party, andar por andar, em salas sorteadas, com boss a cada 10 andares e prêmios na primeira vitória.", "Climb alone or with your party, floor by floor, in rooms picked at random, with a boss every 10 floors and prizes on the first clear.", "Sube solo o en grupo, piso a piso, en salas al azar, con un jefe cada 10 pisos y premios en la primera victoria.") },
    { guide: "santa-village", ranking: null, name: "Santa Village",
      text: t("30 WCoin por dia com o Papai Noel e buffs de 30 minutos dos Little Santas.", "30 WCoin a day from Santa Claus and 30-minute buffs from the Little Santas.", "30 WCoin al día con Papá Noel y buffs de 30 minutos de los Little Santas.") },
  ];
  return (
    <section className="panel new-events" aria-labelledby="new-events-title">
      <Heading id="new-events-title">{t("Novos eventos", "New events", "Nuevos eventos")}</Heading>
      <ul className="boss-list">
        {events.map(event => <li key={event.guide}>
          <h3>{event.name}</h3>
          <p>{event.text}</p>
          <p><Link href={localizedPath(`/guides/${event.guide}`, language)}>{t("Como jogar", "How to play", "Cómo jugar")}</Link>
            {event.ranking && <>{" · "}<Link href={localizedPath(event.ranking, language)}>{t("Ranking", "Ranking", "Ranking")}</Link></>}</p>
        </li>)}
      </ul>
    </section>
  );
}
