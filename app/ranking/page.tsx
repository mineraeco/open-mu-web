import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { characterFamilies, playerRanking } from "@/lib/ranking";
import { getLanguage } from "@/lib/serverLanguage";
import { copy, localizedPath } from "@/lib/language";

export function generateMetadata() {
  return publicPageMetadata("/ranking");
}

export default async function Ranking({ searchParams }: { searchParams: Promise<{ q?: string; class?: string | string[] }> }) {
  const [query, language] = await Promise.all([searchParams, getLanguage()]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const name = typeof query.q === "string" ? query.q.trim().slice(0, 32) : "";
  const selected = Array.from(new Set([query.class].flat().filter(value => typeof value === "string" && /^[0-6]$/.test(value)).map(Number)));
  const families = selected.length === characterFamilies.length ? [] : selected;
  const players = await playerRanking(name, families).catch(() => null);
  function filterUrl(classes: number[]) {
    const params = new URLSearchParams({ lang: language });
    if (name) params.set("q", name);
    classes.sort((a, b) => a - b).forEach(index => params.append("class", String(index)));
    return `/ranking?${params}`;
  }


  return (
    <section className="panel">
      <h1>{t("Ranking de personagens", "Character rankings", "Clasificación de personajes")}</h1>
      <nav className="class-filters" aria-label="Ranking">
        <Link href={localizedPath("/ranking", language)} aria-current="true">{t("Personagens", "Characters", "Personajes")}</Link>
        <Link href={localizedPath("/ranking/guilds", language)}>Guilds</Link>
      </nav>
      <p>{t("Classificação por resets, nível e nível Master. Até 50 resultados.", "Ranked by resets, level and Master level. Up to 50 results.", "Clasificación por resets, nivel y nivel Master. Hasta 50 resultados.")}</p>
      <form action="/ranking" className="ranking-filters">
        <input type="hidden" name="lang" value={language} />
        <label>{t("Nome do personagem", "Character name", "Nombre del personaje")}<input type="search" name="q" defaultValue={name} maxLength={32} /></label>
        {families.map(index => <input key={index} type="hidden" name="class" value={index} />)}
        <button className="gold-button">{t("Buscar", "Search", "Buscar")}</button>
        {(name || families.length > 0) && <Link href={localizedPath("/ranking", language)}>{t("Limpar filtros", "Clear filters", "Limpiar filtros")}</Link>}
      </form>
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
              <thead><tr><th>{t("Geral", "Overall", "General")}</th>{families.length > 0 && <th>{t("Na classe", "Class rank", "En clase")}</th>}<th>{t("Personagem", "Character", "Personaje")}</th><th>{t("Classe", "Class", "Clase")}</th><th>Resets</th><th>{t("Nível", "Level", "Nivel")}</th><th>Master</th></tr></thead>
              <tbody>{players.map(player => (
                <tr key={player.id}><td>#{player.overall}</td>{families.length > 0 && <td>#{player.classRank}</td>}<th scope="row">{player.name}</th><td>{player.className}</td><td>{player.resets}</td><td>{player.level}</td><td>{player.master}</td></tr>
              ))}</tbody>
            </table>
          </div>}
    </section>
  );
}
