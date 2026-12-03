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
