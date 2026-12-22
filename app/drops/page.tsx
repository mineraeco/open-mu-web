import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { copy, locale, localizedPath } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { searchItems, searchMonsters, type GroupHit, type MonsterHit } from "@/lib/drops";

export function generateMetadata() {
  return publicPageMetadata("/drops");
}

type DropsProps = { searchParams: Promise<{ q?: string; by?: string }> };

/** The drops search (owner, 22 December 2026): by item or by monster, from the game's own drop configuration. */
export default async function DropsPage({ searchParams }: DropsProps) {
  const [language, params] = await Promise.all([getLanguage(), searchParams]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const query = (params.q ?? "").slice(0, 40);
  const byMonster = params.by === "monster";
  const percent = new Intl.NumberFormat(locale[language], { style: "percent", maximumSignificantDigits: 2 });
  const [items, monsters] = query.trim().length >= 2
    ? await Promise.all([byMonster ? [] : searchItems(query, language).catch(() => null), byMonster ? searchMonsters(query, language).catch(() => null) : []])
    : [[], []];
  const failed = items === null || monsters === null;
  const examples = byMonster ? ["Hell Spider", "Medusa", "Balrog", "Lizard King"] : ["Jewel of Bless", "Jewel of Life", "Dragon", "Sword of Destruction"];
  const href = (q: string) => `${localizedPath("/drops", language)}&${new URLSearchParams(byMonster ? { q, by: "monster" } : { q })}`;

  const monsterTable = (list: MonsterHit[], showLevel: boolean) => <div className="table-scroll"><table className="ranking-table drops-table">
    <thead><tr><th>{t("Monstro", "Monster", "Monstruo")}</th><th>{t("Nível", "Level", "Nivel")}</th>{showLevel && <th>{t("Item", "Item", "Ítem")}</th>}<th>{t("Mapas", "Maps", "Mapas")}</th></tr></thead>
    <tbody>{list.map(monster => <tr key={monster.name + monster.level}>
      <th scope="row"><Link href={`${localizedPath("/drops", language)}&${new URLSearchParams({ q: monster.name, by: "monster" })}`}>{monster.name}</Link></th>
      <td>{monster.level}</td>{showLevel && <td>+{monster.itemLevel}</td>}<td>{Array.from(new Set(monster.maps)).join(", ")}</td>
    </tr>)}</tbody>
  </table></div>;

  const groupList = (list: GroupHit[], showWhere: boolean) => <ul className="drop-groups">{list.map((group, index) => <li key={group.name + index}>
    <b>{group.name}{group.itemLevel ? ` +${group.itemLevel}` : ""}</b>
    <span>{t("chance por monstro", "chance per monster", "probabilidad por monstruo")} {percent.format(group.chance)}</span>
    {(group.levels[0] !== null || group.levels[1] !== null) && <span>{t("monstros de nível", "monsters of level", "monstruos de nivel")} {group.levels[0] ?? 1}{group.levels[1] !== null ? `–${group.levels[1]}` : "+"}</span>}
    {showWhere && <span>{group.everywhere ? t("em quase todos os mapas", "on almost every map", "en casi todos los mapas") : group.where.join(", ")}</span>}
  </li>)}</ul>;

  return (
    <div className="drops-page">
      <header className="drops-head">
        <h1>{t("Pesquisa de drops", "Drop search", "Búsqueda de drops")}</h1>
        <p>{t("Veja quais monstros dropam um item, em que mapas e com que nível, ou tudo o que um monstro pode dropar. Os dados vêm direto da configuração do servidor.", "See which monsters drop an item, on which maps and at which level, or everything a monster can drop. The data comes straight from the server's configuration.", "Mira qué monstruos dropean un objeto, en qué mapas y con qué nivel, o todo lo que un monstruo puede dropear. Los datos vienen directo de la configuración del servidor.")}</p>
        <form className="drops-form" action="/drops" role="search">
          <input type="hidden" name="lang" value={language} />
          <fieldset>
            <legend className="sr-only">{t("Pesquisar por", "Search by", "Buscar por")}</legend>
            <label><input type="radio" name="by" value="item" defaultChecked={!byMonster} /> {t("Item", "Item", "Ítem")}</label>
            <label><input type="radio" name="by" value="monster" defaultChecked={byMonster} /> {t("Monstro", "Monster", "Monstruo")}</label>
          </fieldset>
          <label className="drops-input">
            <span className="sr-only">{t("Nome", "Name", "Nombre")}</span>
            <input type="search" name="q" defaultValue={query} minLength={2} maxLength={40} required
              placeholder={byMonster ? t("Nome do monstro, ex.: Hell Spider", "Monster name, e.g. Hell Spider", "Nombre del monstruo, ej.: Hell Spider") : t("Nome do item, ex.: Jewel of Bless", "Item name, e.g. Jewel of Bless", "Nombre del objeto, ej.: Jewel of Bless")} />
          </label>
          <button className="gold-button" type="submit">{t("Pesquisar", "Search", "Buscar")}</button>
        </form>
        <p className="drops-examples">{t("Experimente:", "Try:", "Prueba:")} {examples.map((example, index) => <span key={example}>{index > 0 && ", "}<Link href={href(example)}>{example}</Link></span>)}</p>
      </header>

      {failed && <p role="alert">{t("A pesquisa está indisponível agora. Tente de novo em instantes.", "Search is unavailable right now. Try again shortly.", "La búsqueda no está disponible ahora. Inténtalo de nuevo en un momento.")}</p>}
      {query.trim().length >= 2 && !failed && items.length === 0 && monsters.length === 0 &&
        <p role="status" className="drops-empty">{t(`Nada encontrado para "${query}". Os nomes estão em inglês, como no jogo.`, `Nothing found for "${query}". Names are in English, as in the game.`, `Nada encontrado para "${query}". Los nombres están en inglés, como en el juego.`)}</p>}

      {items?.map(item => <section key={item.name} className="drop-result" aria-label={item.name}>
        <h2>{item.name}</h2>
        {item.groups.length > 0 && <div className="drop-part">
          <h3>{t("Drop especial", "Special drop", "Drop especial")}</h3>
          {groupList(item.groups, true)}
        </div>}
        {item.random.length > 0 && <div className="drop-part">
          <h3>{t("Drop comum", "Normal drop", "Drop común")} <small>{t("de", "from", "de")} {item.random.length} {t("monstros", "monsters", "monstruos")}</small></h3>
          {monsterTable(item.random, true)}
        </div>}
        {item.excellent.length > 0 && <details className="drop-part">
          <summary><h3>{t("Versão Excellent", "Excellent version", "Versión Excellent")} <small>{t("de", "from", "de")} {item.excellent.length} {t("monstros", "monsters", "monstruos")}</small></h3></summary>
          {monsterTable(item.excellent, false)}
        </details>}
        {!item.groups.length && !item.random.length && !item.excellent.length &&
          <p className="home-note">{t("Este item não cai de monstros comuns. Ele vem de eventos, chefes, caixas, missões, loja ou combinação.", "This item doesn't drop from regular monsters. It comes from events, bosses, boxes, quests, shops or mixes.", "Este objeto no cae de monstruos comunes. Viene de eventos, jefes, cajas, misiones, tiendas o combinaciones.")}</p>}
      </section>)}

      {monsters?.map(monster => <section key={monster.name + monster.level} className="drop-result" aria-label={monster.name}>
        <h2>{monster.name} <small>{t("nível", "level", "nivel")} {monster.level}</small></h2>
        <p className="home-note">{Array.from(new Set(monster.maps)).join(", ")}</p>
        {monster.groups.length > 0 && <div className="drop-part">
          <h3>{t("Drops especiais", "Special drops", "Drops especiales")} <small>{monster.groups.length}</small></h3>
          <div className="table-scroll"><table className="ranking-table drops-table">
            <thead><tr><th>Item</th><th>{t("Chance por monstro", "Chance per monster", "Probabilidad por monstruo")}</th></tr></thead>
            <tbody>{monster.groups.map((group, index) => <tr key={group.name + index}>
              <th scope="row"><Link href={`${localizedPath("/drops", language)}&${new URLSearchParams({ q: group.name })}`}>{group.name}{group.itemLevel ? ` +${group.itemLevel}` : ""}</Link></th>
              <td>{percent.format(group.chance)}</td>
            </tr>)}</tbody>
          </table></div>
        </div>}
        {monster.random.length > 0 && <div className="drop-part">
          <h3>{t("Itens comuns", "Normal items", "Objetos comunes")} <small>{monster.random.length}</small></h3>
          <p className="drop-names">{monster.random.map((name, index) => <span key={name}>{index > 0 && " · "}<Link href={`${localizedPath("/drops", language)}&${new URLSearchParams({ q: name })}`}>{name}</Link></span>)}</p>
        </div>}
        {monster.excellent.length > 0 && <details className="drop-part">
          <summary><h3>{t("Itens Excellent", "Excellent items", "Objetos Excellent")} <small>{monster.excellent.length}</small></h3></summary>
          <p className="drop-names">{monster.excellent.join(" · ")}</p>
        </details>}
      </section>)}

      <aside className="drops-rules">
        <h2>{t("Como o drop funciona", "How drops work", "Cómo funciona el drop")}</h2>
        <ul>
          <li>{t("Um item comum cai de monstros com nível igual ao do item até 11 acima. Quanto mais forte o monstro, maior o + do item.", "A normal item drops from monsters at the item's level up to 11 above. The stronger the monster, the higher the item's +.", "Un objeto común cae de monstruos del nivel del objeto hasta 11 por encima. Cuanto más fuerte el monstruo, mayor el + del objeto.")}</li>
          <li>{t("A versão Excellent precisa de um monstro 25 níveis acima disso.", "The Excellent version needs a monster 25 levels above that.", "La versión Excellent necesita un monstruo 25 niveles por encima de eso.")}</li>
          <li>{t("Bônus de drop (VIP, guerra de Gens) aumentam a chance dos drops de item.", "Drop bonuses (VIP, Gens war) raise the chance of item drops.", "Los bonus de drop (VIP, guerra de Gens) aumentan la probabilidad de drop de objetos.")}</li>
          <li>{t("Chefes, Medusa, Torre, Cassino e eventos têm prêmios próprios: veja os ", "Bosses, Medusa, the Tower, the Casino and events have their own prizes: see the ", "Jefes, Medusa, la Torre, el Casino y los eventos tienen premios propios: mira las ")}<Link href={localizedPath("/guides", language)}>{t("guias", "guides", "guías")}</Link>.</li>
        </ul>
      </aside>
    </div>
  );
}
