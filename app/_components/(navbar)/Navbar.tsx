import Image from "next/image";
import Link from "next/link";
import { copy, localizedPath, type Language } from "@/lib/language";
import { MobileNavigation } from "./MobileNavigation";
import { GameLink } from "../gameLink";
import { ServerClock } from "../serverClock";
import { LanguagePicker } from "../portalLanguage";

export default function Navbar({ language, zone }: { language: Language; zone: string | null }) {
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return (
    <header className="site-header">
      <div className="site-width header-row">
        <Link href={localizedPath("/", language)} aria-label={t("Mekka MU Online, início", "Mekka MU Online, home", "Mekka MU Online, inicio")}>
          <Image src="/img/mekka-mu-online-classica.png" alt="Mekka MU Online" width={114} height={76} priority />
        </Link>
        <MobileNavigation label={t("Menu principal", "Main menu", "Menú principal")}
          menu={t("Abrir menu", "Open menu", "Abrir menú")} close={t("Fechar menu", "Close menu", "Cerrar menú")}>
          <Link href={localizedPath("/info", language)}>{t("Servidor", "Server", "Servidor")}</Link>
          <Link href={localizedPath("/events", language)}>{t("Eventos", "Events", "Eventos")}</Link>
          <Link href={localizedPath("/ranking", language)}>Ranking</Link>
          <Link href={localizedPath("/vip", language)}>VIP</Link>
          <Link href={localizedPath("/guides", language)}>{t("Guias", "Guides", "Guías")}</Link>
          <Link href={localizedPath("/drops", language)}>Drops</Link>
          <Link href={localizedPath("/balance", language)}>{t("Balanceamento", "Balance", "Balance")} <small className="nav-soon">{t("em breve", "soon", "pronto")}</small></Link>
          <Link href="/account">{t("Minha conta", "My account", "Mi cuenta")}</Link>
          {zone && <ServerClock zone={zone} initialTime={Date.now()} label={t("Hora do servidor", "Server time", "Hora del servidor")} />}
          <LanguagePicker language={language} />
        </MobileNavigation>
        <div className="header-play"><GameLink>{t("Jogar", "Play", "Jugar")}</GameLink></div>
      </div>
    </header>
  );
}
