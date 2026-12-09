import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { characterFamilies, combatRanking } from "@/lib/ranking";
import { getLanguage } from "@/lib/serverLanguage";
import { RankingNav } from "../rankingNav";
import { copy } from "@/lib/language";

export function generateMetadata() {
  return publicPageMetadata("/ranking/cp");
}

export default async function CombatRanking({ searchParams }: { searchParams: Promise<{ class?: string | string[] }> }) {
  const [query, language] = await Promise.all([searchParams, getLanguage()]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const selected = Array.from(new Set([query.class].flat().filter(value => typeof value === "string" && /^[0-6]$/.test(value)).map(Number)));
  const families = selected.length === characterFamilies.length ? [] : selected;
  const players = await combatRanking(families).catch(() => null);
  const cp = (value: number) => Math.trunc(value).toLocaleString(language === "pt" ? "pt-BR" : language);
  function filterUrl(classes: number[]) {
    const params = new URLSearchParams({ lang: language });
    classes.sort((a, b) => a - b).forEach(index => params.append("class", String(index)));
    return `/ranking/cp?${params}`;
  }

  return (
    <section className="panel">
      <h1>{t("Ranking de CP", "CP rankings", "Ranking de CP")}</h1>
      <RankingNav language={language} current="/ranking/cp" />
      <p>{t("O CP (poder de combate) compara dano e sobrevivência contra adversários fixos de cada classe e contra monstros. É o mesmo ranking do jogo. Até 25 resultados.",
        "CP (combat power) compares damage and survival against fixed opponents of every class and against monsters. It is the same board as in the game. Up to 25 results.",
        "El CP (poder de combate) compara daño y supervivencia contra rivales fijos de cada clase y contra monstruos. Es el mismo ranking del juego. Hasta 25 resultados.")}</p>
      <nav className="class-filters" aria-label={t("Filtrar por classe", "Filter by class", "Filtrar por clase")}>
        <Link href={filterUrl([])} scroll={false} aria-current={families.length === 0}>{t("Todas", "All", "Todas")}</Link>
        {characterFamilies.map((label, index) => {
          const active = families.includes(index);
          const next = active ? families.filter(value => value !== index) : [...families, index];
          return <Link key={label} href={filterUrl(next)} scroll={false} aria-current={active}>{label}</Link>;
        })}
      </nav>
      {players === null ? <p role="status">{t("Ranking temporariamente indisponível.", "Ranking temporarily unavailable.", "Clasificación temporalmente no disponible.")}</p> :
        players.length === 0 ? <p role="status">{t("Nenhum personagem encontrado.", "No characters found.", "No se encontraron personajes.")}</p> :
          <div className="table-scroll">
            <table className="ranking-table">
              <thead><tr><th>#</th><th>{t("Personagem", "Character", "Personaje")}</th><th>{t("Classe", "Class", "Clase")}</th><th>CP</th></tr></thead>
              <tbody>{players.map(player => (
                <tr key={player.name}><td>#{player.position}</td><th scope="row">{player.name}</th><td>{characterFamilies[Math.floor(player.classNumber / 4)] ?? "—"}</td><td>{cp(player.cp)}</td></tr>
              ))}</tbody>
            </table>
          </div>}
    </section>
  );
}
