import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { WHATSAPP_GROUP_URL } from "../_components/releaseNotes";

export default async function MobilePage() {
  const language = await getLanguage();
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return (
    <section className="panel mobile-landing">
      <Image src="/img/mekka-mu-online-classica.png" alt="Mekka MU Online" width={264} height={176} priority />
      <h1>{t("Mobile em breve", "Mobile coming soon", "Versión móvil próximamente")}</h1>
      <p>{t("A versão mobile do Mekka MU está no forno. Por enquanto, o jogo abre no navegador do computador.", "The mobile version of Mekka MU is in development. For now, play in a desktop browser.", "La versión móvil de Mekka MU está en desarrollo. Por ahora, puedes jugar desde el navegador del ordenador.")}</p>
      <div className="actions">
        <Link className="gold-button" href="/">{t("Voltar ao portal", "Back to the portal", "Volver al portal")}</Link>
        <Link href="/events">{t("Ver eventos", "See events", "Ver eventos")}</Link>
        <a className="whatsapp-button" href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">
          {t("Grupo do WhatsApp", "WhatsApp group", "Grupo de WhatsApp")}
        </a>
      </div>
    </section>
  );
}
