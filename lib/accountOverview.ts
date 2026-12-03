import { levelStat, masterStat, resetStat } from "./characterStats";
import { Prisma } from "@prisma/client";
import { rankedCharacters } from "./ranking";
import { prisma } from "./prisma";

type AccountSummary = { wcoinC: number; vip: number };
type CharacterSummary = {
  id: string;
  name: string;
  classId: string | null;
  className: string | null;
  level: number;
  master: number;
  resets: number;
  overall: number | null;
  classRank: number | null;
};

const vipAttribute = "195474d6-59a2-4033-9c30-8628ecc0097e";

export async function getAccountOverview(accountId: string) {
  const [[account], characters] = await Promise.all([
    prisma.$queryRaw<AccountSummary[]>`
      SELECT a."WCoinC" AS "wcoinC",
        (COALESCE((SELECT SUM(g."Value") FROM data."AccountAttributeGrant" g
          WHERE g."AccountId" = a."Id" AND g."AttributeId" = ${vipAttribute}::uuid
            AND (g."ValidUntil" IS NULL OR g."ValidUntil" > NOW())), 0)
        + COALESCE((SELECT SUM(s."Value") FROM data."StatAttribute" s
          WHERE s."AccountId" = a."Id" AND s."DefinitionId" = ${vipAttribute}::uuid), 0))::int AS vip
      FROM data."Account" a
      WHERE a."Id" = ${accountId}::uuid AND a."State" = 0 AND NOT a."IsBot" AND NOT a."IsTemplate"
    `,
    prisma.$queryRaw<CharacterSummary[]>(Prisma.sql`
      ${rankedCharacters}
      SELECT c."Id" AS id, c."Name" AS name, c."CharacterClassId" AS "classId",
        NULLIF(BTRIM(SPLIT_PART(cc."Name", '||', 1)), '') AS "className",
        COALESCE(MAX(s."Value") FILTER (WHERE s."DefinitionId" = ${levelStat}::uuid), 1)::int AS level,
        COALESCE(MAX(s."Value") FILTER (WHERE s."DefinitionId" = ${masterStat}::uuid), 0)::int AS master,
        COALESCE(MAX(s."Value") FILTER (WHERE s."DefinitionId" = ${resetStat}::uuid), 0)::int AS resets,
        r.overall, r."classRank"
      FROM data."Character" c
      LEFT JOIN ranked r ON r.id = c."Id"
      LEFT JOIN config."CharacterClass" cc ON cc."Id" = c."CharacterClassId"
      LEFT JOIN data."StatAttribute" s ON s."CharacterId" = c."Id"
        AND s."DefinitionId" IN (${levelStat}::uuid, ${masterStat}::uuid, ${resetStat}::uuid)
      WHERE c."AccountId" = ${accountId}::uuid
      GROUP BY c."Id", cc."Name", r.overall, r."classRank"
      ORDER BY c."CharacterSlot", c."Id"
    `),
  ]);

  return account ? { account, characters } : null;
}
