import Image from "next/image";
import Link from "next/link";
import { copy, type Language } from "@/lib/language";
import { ServerClock } from "../serverClock";
import { LanguagePicker } from "../portalLanguage";

export default function Navbar({ language, zone }: { language: Language; zone: string | null }) {
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return (
    <header className="site-header">
      <div className="site-width header-row">
        <Link href="/" aria-label={t("Mekka MU Online, início", "Mekka MU Online, home", "Mekka MU Online, inicio")}>
          <Image src="/img/mekka-mu-online-classica.png" alt="Mekka MU Online" width={114} height={76} priority />
        </Link>
        <nav aria-label={t("Menu principal", "Main menu", "Menú principal")}>
          <Link href="/info">{t("Servidor", "Server", "Servidor")}</Link>
          <Link href="/events">{t("Eventos", "Events", "Eventos")}</Link>
          <Link href="/ranking">Ranking</Link>
          <Link href="/vip">VIP</Link>
          <Link href="/guides">{t("Guias", "Guides", "Guías")}</Link>
          <Link href="/account">{t("Minha conta", "My account", "Mi cuenta")}</Link>
          {zone && <ServerClock zone={zone} initialTime={Date.now()} label={t("Hora do servidor", "Server time", "Hora del servidor")} />}
          <LanguagePicker language={language} />
          <a href="/game" className="gold-button">{t("Jogar", "Play", "Jugar")}</a>
        </nav>
      </div>
    </header>
  );
}
