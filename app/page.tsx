import { publicPageMetadata, siteUrl } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { GameLink } from "@/app/_components/gameLink";
import { copy, localizedPath, locale } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { experienceRate } from "@/lib/serverFacts";
import { DesktopPlatforms } from "./_components/desktopPlatforms";
import { RefreshServerData } from "./_components/refreshServerData";
import { WHATSAPP_GROUP_URL } from "./_components/releaseNotes";
import { NewEvents } from "./_components/newEvents";

export function generateMetadata() {
  return publicPageMetadata("/");
}

export default async function Home() {
  const [language, xp] = await Promise.all([getLanguage(), experienceRate().catch(() => null)]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Mekka MU Online",
          url: siteUrl,
        }).replace(/</g, "\\u003c"),
      }} />
      <RefreshServerData />
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t("Season 6 · Episódio 3", "Season 6 · Episode 3", "Season 6 · Episodio 3")}</p>
          <h1>{t("Jogue MU Online agora mesmo direto no navegador", "Play MU Online right now in your browser", "Juega MU Online ahora mismo en tu navegador")}</h1>
          <p>{t("Sem download ou instalação. Crie sua conta e ganhe sete dias de VIP Bronze.", "No download or installation. Create an account and get seven days of Bronze VIP.", "Sin descargas ni instalación. Crea una cuenta y recibe siete días de VIP Bronce.")}</p>
          <div className="actions">
            <GameLink className="gold-button hero-play"><span className="hero-play-icon" aria-hidden="true">▶</span>{t("Jogar agora", "Play now", "Jugar ahora")}</GameLink>
            <Link href="/login">{t("Entrar", "Sign in", "Iniciar sesión")}</Link>
            <a className="whatsapp-button" href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">
              {t("Grupo do WhatsApp", "WhatsApp group", "Grupo de WhatsApp")}
            </a>
          </div>
        </div>
        <Image className="hero-brand" src="/img/mekka-mu-online-classica.png" alt="Mekka MU Online" width={1536} height={1024} priority />
      </div>
      <ul className="server-features" aria-label={t("Destaques do servidor", "Server highlights", "Información del servidor")}>
        <li className="browser-feature">
          <strong>{t("Direto no navegador", "Play in your browser", "Juega en tu navegador")}</strong>
          <p>{t("Sem download. Celular em breve.", "No download. Mobile coming soon.", "Sin descargas. Móvil próximamente.")}</p>
          <DesktopPlatforms />
        </li>
        <li>
          <strong>{t("Sem pay-to-win", "No pay-to-win", "Sin pay-to-win")}</strong>
          <p>{t("Você só ganha WCoin jogando.", "Earn WCoin only by playing.", "Gana WCoin solo jugando.")}</p>
        </li>
        <li>
          <strong><Link href={localizedPath("/vip", language)}>{t("7 dias de VIP grátis", "7 days of free VIP", "7 días de VIP gratis")}</Link></strong>
          <p>{t("VIP Bronze para novas contas.", "Bronze VIP for new accounts.", "VIP Bronce para cuentas nuevas.")}</p>
        </li>
        {xp !== null && <li>
          <strong>EXP {new Intl.NumberFormat(locale[language]).format(xp)}×</strong>
          <p>{t("Taxa de experiência do servidor.", "Server experience rate.", "Tasa de experiencia del servidor.")}</p>
        </li>}
      </ul>
      <NewEvents language={language} />
    </>
  );
}
