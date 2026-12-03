import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";

// Mekka MU uses game channel 0. OpenMU multiplies the world rate by its channel rate.
export async function experienceRate() {
  const [rate] = await prisma.$queryRaw<{ xp: number }[]>`
    SELECT (g."ExperienceRate" * s."ExperienceRate")::float8 AS xp
    FROM config."GameServerDefinition" s JOIN config."GameConfiguration" g ON g."Id" = s."GameConfigurationId"
    WHERE s."ServerID" = 0 LIMIT 1
  `;
  return rate?.xp ?? null;
}

const configuredZone = Prisma.sql`COALESCE((
  SELECT z.name FROM config."SystemConfiguration" sc
  JOIN pg_timezone_names z ON z.name = sc."TimeZoneId"
  ORDER BY sc."Id" LIMIT 1
), 'UTC')`;

export async function serverZone() {
  const [row] = await prisma.$queryRaw<{ zone: string }[]>(Prisma.sql`SELECT ${configuredZone} AS zone`);
  return row.zone;
}

type WorldActivity = { key: string; phase: string; nextStartUtc: string | null };
export type WorldActivitySnapshot = {
  kalima: (boolean | null)[];
  selupan: boolean | null;
  raklionState: string | null;
  raklionEggs?: number | null;
  raklionNextUtc: string | null;
  events: WorldActivity[];
};

export async function liveWorldActivities(): Promise<WorldActivitySnapshot | null> {
  const origin = process.env.MEKKA_GAME_API_ORIGIN;
  if (!origin) return null;

  const response = await fetch(new URL("/api/world-activities/0", origin), {
    cache: "no-store",
    signal: AbortSignal.timeout(2500),
  });
  return response.ok ? response.json() as Promise<WorldActivitySnapshot> : null;
}

const eventIds = {
  "Blood Castle": "95e68c14-ad87-4b3c-af46-45b8f1c3bc2a",
  "Devil Square": "61c61a58-211e-4d6a-9ea1-d25e0c4a47c5",
  "Chaos Castle": "3ad96a70-ed24-4979-80b8-169e461e548f",
  "Illusion Temple": "3ad96a70-ed24-4979-80b8-169e464e545f",
  "Kanturu": "a8f3c2d1-9e74-4ecb-8963-08a3697278c4",
  "Crywolf": "3e8b5c27-9d41-4a6f-b2c8-7f1d6e0a9b34",
  "Golden Invasion": "06d18a9e-2919-4c17-9dbc-6e4f7756495c",
  "Red Dragon Invasion": "548a76cc-242c-441c-bc9d-6c22745a2d72",
  "White Wizard Invasion": "4b5d0f55-5b26-4447-b9c0-c272e5d0a141",
  "Happy Hour": "6542e452-9780-45b8-85ae-4036422e9a6e",
  "Castle Siege": "b7f62fa9-59e6-49e9-b499-0358a14957cf",
  "Doppelganger": "a4c7e2d9-3b5f-4e81-9c06-7d1f2b8e5a43",
  "Imperial Guardian": "7e3b9c15-2d84-4f60-a1b7-5c9e0d6f2a38",
} as const;

type ScheduleRow = { id: string; times: string[]; days: number[]; next: Date | null; zone: string };
const crywolfId = eventIds.Crywolf;
const scheduledWithoutMiniGame = [crywolfId, eventIds["Golden Invasion"], eventIds["Red Dragon Invasion"], eventIds["White Wizard Invasion"], eventIds["Happy Hour"]];
const onDemand = [eventIds.Doppelganger, eventIds["Imperial Guardian"]];
const idsAsSql = (ids: readonly string[]) => Prisma.join(ids.map(id => Prisma.sql`${id}::uuid`));

export async function worldEvents() {
  const rows = await prisma.$queryRaw<ScheduleRow[]>(Prisma.sql`
    WITH settings AS (
      SELECT ${configuredZone} AS zone, s."GameConfigurationId" AS game
      FROM config."GameServerDefinition" s WHERE s."ServerID" = 0 LIMIT 1
    ), events AS (
      SELECT p."TypeId" AS id, p."CustomConfiguration"::jsonb AS rule, settings.zone
      FROM config."PlugInConfiguration" p JOIN settings ON settings.game = p."GameConfigurationId"
      WHERE p."IsActive" AND p."TypeId" IN (${idsAsSql(Object.values(eventIds))})
        AND p."CustomConfiguration" IS NOT NULL
        AND (p."TypeId" IN (${idsAsSql(scheduledWithoutMiniGame)}) OR EXISTS (
          SELECT 1 FROM config."MiniGameDefinition" m
          WHERE m."GameConfigurationId" = settings.game AND m."IsActive"
            AND m."Type" = CASE p."TypeId"
              WHEN ${eventIds["Devil Square"]}::uuid THEN 1
              WHEN ${eventIds["Blood Castle"]}::uuid THEN 2
              WHEN ${eventIds["Chaos Castle"]}::uuid THEN 3
              WHEN ${eventIds["Illusion Temple"]}::uuid THEN 4
              WHEN ${eventIds.Kanturu}::uuid THEN 6
            END
        ))
    ), schedule AS (
      SELECT id, zone, slot.hour_text::time AS hour,
        EXTRACT(DOW FROM (now() AT TIME ZONE zone)::date + day.number)::int AS weekday,
        (((now() AT TIME ZONE zone)::date + day.number) + slot.hour_text::time) AT TIME ZONE zone AS starts
      FROM events
      CROSS JOIN generate_series(0, 7) AS day(number)
      CROSS JOIN LATERAL jsonb_array_elements_text(COALESCE(
        rule #> '{Timetable,$values}', rule #> '{StartTimes,$values}',
        CASE WHEN jsonb_typeof(rule->'Timetable') = 'array' THEN rule->'Timetable' END,
        CASE WHEN jsonb_typeof(rule->'StartTimes') = 'array' THEN rule->'StartTimes' END, '[]'::jsonb)) AS slot(hour_text)
      WHERE (COALESCE(jsonb_array_length(rule #> '{AllowedServerIds,$values}'),
          CASE WHEN jsonb_typeof(rule->'AllowedServerIds') = 'array' THEN jsonb_array_length(rule->'AllowedServerIds') END, 0) = 0
          OR COALESCE(rule #> '{AllowedServerIds,$values}', rule->'AllowedServerIds') @> '[0]'::jsonb)
        AND (id <> ${crywolfId}::uuid OR
          COALESCE(rule #> '{StartDays,$values}', rule->'StartDays') @>
            jsonb_build_array(EXTRACT(DOW FROM (now() AT TIME ZONE zone)::date + day.number)::int))
        AND (id <> ${eventIds.Kanturu}::uuid OR
          COALESCE((rule->>'TowerOpenUntilUtc')::timestamptz, now()) <=
          ((((now() AT TIME ZONE zone)::date + day.number) + slot.hour_text::time) AT TIME ZONE zone))
      UNION ALL
      SELECT p."TypeId", settings.zone, make_time(e."Hour", e."Minute", 0), e."DayOfWeek"::int,
        (((now() AT TIME ZONE settings.zone)::date + day.number) + make_time(e."Hour", e."Minute", 0)) AT TIME ZONE settings.zone
      FROM settings
      JOIN config."PlugInConfiguration" p ON p."GameConfigurationId" = settings.game AND p."IsActive"
        AND p."TypeId" = ${eventIds["Castle Siege"]}::uuid
      JOIN config."GameConfiguration" g ON g."Id" = settings.game
      JOIN config."CastleSiegeConfiguration" cs ON cs."Id" = g."CastleSiegeConfigurationId" AND cs."Enabled"
      JOIN config."CastleSiegeStateScheduleEntry" e ON e."CastleSiegeConfigurationId" = cs."Id" AND e."State" = 7
      CROSS JOIN generate_series(0, 7) AS day(number)
      WHERE EXTRACT(DOW FROM (now() AT TIME ZONE settings.zone)::date + day.number) = e."DayOfWeek"
    )
    SELECT id, zone, array_agg(DISTINCT weekday ORDER BY weekday) AS days, array_agg(DISTINCT to_char(hour, 'HH24:MI') ORDER BY to_char(hour, 'HH24:MI')) AS times,
      MIN(starts) FILTER (WHERE starts > now()) AS next
    FROM schedule GROUP BY id, zone HAVING COUNT(*) FILTER (WHERE starts > now()) > 0
    UNION ALL
    SELECT p."TypeId", settings.zone, ARRAY[]::int[], ARRAY[]::text[], NULL::timestamptz
    FROM settings JOIN config."PlugInConfiguration" p ON p."GameConfigurationId" = settings.game
    WHERE p."IsActive" AND p."TypeId" IN (${idsAsSql(onDemand)})
      AND EXISTS (
        SELECT 1 FROM config."MiniGameDefinition" m
        WHERE m."GameConfigurationId" = settings.game AND m."IsActive"
          AND m."Type" = CASE WHEN p."TypeId" = ${eventIds.Doppelganger}::uuid THEN 5 ELSE 7 END
      )
    ORDER BY next NULLS LAST
  `);
  const keyedEvents: Partial<Record<keyof typeof eventIds, string>> = {
    "Blood Castle": "BloodCastle", "Devil Square": "DevilSquare", "Chaos Castle": "ChaosCastle",
    "Illusion Temple": "IllusionTemple", "Castle Siege": "CastleSiege",
    Kanturu: "Kanturu", Crywolf: "Crywolf", Doppelganger: "Doppelganger",
    "Imperial Guardian": "ImperialGuardian",
  };
  return rows.flatMap(row => {
    const name = (Object.keys(eventIds) as (keyof typeof eventIds)[]).find(event => eventIds[event] === row.id);
    return name ? [{ ...row, name, liveKey: keyedEvents[name] ?? row.id }] : [];
  });
}
