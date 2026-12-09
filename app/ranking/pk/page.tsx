import { publicPageMetadata } from "@/lib/seo";
import { getLanguage } from "@/lib/serverLanguage";
import { KillBoardPage } from "../killBoard";

export function generateMetadata() {
  return publicPageMetadata("/ranking/pk");
}

export default async function PkRanking({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  const [query, language] = await Promise.all([searchParams, getLanguage()]);
  return <KillBoardPage board="pk" language={language} weekly={query.period === "week"} />;
}
