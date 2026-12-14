import { Prisma } from "@prisma/client";
import { levelStat, masterStat, resetStat } from "./characterStats";
import { prisma } from "./prisma";

export const characterFamilies = ["Dark Wizard", "Dark Knight", "Fairy Elf", "Magic Gladiator", "Dark Lord", "Summoner", "Rage Fighter"];

type RankedPlayer = { id: string; name: string; className: string | null; resets: number; level: number; master: number; overall: number; classRank: number | null };

export const rankedCharacters = Prisma.sql`
  WITH scores AS (
    SELECT c."Id" AS id, c."Name" AS name, cc."Number" / 4 AS family,
      NULLIF(BTRIM(SPLIT_PART(cc."Name", '||', 1)), '') AS "className",
      COALESCE(MAX(s."Value") FILTER (WHERE s."DefinitionId" = ${resetStat}::uuid), 0)::int AS resets,
      COALESCE(MAX(s."Value") FILTER (WHERE s."DefinitionId" = ${levelStat}::uuid), 1)::int AS level,
      COALESCE(MAX(s."Value") FILTER (WHERE s."DefinitionId" = ${masterStat}::uuid), 0)::int AS master
    FROM data."Character" c
    JOIN data."Account" a ON a."Id" = c."AccountId"
    LEFT JOIN config."CharacterClass" cc ON cc."Id" = c."CharacterClassId"
    LEFT JOIN data."StatAttribute" s ON s."CharacterId" = c."Id"
         AND s."DefinitionId" IN (${resetStat}::uuid, ${levelStat}::uuid, ${masterStat}::uuid)
    WHERE c."CharacterStatus" = 0 AND a."State" = 0 AND NOT a."IsBot" AND NOT a."IsTemplate"
    GROUP BY c."Id", cc."Number", cc."Name"
  ), ranked AS (
    SELECT scores.*,
      ROW_NUMBER() OVER (ORDER BY resets DESC, level DESC, master DESC, name, id)::int AS overall,
      CASE WHEN family IS NOT NULL THEN
        ROW_NUMBER() OVER (PARTITION BY family ORDER BY resets DESC, level DESC, master DESC, name, id)::int
      END AS "classRank"
    FROM scores
  )
`;

export function playerRanking(name: string, families: number[]) {
  return prisma.$queryRaw<RankedPlayer[]>(Prisma.sql`${rankedCharacters}
    SELECT id, name, "className", resets, level, master, overall, "classRank" FROM ranked
    WHERE (${name} = '' OR strpos(lower(name), lower(${name})) > 0)
      ${families.length ? Prisma.sql`AND family IN (${Prisma.join(families)})` : Prisma.empty}
    ORDER BY overall LIMIT 50
  `);
}

export type RankedGuild = { name: string; cp: number; members: number; master: string | null; position: number };
export type GuildLeaderboard = { ranking: RankedGuild[]; castleOwner: RankedGuild | null };

// The game server's SQL function sums each member's CP, so the site and the in-game board agree.
export async function guildRanking(): Promise<GuildLeaderboard> {
  const [row] = await prisma.$queryRaw<{ board: string }[]>(Prisma.sql`SELECT mu_plugins.guild_leaderboard()::text AS board`);
  const board = JSON.parse(row.board) as GuildLeaderboard;
  return { ranking: board.ranking ?? [], castleOwner: board.castleOwner ?? null };
}

export type KillBoard = "pk" | "boss";
export type RankedKiller = { name: string; className: string | null; score: number; kills: number; position: number };

// PK counts the kills which raised the PK level; bosses sum each kill's points. Both from the game server's SQL.
export async function killRanking(board: KillBoard, weekly: boolean): Promise<RankedKiller[]> {
  const query = board === "pk"
    ? Prisma.sql`SELECT mu_plugins.pk_leaderboard(NULL, ${weekly})::text AS board`
    : Prisma.sql`SELECT mu_plugins.boss_leaderboard(NULL, ${weekly})::text AS board`;
  const [row] = await prisma.$queryRaw<{ board: string }[]>(query);
  return (JSON.parse(row.board) as { ranking?: RankedKiller[] }).ranking ?? [];
}

export type RankedCombat = { name: string; classNumber: number; cp: number; position: number };

// The CP board is the in-game one: the published scores, top 25, optionally filtered by class family.
export async function combatRanking(families: number[]): Promise<RankedCombat[]> {
  const bases = families.map(family => family * 4);
  const [row] = await prisma.$queryRaw<{ board: string }[]>(
    Prisma.sql`SELECT mu_plugins.combat_leaderboard(NULL, ${bases}::smallint[])::text AS board`);
  return (JSON.parse(row.board) as { ranking?: RankedCombat[] }).ranking ?? [];
}

export type RankedFighter = { name: string; classNumber: number; score: number; fights: number; losses: number; draws: number; position: number };

// The Coliseum board of the game: most wins, then fewer losses, then more draws. All time or this week.
export async function coliseumRanking(weekly: boolean): Promise<RankedFighter[]> {
  const [row] = await prisma.$queryRaw<{ board: string }[]>(Prisma.sql`SELECT mu_plugins.coliseum_leaderboard(NULL, ${weekly})::text AS board`);
  return (JSON.parse(row.board) as { ranking?: RankedFighter[] }).ranking ?? [];
}

export type RankedClimber = { name: string; classNumber: number; score: number; position: number };

// The Infinite Tower board of the game: the highest floor, then whoever got there first.
/** The solo or the party tower: each has its own floors (since 14 December 2026). */
export async function towerRanking(party = false): Promise<RankedClimber[]> {
  const [row] = await prisma.$queryRaw<{ board: string }[]>(Prisma.sql`SELECT mu_plugins.tower_leaderboard(NULL::uuid, ${party})::text AS board`);
  return (JSON.parse(row.board) as { ranking?: RankedClimber[] }).ranking ?? [];
}
