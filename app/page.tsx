import { publicPageMetadata, siteUrl } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { GameLink } from "@/app/_components/gameLink";
import { copy, localizedPath, locale } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { experienceRate, worldEvents } from "@/lib/serverFacts";
import { communityNumbers, topPlayers } from "@/lib/homeStats";
import { coliseumRanking, guildRanking } from "@/lib/ranking";
import { EventClock, EventCountdown } from "./events/eventCountdown";
import { Faq, MoreFeatures, NpcMap, Showcase, StartSteps } from "./_components/homeSections";
import { DesktopPlatforms } from "./_components/desktopPlatforms";
import { RefreshServerData } from "./_components/refreshServerData";
import { WHATSAPP_GROUP_URL } from "./_components/releaseNotes";

export function generateMetadata() {
  return publicPageMetadata("/");
}

export default async function Home() {
  const [language, xp, numbers, events, players, guilds, fighters] = await Promise.all([
    getLanguage(), experienceRate().catch(() => null), communityNumbers().catch(() => null), worldEvents().catch(() => null),
    topPlayers().catch(() => []), guildRanking().then(board => board.ranking.slice(0, 5)).catch(() => []),
    coliseumRanking(true).then(board => board.slice(0, 3)).catch(() => []),
  ]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const number = new Intl.NumberFormat(locale[language]);
  const upcoming = (events ?? []).filter(event => event.next).slice(0, 6);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Mekka MU Online",
          url: siteUrl,
        }).replace(/</g, "\\u003c"),
      }} />
      <RefreshServerData />
      {/* MekkaMU, 22 December 2026: the launch site (owner), a real screenshot as the hero. */}
      <section className="home-hero" aria-labelledby="home-title">
        <Image className="home-hero-art" src="/img/game/heroes.jpg" alt={t("Os personagens do Mekka MU na tela de seleção, em Lorencia", "Mekka MU characters on the selection screen, in Lorencia", "Los personajes de Mekka MU en la pantalla de selección, en Lorencia")} fill priority sizes="100vw" />
        <div className="home-hero-copy site-width">
          <p className="home-hero-tag">{t("Season 6 · Episódio 3 · beta aberto", "Season 6 · Episode 3 · open beta", "Season 6 · Episodio 3 · beta abierta")}</p>
          <h1 id="home-title">{t("MU Online direto no navegador", "MU Online right in your browser", "MU Online directo en el navegador")}</h1>
          <p>{t("Sem download e sem instalar nada. Crie sua conta, ganhe 7 dias de VIP Bronze e entre em Lorencia em menos de um minuto.", "No download and nothing to install. Create your account, get 7 days of Bronze VIP and walk into Lorencia in under a minute.", "Sin descargas ni instalación. Crea tu cuenta, recibe 7 días de VIP Bronce y entra en Lorencia en menos de un minuto.")}</p>
          <div className="actions">
            <GameLink className="gold-button hero-play"><span className="hero-play-icon" aria-hidden="true">▶</span>{t("Jogar agora", "Play now", "Jugar ahora")}</GameLink>
            <Link className="outline-button" href={localizedPath("/register", language)}>{t("Criar conta + 7 dias de VIP", "Create account + 7 days of VIP", "Crear cuenta + 7 días de VIP")}</Link>
            <a className="whatsapp-button" href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">{t("Grupo do WhatsApp", "WhatsApp group", "Grupo de WhatsApp")}</a>
          </div>
          <DesktopPlatforms />
        </div>
      </section>
      <p className="home-facts">
        <span><b>Season 6</b> {t("Episódio 3", "Episode 3", "Episodio 3")}</span>
        {xp !== null && <span><b>{number.format(xp)}×</b> {t("de experiência", "experience", "de experiencia")}</span>}
        <span><b>400</b> {t("de nível máximo, com resets", "max level, with resets", "de nivel máximo, con resets")}</span>
        <span><b>7</b> {t("classes", "classes", "clases")}</span>
        {numbers && <span><b>{number.format(numbers.accounts)}</b> {t("contas", "accounts", "cuentas")} · <b>{number.format(numbers.characters)}</b> {t("personagens", "characters", "personajes")}</span>}
      </p>
      <Showcase language={language} />
      <MoreFeatures language={language} />
      <EventClock initialTime={Date.now()}>
        <section className="home-block" aria-labelledby="next-events-title">
          <div className="section-head">
            <h2 id="next-events-title" className="home-heading">{t("Próximos eventos", "Next events", "Próximos eventos")}</h2>
            <Link className="text-link" href={localizedPath("/events", language)}>{t("Agenda completa", "Full schedule", "Agenda completa")}</Link>
          </div>
          {upcoming.length ? <ol className="event-strip">{upcoming.map(event => {
            const next = event.next!;
            const at = new Intl.DateTimeFormat(locale[language], { timeZone: event.zone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(next);
            return <li key={event.id}>
              <span className="event-name">{event.name}</span>
              <time dateTime={next.toISOString()}>{at}</time>
              <EventCountdown start={next.getTime()} updating={t("Começando", "Starting", "Empezando")} />
            </li>;
          })}</ol> : <p role="status">{t("Agenda temporariamente indisponível.", "Schedule temporarily unavailable.", "Agenda temporalmente no disponible.")}</p>}
          <p className="home-note">{t("Horários de Brasília. Também: Jogo do Bicho às 4h, 10h, 16h e 22h, guerra de Gens toda semana, Medusa a cada 8 horas e Kalima, Kundun e Selupan no mapa.", "Brasília time. Also: Jogo do Bicho at 4h, 10h, 16h and 22h, the Gens war every week, Medusa every 8 hours and Kalima, Kundun and Selupan on the map.", "Hora de Brasilia. También: Jogo do Bicho a las 4h, 10h, 16h y 22h, la guerra de Gens cada semana, Medusa cada 8 horas y Kalima, Kundun y Selupan en el mapa.")}</p>
        </section>
      </EventClock>
      <NpcMap language={language} />
      <section className="home-block" aria-labelledby="top-title">
        <div className="section-head">
          <h2 id="top-title" className="home-heading">{t("Quem está na frente", "Who is ahead", "Quién va adelante")}</h2>
          <Link className="text-link" href={localizedPath("/ranking", language)}>{t("Ranking completo", "Full ranking", "Ranking completo")}</Link>
        </div>
        <div className="top-grid">
          <div><h3>{t("Jogadores", "Players", "Jugadores")}</h3>
            {players.length ? <ol className="top-list">{players.map(player => <li key={player.name}>
              <span>{player.name}<small>{player.className ?? ""}</small></span><b>{player.resets} resets</b></li>)}</ol>
              : <p className="home-note">{t("Seja o primeiro do ranking.", "Be the first on the ranking.", "Sé el primero del ranking.")}</p>}
          </div>
          <div><h3>Guilds</h3>
            {guilds.length ? <ol className="top-list">{guilds.map(guild => <li key={guild.name}>
              <span>{guild.name}<small>{guild.members} {t("membros", "members", "miembros")}</small></span><b>{number.format(guild.cp)} CP</b></li>)}</ol>
              : <p className="home-note">{t("Nenhuma guild ainda.", "No guilds yet.", "Aún no hay guilds.")}</p>}
          </div>
          <div><h3>{t("Coliseu da semana", "Coliseum this week", "Coliseo de la semana")}</h3>
            {fighters.length ? <ol className="top-list">{fighters.map(fighter => <li key={fighter.name}>
              <span>{fighter.name}<small>{fighter.fights} {t("lutas", "fights", "peleas")}</small></span><b>{fighter.score} {t("vitórias", "wins", "victorias")}</b></li>)}</ol>
              : <p className="home-note">{t("Ninguém lutou esta semana. A arena está esperando.", "Nobody fought this week. The arena is waiting.", "Nadie peleó esta semana. La arena está esperando.")}</p>}
          </div>
        </div>
      </section>
      <StartSteps language={language} />
      <section className="vip-cta" aria-labelledby="vip-cta-title">
        <div>
          <h2 id="vip-cta-title" className="home-heading">{t("Seja VIP", "Go VIP", "Hazte VIP")}</h2>
          <p>{t("Mais experiência, reset mais cedo, recompensas multiplicadas e upar offline. E você ainda ajuda a manter o Mekka MU no ar.", "More experience, earlier resets, multiplied rewards and offline leveling. And you help keep Mekka MU online.", "Más experiencia, reset antes, recompensas multiplicadas y subir offline. Y además ayudas a mantener Mekka MU en línea.")}</p>
        </div>
        <Link className="gold-button" href={localizedPath("/vip", language)}>{t("Ver os planos VIP", "See the VIP plans", "Ver los planes VIP")}</Link>
      </section>
      <Faq language={language} xp={xp} />
    </>
  );
}
