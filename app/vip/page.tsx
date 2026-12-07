import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { GameLink } from "@/app/_components/gameLink";
import { copy } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { offlineLevelingLabel, resetAllowanceNote, vipPlans } from "@/lib/vipPlans";

export function generateMetadata() {
  return publicPageMetadata("/vip");
}

export default async function VipPage() {
  const language = await getLanguage();
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return (
    <div className="portal-stack">
      <section className="panel page-intro">
        <div>
          <h1>{t("Planos VIP", "VIP plans", "Planes VIP")}</h1>
          <p>{t("Contas novas começam com sete dias de VIP Bronze grátis. O plano vale para todos os personagens da conta.", "New accounts start with seven free days of Bronze VIP. The plan applies to all characters on the account.", "Las cuentas nuevas reciben siete días de VIP Bronce gratis. El plan se aplica a todos los personajes de la cuenta.")}</p>
        </div>
        <Link className="gold-button" href="/register">{t("Criar conta", "Create account", "Crear cuenta")}</Link>
      </section>
      <section className="panel table-scroll">
        <table className="ranking-table">
          <thead><tr><th>{t("Plano", "Plan", "Plan")}</th><th>{t("Bônus de XP", "XP bonus", "Bono de EXP")}</th><th>{t("Nível do reset", "Reset level", "Nivel de reset")}</th><th>{t("Recompensas diárias por tempo online", "Daily playtime rewards", "Recompensas diarias por tiempo en línea")}</th><th> /resetmaster </th><th> /resetstats </th><th>{t("Upar offline (/offlevel)", "Offline leveling (/offlevel)", "Subir offline (/offlevel)")}</th><th>WCoin / reset</th><th>{t("WCoin por dia", "WCoin per day", "WCoin por día")}</th></tr></thead>
          <tbody>{vipPlans(language).map(plan => <tr key={plan.name}><th scope="row">{plan.name}</th><td>{plan.xp}</td><td>{plan.reset}</td><td>{plan.dailyRewards}×</td><td>{plan.master ? t("Sim","Yes","Sí") : "—"}</td><td>{plan.stats ? t("Sim","Yes","Sí") : "—"}</td><td>{offlineLevelingLabel(language, plan.offlineHours)}</td><td>{plan.coins}</td><td>{plan.cap}</td></tr>)}</tbody>
        </table>
        <p className="reset-allowance-note">{resetAllowanceNote(language)}</p>
        <p>{t("O tempo de upar offline é somado em toda a conta e recomeça à meia-noite de São Paulo. Quando acaba, o personagem sai do jogo.", "Offline leveling time counts across your account and starts over at midnight in São Paulo. When it runs out, the character leaves the game.", "El tiempo de subir offline se suma en toda la cuenta y se reinicia a medianoche en São Paulo. Cuando se agota, el personaje sale del juego.")}</p>
        <p>{t("Para contratar um passe, entre no jogo e abra os planos VIP pelo retrato do personagem.", "To buy a pass, sign in to the game and open VIP plans from your character portrait.", "Para contratar un pase, entra al juego y abre los planes VIP desde el retrato del personaje.")}</p>
        <div className="actions"><GameLink>{t("Abrir o jogo", "Open the game", "Abrir el juego")}</GameLink></div>
        <p>{t("O VIP Bronze de boas-vindas conta a partir do cadastro. Os passes pagos duram 30 dias. Veja o plano ativo em Minha conta.", "The welcome VIP starts at registration. Paid passes last 30 days. See your active plan in My account.", "El VIP de bienvenida empieza al registrarte. Los pases pagados duran 30 días. Consulta tu plan activo en Mi cuenta.")}</p>
      </section>
    </div>
  );
}
