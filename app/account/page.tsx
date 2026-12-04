import { privatePageMetadata } from "@/lib/seo";
import Link from "next/link";
import { GameLink } from "@/app/_components/gameLink";
import Image from "next/image";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { getAccountOverview } from "@/lib/accountOverview";
import { copy, locale } from "@/lib/language";
import { resetAllowanceNote, vipPlans } from "@/lib/vipPlans";
import { getLanguage } from "@/lib/serverLanguage";
import { authOptions } from "@/lib/auth";
import { getImage } from "@/app/_utils/characterAvatarReturn";
import defaultAvatar from "@/public/img/avatars/avatar.jpg";
import SignOutButton from "./signOutButton";

export const metadata = privatePageMetadata;


export default async function AccountPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user.id) redirect("/login");

  const [language, overview] = await Promise.all([getLanguage(), getAccountOverview(session.user.id).catch(() => undefined)]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const plans = vipPlans(language);
  const formatNumber = new Intl.NumberFormat(locale[language]);
  if (overview === null) redirect("/login");

  return (
    <div className="portal-stack">
      <section className="panel page-intro">
        <div>
          <h1>{t("Minha conta", "My account", "Mi cuenta")}</h1>
          <p>{t("Conectado como", "Signed in as", "Conectado como")} <strong>{session.user.username}</strong></p>
        </div>
        <div className="actions"><GameLink>{t("Jogar", "Play", "Jugar")}</GameLink><SignOutButton /></div>
      </section>

      {overview ? (
        <>
          <dl className="balance-grid" aria-label={t("Plano e saldos da conta", "Account plan and balance", "Plan y saldo de la cuenta")}>
            <div><dt>Plano VIP</dt><dd>{plans[overview.account.vip]?.name ?? t("Indisponível", "Unavailable", "No disponible")}</dd>
              {overview.account.vip === 0 && <dd className="balance-action"><Link className="gold-button" href="/vip">{t("Tornar-se VIP", "Become VIP", "Hazte VIP")}</Link></dd>}
            </div>
            {plans[overview.account.vip] && <div><dt>WCoin / reset</dt><dd>{plans[overview.account.vip].coins} · {t("Máximo diário", "Daily cap", "Máximo diario")} {plans[overview.account.vip].cap}</dd><dd className="reset-allowance-note">{resetAllowanceNote(language)}</dd></div>}
            <div><dt>WCoin C</dt><dd>{formatNumber.format(overview.account.wcoinC)}</dd></div>
          </dl>
          <section className="panel" aria-labelledby="characters-title">
            <h2 id="characters-title">{t("Meus personagens", "My characters", "Mis personajes")}</h2>
            {overview.characters.length === 0 ? <p>{t("Você ainda não tem personagens. Crie o primeiro no jogo.", "You have no characters yet. Create one in the game.", "Aún no tienes personajes. Crea uno en el juego.")}</p> :
              <ul className="character-grid">
                {overview.characters.map(character => (
                  <li key={character.id} className="character-card">
                    <div className="character-card-heading">
                      <Image
                        alt=""
                        src={getImage(character.classId ?? "") ?? defaultAvatar}
                        width={72}
                        height={72}
                        className="character-portrait"
                      />
                      <div>
                        <h3>{character.name}</h3>
                        {character.className && <p>{character.className}</p>}
                      </div>
                    </div>
                    <dl className="character-stats">
                      <div><dt>{t("Nível", "Level", "Nivel")}</dt><dd>{formatNumber.format(character.level)}</dd></div>
                      <div><dt>Master</dt><dd>{formatNumber.format(character.master)}</dd></div>
                      <div><dt>Resets</dt><dd>{formatNumber.format(character.resets)}</dd></div>
                    </dl>
                    <dl className="character-stats character-ranks">
                      <div><dt>{t("Ranking geral", "Overall rank", "Ranking general")}</dt><dd>{character.overall === null ? "—" : `#${formatNumber.format(character.overall)}`}</dd></div>
                      <div><dt>{t("Ranking da classe", "Class rank", "Ranking de clase")}</dt><dd>{character.classRank === null ? "—" : `#${formatNumber.format(character.classRank)}`}</dd></div>
                    </dl>
                  </li>
                ))}
              </ul>}
          </section>
        </>
      ) : <p className="panel" role="status">{t("Os dados da conta estão temporariamente indisponíveis.", "Account data is temporarily unavailable.", "Los datos de la cuenta no están disponibles temporalmente.")}</p>}
    </div>
  );
}
