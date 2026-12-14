import Link from "next/link";
import { publicPageMetadata } from "@/lib/seo";
import { characterFamilies, coliseumRanking } from "@/lib/ranking";
import { copy, localizedPath } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { RankingNav } from "../rankingNav";

export function generateMetadata() {
  return publicPageMetadata("/ranking/coliseum");
}

export default async function ColiseumRanking({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  const [query, language] = await Promise.all([searchParams, getLanguage()]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const weekly = query.period === "week";
  const result = await coliseumRanking(weekly).catch(() => null);
  const number = (value: number) => value.toLocaleString(language === "pt" ? "pt-BR" : language);
  const periodUrl = (week: boolean) => `/ranking/coliseum?lang=${language}${week ? "&period=week" : ""}`;

  return (
    <section className="panel">
      <h1>{t("Ranking do Coliseu", "Coliseum rankings", "Ranking del Coliseo")}</h1>
      <RankingNav language={language} current="/ranking/coliseum" />
      <p>{t("Lutas PvP do Coliseu, melhor de 3. Ordem: mais vitórias, depois menos derrotas, depois mais empates. É o mesmo ranking do jogo. Até 25 resultados.",
        "Coliseum PvP fights, best of 3. Order: most wins, then fewer losses, then more draws. It is the same board as in the game. Up to 25 results.",
        "Peleas PvP del Coliseo, al mejor de 3. Orden: más victorias, luego menos derrotas, luego más empates. Es el mismo ranking del juego. Hasta 25 resultados.")}{" "}
        <Link href={localizedPath("/guides/coliseu", language)}>{t("Como jogar o Coliseu", "How to play the Coliseum", "Cómo jugar el Coliseo")}</Link></p>
      <p>{t("O ranking semanal recomeça toda segunda-feira à 00h (horário de Brasília).", "The weekly board restarts every Monday at 00:00 (Brasília time).", "El ranking semanal se reinicia cada lunes a las 00:00 (hora de Brasilia).")}</p>
      <nav className="class-filters" aria-label={t("Período", "Period", "Período")}>
        <Link href={periodUrl(false)} aria-current={!weekly ? "true" : undefined}>{t("Geral", "All time", "Histórico")}</Link>
        <Link href={periodUrl(true)} aria-current={weekly ? "true" : undefined}>{t("Esta semana", "This week", "Esta semana")}</Link>
      </nav>
      {result === null ? <p role="status">{t("Ranking temporariamente indisponível.", "Ranking temporarily unavailable.", "Clasificación temporalmente no disponible.")}</p>
        : result.length === 0 ? <p role="status">{t("Ninguém lutou ainda.", "Nobody has fought yet.", "Nadie ha peleado todavía.")}</p> :
        <div className="table-scroll">
          <table className="ranking-table">
            <thead><tr><th>#</th><th>{t("Personagem", "Character", "Personaje")}</th><th>{t("Classe", "Class", "Clase")}</th>
              <th>{t("Vitórias", "Wins", "Victorias")}</th><th>{t("Derrotas", "Losses", "Derrotas")}</th><th>{t("Empates", "Draws", "Empates")}</th><th>{t("Lutas", "Fights", "Peleas")}</th></tr></thead>
            <tbody>{result.map(row => (
              <tr key={row.name}><td>#{row.position}</td><th scope="row">{row.name}</th><td>{characterFamilies[Math.floor(row.classNumber / 4)] ?? "—"}</td>
                <td>{number(row.score)}</td><td>{number(row.losses)}</td><td>{number(row.draws)}</td><td>{number(row.fights)}</td></tr>
            ))}</tbody>
          </table>
        </div>}
    </section>
  );
}
