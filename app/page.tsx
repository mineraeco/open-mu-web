import Image from "next/image";
import Link from "next/link";
import { copy, locale } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { experienceRate } from "@/lib/serverFacts";
import { RefreshServerData } from "./_components/refreshServerData";

export default async function Home() {
  const [language, xp] = await Promise.all([getLanguage(), experienceRate().catch(() => null)]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return (
    <>
      <RefreshServerData />
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t("Season 6 · Episódio 3", "Season 6 · Episode 3", "Season 6 · Episodio 3")}</p>
          <h1>{t("Jogue MU Online agora mesmo direto no navegador", "Play MU Online right now in your browser", "Juega MU Online ahora mismo en tu navegador")}</h1>
          <p>{t("Sem download ou instalação. Crie sua conta e ganhe sete dias de VIP Bronze.", "No download or installation. Create an account and get seven days of Bronze VIP.", "Sin descargas ni instalación. Crea una cuenta y recibe siete días de VIP Bronce.")}</p>
          <div className="actions">
            <a className="gold-button hero-play" href="/game"><span className="hero-play-icon" aria-hidden="true">▶</span>{t("Jogar agora", "Play now", "Jugar ahora")}</a>
            <Link href="/login">{t("Entrar", "Sign in", "Iniciar sesión")}</Link>
          </div>
        </div>
        <Image className="hero-brand" src="/img/mekka-mu-online-classica.png" alt="Mekka MU Online" width={1536} height={1024} priority />
      </div>
      <ul className="server-strip" aria-label={t("Destaques do servidor", "Server highlights", "Información del servidor")}>
        {xp !== null && <li>EXP {new Intl.NumberFormat(locale[language]).format(xp)}×</li>}
        <li>{t("Sem download", "No download", "Sin descargas")}</li>
        <li><Link href="/vip">{t("7 dias de VIP grátis", "7 days of free VIP", "7 días de VIP gratis")}</Link></li>
        <li>{t("Somente navegador", "Browser only", "Solo navegador")}</li>
        <li>{t("Celular em breve", "Mobile coming soon", "Móvil próximamente")}</li>
      </ul>
    </>
  );
}
