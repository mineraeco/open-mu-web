import { publicPageMetadata } from "@/lib/seo";
import { getLanguage } from "@/lib/serverLanguage";
import { KillBoardPage } from "../killBoard";

export function generateMetadata() {
  return publicPageMetadata("/ranking/bosses");
}

export default async function BossRanking({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  const [query, language] = await Promise.all([searchParams, getLanguage()]);
  return <KillBoardPage board="boss" language={language} weekly={query.period === "week"} />;
}
