import Link from "next/link";
import { killRanking, type KillBoard } from "@/lib/ranking";
import { copy, type Language } from "@/lib/language";
import { RankingNav } from "./rankingNav";

// The PK and boss pages share this board. The game server's SQL functions keep the site and the game in agreement.
export async function KillBoardPage({ board, language, weekly }: { board: KillBoard; language: Language; weekly: boolean }) {
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const path = board === "pk" ? "/ranking/pk" : "/ranking/bosses";
  const result = await killRanking(board, weekly).catch(() => null);
  const score = board === "pk" ? t("Abates", "Kills", "Bajas") : t("Pontos", "Points", "Puntos");
  const number = (value: number) => value.toLocaleString(language === "pt" ? "pt-BR" : language);
  const periodUrl = (week: boolean) => `${path}?lang=${language}${week ? "&period=week" : ""}`;

  return (
    <section className="panel">
      <h1>{board === "pk" ? t("Ranking de PK", "PK rankings", "Ranking de PK") : t("Ranking de bosses", "Boss rankings", "Ranking de jefes")}</h1>
      <RankingNav language={language} current={path} />
      <p>{board === "pk"
        ? t("Conta os abates de jogadores que aumentam o nível de PK. Duelos, eventos, guerras de guild e legítima defesa ficam de fora. Até 25 resultados.",
            "Counts player kills which raise the PK level. Duels, events, guild wars and self-defense don't count. Up to 25 results.",
            "Cuenta las bajas de jugadores que aumentan el nivel de PK. Duelos, eventos, guerras de guild y defensa propia no cuentan. Hasta 25 resultados.")
        : t("Cada boss vale uma pontuação. Os pontos vão para quem causou mais dano, sem dividir com a party. Até 25 resultados.",
            "Each boss is worth points. The points go to the character that dealt the most damage, not shared with the party. Up to 25 results.",
            "Cada jefe vale puntos. Los puntos son para quien causó más daño, sin repartirlos con la party. Hasta 25 resultados.")}</p>
      <p>{t("O ranking semanal recomeça toda segunda-feira à 00h (horário de Brasília).", "The weekly board restarts every Monday at 00:00 (Brasília time).", "El ranking semanal se reinicia cada lunes a las 00:00 (hora de Brasilia).")}</p>
      <nav className="class-filters" aria-label={t("Período", "Period", "Período")}>
        <Link href={periodUrl(false)} aria-current={!weekly ? "true" : undefined}>{t("Geral", "All time", "Histórico")}</Link>
        <Link href={periodUrl(true)} aria-current={weekly ? "true" : undefined}>{t("Esta semana", "This week", "Esta semana")}</Link>
      </nav>
      {result === null ? <p role="status">{t("Ranking temporariamente indisponível.", "Ranking temporarily unavailable.", "Clasificación temporalmente no disponible.")}</p>
        : result.length === 0 ? <p role="status">{t("Ninguém pontuou ainda.", "Nobody has scored yet.", "Nadie ha puntuado todavía.")}</p> :
        <div className="table-scroll">
          <table className="ranking-table">
            <thead><tr><th>#</th><th>{t("Personagem", "Character", "Personaje")}</th><th>{t("Classe", "Class", "Clase")}</th><th>{score}</th>
              {board === "boss" && <th>{t("Abates", "Kills", "Bajas")}</th>}</tr></thead>
            <tbody>{result.map(row => (
              <tr key={row.name}><td>#{row.position}</td><th scope="row">{row.name}</th><td>{row.className ?? "—"}</td><td>{number(row.score)}</td>
                {board === "boss" && <td>{number(row.kills)}</td>}</tr>
            ))}</tbody>
          </table>
        </div>}
    </section>
  );
}
