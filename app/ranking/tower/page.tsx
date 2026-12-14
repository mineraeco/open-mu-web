import Link from "next/link";
import { publicPageMetadata } from "@/lib/seo";
import { characterFamilies, towerRanking } from "@/lib/ranking";
import { copy, localizedPath } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { RankingNav } from "../rankingNav";

export function generateMetadata() {
  return publicPageMetadata("/ranking/tower");
}

export default async function TowerRanking({ searchParams }: { searchParams: Promise<{ tower?: string }> }) {
  const [query, language] = await Promise.all([searchParams, getLanguage()]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const party = query.tower === "party";
  const result = await towerRanking(party).catch(() => null);
  const towerUrl = (group: boolean) => `/ranking/tower?lang=${language}${group ? "&tower=party" : ""}`;
  const number = (value: number) => value.toLocaleString(language === "pt" ? "pt-BR" : language);

  return (
    <section className="panel">
      <h1>{t("Ranking da Torre Infinita", "Infinite Tower rankings", "Ranking de la Torre Infinita")}</h1>
      <RankingNav language={language} current="/ranking/tower" />
      <p>{t("O andar mais alto vencido por cada personagem; no mesmo andar, fica na frente quem chegou primeiro. É o mesmo ranking do jogo. Até 25 resultados.",
        "The highest floor each character has cleared; on the same floor, whoever got there first comes first. It is the same board as in the game. Up to 25 results.",
        "El piso más alto superado por cada personaje; en el mismo piso, va primero quien llegó antes. Es el mismo ranking del juego. Hasta 25 resultados.")}{" "}
        <Link href={localizedPath("/guides/torre-infinita", language)}>{t("Como jogar a Torre Infinita", "How to play the Infinite Tower", "Cómo jugar la Torre Infinita")}</Link></p>
      <nav className="class-filters" aria-label={t("Torre", "Tower", "Torre")}>
        <Link href={towerUrl(false)} aria-current={!party ? "true" : undefined}>{t("Torre solo", "Solo tower", "Torre solo")}</Link>
        <Link href={towerUrl(true)} aria-current={party ? "true" : undefined}>{t("Torre party", "Party tower", "Torre en grupo")}</Link>
      </nav>
      {result === null ? <p role="status">{t("Ranking temporariamente indisponível.", "Ranking temporarily unavailable.", "Clasificación temporalmente no disponible.")}</p>
        : result.length === 0 ? <p role="status">{t("Ninguém venceu um andar ainda.", "Nobody has cleared a floor yet.", "Nadie ha superado un piso todavía.")}</p> :
        <div className="table-scroll">
          <table className="ranking-table">
            <thead><tr><th>#</th><th>{t("Personagem", "Character", "Personaje")}</th><th>{t("Classe", "Class", "Clase")}</th><th>{t("Andar", "Floor", "Piso")}</th></tr></thead>
            <tbody>{result.map(row => (
              <tr key={row.name}><td>#{row.position}</td><th scope="row">{row.name}</th><td>{characterFamilies[Math.floor(row.classNumber / 4)] ?? "—"}</td><td>{number(row.score)}</td></tr>
            ))}</tbody>
          </table>
        </div>}
    </section>
  );
}
