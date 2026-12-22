import { prisma } from "./prisma";
import type { Language } from "./language";

// MekkaMU, 22 December 2026: the drops search of the site (owner). It reads the game configuration and applies the
// rules of the server's DefaultDropGenerator: a random item drops from a monster whose level is at least the item's
// drop level and less than 12 above it (and not above its maximum drop level), only on maps that have the random item
// group; an Excellent one uses the monster level minus the configured delta (25). Item groups add specific drops.

const levelAttribute = "560931ad-0901-4342-b7f4-fd2e2fcc0563";
const dropLevelGap = 12;
const excellentDelta = 25;
const randomItemType = 3;
const excellentItemType = 2;

type Monster = { id: string; name: string; level: number; maps: string[]; randomMaps: string[]; excellentMaps: string[] };
type Item = { id: string; name: string; dropLevel: number; maxDropLevel: number | null; maxItemLevel: number; fromMonsters: boolean; sockets: number };
type Group = { id: string; description: string; chance: number; min: number | null; max: number | null; itemLevel: number | null; items: string[]; monsters: string[]; maps: string[] };
type DropData = { monsters: Monster[]; items: Map<string, Item>; groups: Group[]; monsterNames: Map<string, string> };

let cache: { at: number; data: Promise<DropData> } | undefined;

/** The configuration changes only with a release, so it is read once an hour. */
function dropData(): Promise<DropData> {
  if (!cache || Date.now() - cache.at > 3_600_000) {
    const data = loadDropData();
    cache = { at: Date.now(), data };
    data.catch(() => { cache = undefined; });
  }
  return cache.data;
}

async function loadDropData(): Promise<DropData> {
  const [monsterRows, itemRows, groupRows, nameRows] = await Promise.all([
    prisma.$queryRaw<{ id: string; name: string; level: number; map: string; random: boolean; excellent: boolean }[]>`
      select distinct m."Id"::text id, m."Designation" name, a."Value"::int level, g."Name" map,
        exists (select 1 from config."GameMapDefinitionDropItemGroup" x join config."DropItemGroup" d on d."Id" = x."DropItemGroupId"
                where x."GameMapDefinitionId" = g."Id" and d."ItemType" = ${randomItemType}) random,
        exists (select 1 from config."GameMapDefinitionDropItemGroup" x join config."DropItemGroup" d on d."Id" = x."DropItemGroupId"
                where x."GameMapDefinitionId" = g."Id" and d."ItemType" = ${excellentItemType}) excellent
      from config."MonsterDefinition" m
      join config."MonsterAttribute" a on a."MonsterDefinitionId" = m."Id" and a."AttributeDefinitionId" = ${levelAttribute}::uuid
      join config."MonsterSpawnArea" s on s."MonsterDefinitionId" = m."Id"
      join config."GameMapDefinition" g on g."Id" = s."GameMapId"
      where m."ObjectKind" = 0 and m."IsActive" and g."IsActive"`,
    prisma.$queryRaw<{ id: string; name: string; dropLevel: number; maxDropLevel: number | null; maxItemLevel: number; fromMonsters: boolean; sockets: number }[]>`
      select "Id"::text id, "Name" name, "DropLevel"::int "dropLevel", "MaximumDropLevel"::int "maxDropLevel",
        "MaximumItemLevel"::int "maxItemLevel", "DropsFromMonsters" "fromMonsters", "MaximumSockets"::int sockets
      from config."ItemDefinition" where "IsActive"`,
    prisma.$queryRaw<{ id: string; description: string; chance: number; min: number | null; max: number | null; itemLevel: number | null; items: string[]; monsters: string[]; maps: string[] }[]>`
      select d."Id"::text id, coalesce(d."Description", '') description, d."Chance" chance, d."MinimumMonsterLevel"::int min,
        d."MaximumMonsterLevel"::int max, d."ItemLevel"::int "itemLevel",
        coalesce((select array_agg(x."ItemDefinitionId"::text) from config."DropItemGroupItemDefinition" x where x."DropItemGroupId" = d."Id"), '{}') items,
        coalesce((select array_agg(x."MonsterDefinitionId"::text) from config."MonsterDefinitionDropItemGroup" x where x."DropItemGroupId" = d."Id"), '{}') monsters,
        coalesce((select array_agg(g."Name") from config."GameMapDefinitionDropItemGroup" x join config."GameMapDefinition" g on g."Id" = x."GameMapDefinitionId"
                  where x."DropItemGroupId" = d."Id"), '{}') maps
      from config."DropItemGroup" d
      where exists (select 1 from config."DropItemGroupItemDefinition" x where x."DropItemGroupId" = d."Id")`,
    prisma.$queryRaw<{ id: string; name: string }[]>`select "Id"::text id, "Designation" name from config."MonsterDefinition"`,
  ]);
  const monsters = new Map<string, Monster>();
  for (const row of monsterRows) {
    const monster = monsters.get(row.id) ?? { id: row.id, name: row.name, level: row.level, maps: [], randomMaps: [], excellentMaps: [] };
    monster.maps.push(row.map);
    if (row.random) monster.randomMaps.push(row.map);
    if (row.excellent) monster.excellentMaps.push(row.map);
    monsters.set(row.id, monster);
  }
  return {
    monsters: Array.from(monsters.values()).sort((a, b) => a.level - b.level),
    items: new Map(itemRows.map(item => [item.id, item])),
    groups: groupRows.map(group => ({ ...group, chance: Number(group.chance) })),
    monsterNames: new Map(nameRows.map(row => [row.id, row.name])),
  };
}

/** Picks the language's part of a configuration text such as "Jewel of Bless||de=…||pt=…". */
export function localName(text: string, language: Language) {
  const [base, ...parts] = text.split("||");
  const own = parts.find(part => part.startsWith(`${language}=`) || part.startsWith(`${language}-`));
  return (own ? own.slice(own.indexOf("=") + 1) : base).replace(/_/g, " ").trim();
}

const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const matches = (text: string, query: string) => normalize(text.split("||").filter(part => !part.startsWith("@")).join(" ")).includes(query);

function canRandomDrop(item: Item, level: number) {
  return item.fromMonsters && item.sockets === 0 && item.dropLevel <= level && item.dropLevel > level - dropLevelGap
    && (item.maxDropLevel === null || level <= item.maxDropLevel);
}

const itemLevelAt = (item: Item, level: number) => Math.min(Math.floor((level - item.dropLevel) / 3), item.maxItemLevel);

export type MonsterHit = { name: string; level: number; maps: string[]; itemLevel?: number };
export type GroupHit = { name: string; chance: number; itemLevel: number | null; where: string[]; everywhere: boolean; levels: [number | null, number | null] };
export type ItemResult = { name: string; random: MonsterHit[]; excellent: MonsterHit[]; groups: GroupHit[] };
export type MonsterResult = { name: string; level: number; maps: string[]; random: string[]; excellent: string[]; groups: GroupHit[] };

function groupHit(group: Group, data: DropData, language: Language, name: string): GroupHit {
  const monsters = group.monsters.map(id => data.monsterNames.get(id)).filter((name): name is string => !!name).map(name => localName(name, language));
  const maps = group.maps.map(map => localName(map, language));
  return {
    name, chance: group.chance / Math.max(1, group.items.length), itemLevel: group.itemLevel,
    where: Array.from(new Set([...monsters, ...maps])), everywhere: maps.length >= 40, levels: [group.min, group.max],
  };
}

/** Items whose name has the query, with the monsters and groups that drop them. */
export async function searchItems(query: string, language: Language, limit = 12): Promise<ItemResult[]> {
  const data = await dropData();
  const wanted = normalize(query.trim());
  if (wanted.length < 2) return [];
  const found = Array.from(data.items.values()).filter(item => matches(item.name, wanted))
    .sort((a, b) => localName(a.name, language).length - localName(b.name, language).length).slice(0, limit);
  const hit = (monster: Monster, maps: string[], level?: number): MonsterHit =>
    ({ name: localName(monster.name, language), level: monster.level, maps: maps.map(map => localName(map, language)), itemLevel: level });
  return found.map(item => ({
    name: localName(item.name, language),
    random: data.monsters.filter(monster => monster.randomMaps.length && canRandomDrop(item, monster.level))
      .map(monster => hit(monster, monster.randomMaps, itemLevelAt(item, monster.level))),
    excellent: data.monsters.filter(monster => monster.excellentMaps.length && monster.level >= excellentDelta && canRandomDrop(item, monster.level - excellentDelta))
      .map(monster => hit(monster, monster.excellentMaps)),
    groups: data.groups.filter(group => group.items.includes(item.id) && (group.monsters.length || group.maps.length))
      .map(group => groupHit(group, data, language, localName(group.description, language).replace(/\s*\([^)]*drop chance\)/i, ""))),
  }));
}

/** Monsters whose name has the query, with what they can drop. */
export async function searchMonsters(query: string, language: Language, limit = 8): Promise<MonsterResult[]> {
  const data = await dropData();
  const wanted = normalize(query.trim());
  if (wanted.length < 2) return [];
  const byName = new Map<string, Monster>();
  for (const monster of data.monsters.filter(monster => matches(monster.name, wanted))) {
    const key = `${monster.name}|${monster.level}`;
    if (!byName.has(key)) byName.set(key, monster);
  }
  const items = Array.from(data.items.values());
  const names = (list: Item[]) => Array.from(new Set(list.map(item => localName(item.name, language)))).sort((a, b) => a.localeCompare(b));
  return Array.from(byName.values()).slice(0, limit).map(monster => ({
    name: localName(monster.name, language), level: monster.level, maps: monster.maps.map(map => localName(map, language)),
    random: monster.randomMaps.length ? names(items.filter(item => canRandomDrop(item, monster.level))) : [],
    excellent: monster.excellentMaps.length && monster.level >= excellentDelta ? names(items.filter(item => canRandomDrop(item, monster.level - excellentDelta))) : [],
    groups: data.groups.filter(group => (group.monsters.includes(monster.id) || group.maps.some(map => monster.maps.includes(map)))
        && (group.min === null || monster.level >= group.min) && (group.max === null || monster.level <= group.max))
      .flatMap(group => group.items.map(id => data.items.get(id)).filter((item): item is Item => item !== undefined)
        .map(item => groupHit(group, data, language, localName(item.name, language))))
      .sort((a, b) => b.chance - a.chance),
  }));
}
