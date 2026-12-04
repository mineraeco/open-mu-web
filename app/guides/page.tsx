import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { copy, localizedPath } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { guideArticles } from "./articles";

export function generateMetadata() {
  return publicPageMetadata("/guides");
}

export default async function GuidesPage() {
  const language = await getLanguage();
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return (
    <section className="panel portal-stack">
      <h1>{t("Guias do Mekka MU", "Mekka MU guides", "Guías de Mekka MU")}</h1>
      <ul className="guide-list">
        {guideArticles(language).map(guide => <li key={guide.slug}>
          <Link href={localizedPath(`/guides/${guide.slug}`, language)}><h2>{guide.title}</h2><p>{guide.summary}</p></Link>
        </li>)}
      </ul>
    </section>
  );
}
