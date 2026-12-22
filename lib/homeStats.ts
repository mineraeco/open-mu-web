import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";
import { rankedCharacters } from "./ranking";

/** The numbers of the home page: accounts and characters of players (no bots or templates). */
export async function communityNumbers() {
  const [row] = await prisma.$queryRaw<{ accounts: number; characters: number }[]>`
    SELECT
      (SELECT COUNT(*) FROM data."Account" a WHERE a."State" = 0 AND NOT a."IsBot" AND NOT a."IsTemplate")::int AS accounts,
      (SELECT COUNT(*) FROM data."Character" c JOIN data."Account" a ON a."Id" = c."AccountId"
        WHERE a."State" = 0 AND NOT a."IsBot" AND NOT a."IsTemplate")::int AS characters
  `;
  return row ?? null;
}

/** The five strongest characters, as the ranking page orders them. */
export function topPlayers(limit = 5) {
  return prisma.$queryRaw<{ name: string; className: string | null; resets: number; level: number; overall: number }[]>(Prisma.sql`${rankedCharacters}
    SELECT name, "className", resets, level, overall FROM ranked ORDER BY overall LIMIT ${limit}
  `);
}
