import Link from "next/link";
import { copy, localizedPath, type Language } from "@/lib/language";

const boards = [
  ["/ranking", "Personagens", "Characters", "Personajes"],
  ["/ranking/cp", "CP", "CP", "CP"],
  ["/ranking/guilds", "Guilds", "Guilds", "Guilds"],
  ["/ranking/pk", "PK", "PK", "PK"],
  ["/ranking/bosses", "Bosses", "Bosses", "Jefes"],
] as const;

export function RankingNav({ language, current }: { language: Language; current: (typeof boards)[number][0] }) {
  return (
    <nav className="class-filters" aria-label="Ranking">
      {boards.map(([path, pt, en, es]) => (
        <Link key={path} href={localizedPath(path, language)} aria-current={path === current ? "true" : undefined}>{copy(language, pt, en, es)}</Link>
      ))}
    </nav>
  );
}
