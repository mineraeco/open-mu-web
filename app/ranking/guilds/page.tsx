import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { guildRanking } from "@/lib/ranking";
import { getLanguage } from "@/lib/serverLanguage";
import { copy, localizedPath } from "@/lib/language";

export function generateMetadata() {
  return publicPageMetadata("/ranking/guilds");
}

export default async function GuildRanking() {
  const language = await getLanguage();
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const board = await guildRanking().catch(() => null);
  const cp = (value: number) => Math.trunc(value).toLocaleString(language === "pt" ? "pt-BR" : language);
  const owner = board?.castleOwner;

  return (
    <section className="panel">
      <h1>{t("Ranking de guilds", "Guild rankings", "Ranking de guilds")}</h1>
      <nav className="class-filters" aria-label="Ranking">
        <Link href={localizedPath("/ranking", language)}>{t("Personagens", "Characters", "Personajes")}</Link>
        <Link href={localizedPath("/ranking/guilds", language)} aria-current="true">Guilds</Link>
      </nav>
      <p>{t("O CP da guild é a soma do CP dos membros. Até 50 resultados.", "A guild's CP is the sum of its members' CP. Up to 50 results.", "El CP de la guild es la suma del CP de sus miembros. Hasta 50 resultados.")}</p>
      {board === null ? <p role="status">{t("Ranking temporariamente indisponível.", "Ranking temporarily unavailable.", "Clasificación temporalmente no disponible.")}</p> : <>
        <div className="castle-owner">
          <h2>{t("Dona do Castle Siege", "Castle Siege owner", "Dueña del Castle Siege")}</h2>
          {owner ? <p><strong>{owner.name}</strong> · CP {cp(owner.cp)} · {owner.members} {t("membros", "members", "miembros")}{owner.master && <> · {t("Mestre", "Master", "Maestro")} {owner.master}</>}</p>
            : <p>{t("Nenhuma guild domina o castelo ainda.", "No guild owns the castle yet.", "Ninguna guild domina el castillo todavía.")}</p>}
        </div>
        {board.ranking.length === 0 ? <p role="status">{t("Nenhuma guild encontrada.", "No guilds found.", "No se encontraron guilds.")}</p> :
          <div className="table-scroll">
            <table className="ranking-table">
              <thead><tr><th>#</th><th>Guild</th><th>CP</th><th>{t("Membros", "Members", "Miembros")}</th></tr></thead>
              <tbody>{board.ranking.map(guild => (
                <tr key={guild.name}><td>#{guild.position}</td><th scope="row">{guild.name}</th><td>{cp(guild.cp)}</td><td>{guild.members}</td></tr>
              ))}</tbody>
            </table>
          </div>}
      </>}
    </section>
  );
}
