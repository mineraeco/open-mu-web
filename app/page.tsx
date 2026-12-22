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
import { Faq, FeatureGrid, NpcMap, StartSteps } from "./_components/homeSections";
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
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t("Season 6 · Episódio 3", "Season 6 · Episode 3", "Season 6 · Episodio 3")}</p>
          <h1>{t("Jogue MU Online agora mesmo direto no navegador", "Play MU Online right now in your browser", "Juega MU Online ahora mismo en tu navegador")}</h1>
          <p>{t("Sem download ou instalação. Crie sua conta e ganhe sete dias de VIP Bronze.", "No download or installation. Create an account and get seven days of Bronze VIP.", "Sin descargas ni instalación. Crea una cuenta y recibe siete días de VIP Bronce.")}</p>
          <div className="actions">
            <GameLink className="gold-button hero-play"><span className="hero-play-icon" aria-hidden="true">▶</span>{t("Jogar agora", "Play now", "Jugar ahora")}</GameLink>
            <Link href="/login">{t("Entrar", "Sign in", "Iniciar sesión")}</Link>
            <a className="whatsapp-button" href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">
              {t("Grupo do WhatsApp", "WhatsApp group", "Grupo de WhatsApp")}
            </a>
          </div>
        </div>
        <Image className="hero-brand" src="/img/mekka-mu-online-classica.png" alt="Mekka MU Online" width={1536} height={1024} priority />
      </div>
      <ul className="server-features" aria-label={t("Destaques do servidor", "Server highlights", "Información del servidor")}>
        <li className="browser-feature">
          <strong>{t("Direto no navegador", "Play in your browser", "Juega en tu navegador")}</strong>
          <p>{t("Sem download. Celular em breve.", "No download. Mobile coming soon.", "Sin descargas. Móvil próximamente.")}</p>
          <DesktopPlatforms />
        </li>
        <li>
          <strong>{t("Sem pay-to-win", "No pay-to-win", "Sin pay-to-win")}</strong>
          <p>{t("Você só ganha WCoin jogando.", "Earn WCoin only by playing.", "Gana WCoin solo jugando.")}</p>
        </li>
        <li>
          <strong><Link href={localizedPath("/vip", language)}>{t("7 dias de VIP grátis", "7 days of free VIP", "7 días de VIP gratis")}</Link></strong>
          <p>{t("VIP Bronze para novas contas.", "Bronze VIP for new accounts.", "VIP Bronce para cuentas nuevas.")}</p>
        </li>
      </ul>
      {/* MekkaMU, 22 December 2026: the launch site, after openmu.com.br (owner). */}
      <dl className="home-stats" aria-label={t("O servidor em números", "The server in numbers", "El servidor en números")}>
        <div><dt>{t("Versão", "Version", "Versión")}</dt><dd>Season 6</dd></div>
        {xp !== null && <div><dt>{t("Experiência", "Experience", "Experiencia")}</dt><dd>{number.format(xp)}×</dd></div>}
        <div><dt>{t("Nível máximo", "Max level", "Nivel máximo")}</dt><dd>400</dd></div>
        <div><dt>{t("Classes", "Classes", "Clases")}</dt><dd>7</dd></div>
        {numbers && <div><dt>{t("Contas", "Accounts", "Cuentas")}</dt><dd>{number.format(numbers.accounts)}</dd></div>}
        {numbers && <div><dt>{t("Personagens", "Characters", "Personajes")}</dt><dd>{number.format(numbers.characters)}</dd></div>}
      </dl>
      <FeatureGrid language={language} />
      <EventClock initialTime={Date.now()}>
        <section className="panel home-section" aria-labelledby="next-events-title">
          <p className="section-kicker">{t("Eventos o dia todo", "Events all day", "Eventos todo el día")}</p>
          <div className="section-head">
            <h2 id="next-events-title">{t("Próximos eventos", "Next events", "Próximos eventos")}</h2>
            <Link href={localizedPath("/events", language)}>{t("Agenda completa →", "Full schedule →", "Agenda completa →")}</Link>
          </div>
          {upcoming.length ? <ul className="event-cards">{upcoming.map(event => {
            const next = event.next!;
            const at = new Intl.DateTimeFormat(locale[language], { timeZone: event.zone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(next);
            return <li key={event.id}>
              <h3>{event.name}</h3>
              <p className="event-starts">{t("Começa em", "Starts in", "Empieza en")} <EventCountdown start={next.getTime()} updating={t("Começando…", "Starting…", "Empezando…")} /></p>
              <small>{at} ({t("Brasília", "Brasília", "Brasilia")})</small>
            </li>;
          })}</ul> : <p role="status">{t("Agenda temporariamente indisponível.", "Schedule temporarily unavailable.", "Agenda temporalmente no disponible.")}</p>}
          <p className="section-note">{t("Também: Jogo do Bicho às 4h, 10h, 16h e 22h, guerra de Gens semanal, Medusa a cada 8 horas e Kalima, Kundun e Selupan no mapa.", "Also: Jogo do Bicho at 4h, 10h, 16h and 22h, the weekly Gens war, Medusa every 8 hours and Kalima, Kundun and Selupan on the map.", "También: Jogo do Bicho a las 4h, 10h, 16h y 22h, la guerra de Gens semanal, Medusa cada 8 horas y Kalima, Kundun y Selupan en el mapa.")}</p>
        </section>
      </EventClock>
      <NpcMap language={language} />
      <section className="panel home-section" aria-labelledby="top-title">
        <p className="section-kicker">{t("Os mais fortes", "The strongest", "Los más fuertes")}</p>
        <div className="section-head">
          <h2 id="top-title">{t("Ranking", "Ranking", "Ranking")}</h2>
          <Link href={localizedPath("/ranking", language)}>{t("Ranking completo →", "Full ranking →", "Ranking completo →")}</Link>
        </div>
        <div className="top-grid">
          <div><h3>{t("Jogadores", "Players", "Jugadores")}</h3>
            {players.length ? <ol className="top-list">{players.map(player => <li key={player.name}>
              <span>{player.name}<small>{player.className ?? ""}</small></span><b>{player.resets} {t("resets", "resets", "resets")}</b></li>)}</ol>
              : <p className="section-note">{t("Seja o primeiro do ranking.", "Be the first on the ranking.", "Sé el primero del ranking.")}</p>}
          </div>
          <div><h3>{t("Guilds", "Guilds", "Guilds")}</h3>
            {guilds.length ? <ol className="top-list">{guilds.map(guild => <li key={guild.name}>
              <span>{guild.name}<small>{guild.members} {t("membros", "members", "miembros")}</small></span><b>{number.format(guild.cp)} CP</b></li>)}</ol>
              : <p className="section-note">{t("Nenhuma guild ainda.", "No guilds yet.", "Aún no hay guilds.")}</p>}
          </div>
          <div><h3>{t("Coliseu da semana", "Coliseum this week", "Coliseo de la semana")}</h3>
            {fighters.length ? <ol className="top-list">{fighters.map(fighter => <li key={fighter.name}>
              <span>{fighter.name}<small>{fighter.fights} {t("lutas", "fights", "peleas")}</small></span><b>{fighter.score} {t("vitórias", "wins", "victorias")}</b></li>)}</ol>
              : <p className="section-note">{t("Ninguém lutou esta semana. Seja o primeiro.", "Nobody fought this week. Be the first.", "Nadie peleó esta semana. Sé el primero.")}</p>}
          </div>
        </div>
      </section>
      <StartSteps language={language} />
      <section className="panel home-section vip-cta">
        <div>
          <p className="section-kicker">{t("Apoie o servidor", "Support the server", "Apoya el servidor")}</p>
          <h2>{t("Seja VIP", "Go VIP", "Hazte VIP")}</h2>
          <p className="section-lead">{t("Mais experiência, reset mais cedo, recompensas multiplicadas e upar offline. Você ainda ajuda a manter o Mekka MU no ar.", "More experience, earlier resets, multiplied rewards and offline leveling. You also help keep Mekka MU online.", "Más experiencia, reset antes, recompensas multiplicadas y subir offline. Además ayudas a mantener Mekka MU en línea.")}</p>
        </div>
        <Link className="gold-button" href={localizedPath("/vip", language)}>{t("Conhecer os planos", "See the plans", "Ver los planes")}</Link>
      </section>
      <Faq language={language} xp={xp} />
    </>
  );
}
