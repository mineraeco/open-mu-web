import { publicPageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { copy, localizedPath } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { guideArticles, type GuideCategory } from "./articles";

export function generateMetadata() {
  return publicPageMetadata("/guides");
}

/** The guides, grouped by what the player is looking for; the ones with screenshots lead (owner, 22 December 2026). */
export default async function GuidesPage() {
  const language = await getLanguage();
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const guides = guideArticles(language);
  const groups: { id: GuideCategory; title: string; text: string }[] = [
    { id: "eventos", title: t("Eventos e diversão", "Events and fun", "Eventos y diversión"), text: t("Arena, torre, apostas e guerra de facções.", "Arena, tower, bets and the faction war.", "Arena, torre, apuestas y guerra de facciones.") },
    { id: "sistemas", title: t("Sistemas do Mekka MU", "Mekka MU systems", "Sistemas de Mekka MU"), text: t("O que deixa o dia a dia mais rápido e bonito.", "What makes everyday play faster and better looking.", "Lo que hace el día a día más rápido y bonito.") },
    { id: "evolucao", title: t("Evolução do personagem", "Character progression", "Progreso del personaje"), text: t("Do primeiro nível à terceira classe.", "From the first level to the third class.", "Del primer nivel a la tercera clase.") },
  ];
  return (
    <div className="guides-page">
      <header className="guides-head">
        <h1>{t("Guias do Mekka MU", "Mekka MU guides", "Guías de Mekka MU")}</h1>
        <p>{t("Tudo o que o servidor tem de diferente, explicado passo a passo, com coordenadas e prints do jogo.", "Everything the server does differently, explained step by step, with coordinates and game screenshots.", "Todo lo que el servidor tiene de distinto, explicado paso a paso, con coordenadas y capturas del juego.")}</p>
        <nav aria-label={t("Categorias", "Categories", "Categorías")} className="guides-jump">
          {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}
        </nav>
      </header>
      {groups.map(group => {
        const list = guides.filter(guide => guide.category === group.id);
        const pictured = list.filter(guide => guide.images.length > 0);
        const plain = list.filter(guide => guide.images.length === 0);
        return <section key={group.id} id={group.id} className="guides-group" aria-labelledby={`${group.id}-title`}>
          <div className="guides-group-head">
            <h2 id={`${group.id}-title`}>{group.title}</h2>
            <p>{group.text}</p>
          </div>
          {pictured.length > 0 && <ul className="guide-cards">
            {pictured.map(guide => <li key={guide.slug}>
              <Link href={localizedPath(`/guides/${guide.slug}`, language)}>
                <Image src={guide.images[0]} alt="" width={640} height={360} sizes="(max-width: 52rem) 100vw, 22rem" />
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
              </Link>
            </li>)}
          </ul>}
          {plain.length > 0 && <ul className="guide-list">
            {plain.map(guide => <li key={guide.slug}>
              <Link href={localizedPath(`/guides/${guide.slug}`, language)}><h3>{guide.title}</h3><p>{guide.summary}</p></Link>
            </li>)}
          </ul>}
        </section>;
      })}
    </div>
  );
}
