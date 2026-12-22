import { publicPageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { copy, localizedPath } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";

export function generateMetadata() {
  return publicPageMetadata("/balance");
}

/** Placeholder for the class balance notes (owner, 22 December 2026: "Balanceamento (em breve)"). */
export default async function BalancePage() {
  const language = await getLanguage();
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return (
    <section className="soon-page">
      <Image src="/img/game/coliseu-4-rodada.jpg" alt="" fill sizes="100vw" className="soon-art" />
      <div className="soon-copy">
        <p className="home-hero-tag">{t("Em breve", "Coming soon", "Próximamente")}</p>
        <h1>{t("Balanceamento", "Balance", "Balance")}</h1>
        <p>{t("Estamos medindo o dano, a defesa e o PvP de cada classe com os jogadores do beta. Aqui vão sair os números de cada classe e o que mudou em cada ajuste.", "We are measuring each class's damage, defense and PvP with the beta players. Each class's numbers and what changed in each adjustment will be published here.", "Estamos midiendo el daño, la defensa y el PvP de cada clase con los jugadores de la beta. Aquí se publicarán los números de cada clase y lo que cambió en cada ajuste.")}</p>
        <p>{t("Enquanto isso, mostre do que a sua classe é capaz no Coliseu.", "Meanwhile, show what your class can do in the Coliseum.", "Mientras tanto, muestra de qué es capaz tu clase en el Coliseo.")}</p>
        <div className="actions">
          <Link className="gold-button" href={localizedPath("/guides/coliseu", language)}>{t("Como jogar o Coliseu", "How to play the Coliseum", "Cómo jugar el Coliseo")}</Link>
          <Link className="outline-button" href={localizedPath("/ranking/coliseum", language)}>{t("Ranking do Coliseu", "Coliseum ranking", "Ranking del Coliseo")}</Link>
        </div>
      </div>
    </section>
  );
}
