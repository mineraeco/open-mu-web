import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { GameLink } from "@/app/_components/gameLink";
import { copy } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { resetAllowanceNote, vipPlans } from "@/lib/vipPlans";

export function generateMetadata() {
  return publicPageMetadata("/info");
}

export default async function Info() {
  const language = await getLanguage();
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const commands = [
    ["/resetinfo", t("Exibe os requisitos do próximo reset.", "Shows the next reset requirements.", "Muestra los requisitos del próximo reset.")],
    ["/reset", t("Reseta o personagem quando ele atende aos requisitos.", "Resets your character when eligible.", "Reinicia el personaje al cumplir los requisitos.")],
    ["/resetmaster", t("Devolve os pontos Master para redistribuição (VIP).", "Refunds Master points for redistribution (VIP).", "Devuelve los puntos Master para redistribuirlos (VIP).")],
    ["/resetstats", t("Devolve os pontos de atributos para redistribuição (Ouro).", "Refunds stat points for redistribution (Gold).", "Devuelve los puntos de atributos para redistribuirlos (Oro).")],
    ["/add str 100", t("Adiciona 100 pontos em Força.", "Adds 100 points to Strength.", "Añade 100 puntos a Fuerza.")],
    ["/add agi 100", t("Adiciona 100 pontos em Agilidade.", "Adds 100 points to Agility.", "Añade 100 puntos a Agilidad.")],
    ["/add vit 100", t("Adiciona 100 pontos em Vitalidade.", "Adds 100 points to Vitality.", "Añade 100 puntos a Vitalidad.")],
    ["/add ene 100", t("Adiciona 100 pontos em Energia.", "Adds 100 points to Energy.", "Añade 100 puntos a Energía.")],
    ["/add cmd 100", t("Adiciona 100 pontos em Comando para Dark Lord.", "Adds 100 points to Command for Dark Lord.", "Añade 100 puntos a Comando para Dark Lord.")],
  ];
  const rewards = [[t("1 a 100", "1 to 100", "1 a 100"),500],[t("101 a 200", "101 to 200", "101 a 200"),300],[t("201 a 500", "201 to 500", "201 a 500"),100],[t("501 em diante", "501 and up", "501 en adelante"),0]];
  return (
    <div className="portal-stack">
      <section className="panel page-intro">
        <div><h1>{t("Informações do servidor", "Server information", "Información del servidor")}</h1><p>Season 6</p></div>
        <div className="actions"><GameLink>{t("Jogar", "Play", "Jugar")}</GameLink><Link href="/vip">{t("Planos VIP", "VIP plans", "Planes VIP")}</Link></div>
      </section>
      <div className="info-grid">
        <section className="panel" aria-labelledby="vip-title">
          <h2 id="vip-title">{t("Nível para reset por plano", "Reset level by plan", "Nivel de reset por plan")}</h2>
          <table className="ranking-table">
            <thead><tr><th>{t("Plano", "Plan", "Plan")}</th><th>{t("Nível mínimo", "Minimum level", "Nivel mínimo")}</th><th>WCoin / reset</th><th>{t("WCoin por dia", "WCoin per day", "WCoin por día")}</th></tr></thead>
            <tbody>{vipPlans(language).map(plan => <tr key={plan.name}><th scope="row">{plan.name}</th><td>{plan.reset}</td><td>{plan.coins}</td><td>{plan.cap}</td></tr>)}</tbody>
          </table>
          <p className="reset-allowance-note">{resetAllowanceNote(language)}</p>
        </section>
        <section className="panel" aria-labelledby="reset-title">
          <h2 id="reset-title">{t("Recompensas por reset", "Reset rewards", "Recompensas por reset")}</h2>
          <table className="ranking-table">
            <thead><tr><th>Reset</th><th>{t("Pontos ganhos", "Points earned", "Puntos ganados")}</th></tr></thead>
            <tbody>{rewards.map(([range, points]) => <tr key={range}><th scope="row">{range}</th><td>{points}</td></tr>)}</tbody>
          </table>
          <p>{t("Custo: número do reset × 1.000.000 Zen.", "Cost: reset number × 1,000,000 Zen.", "Costo: número de reset × 1.000.000 Zen.")}</p>
        </section>
      </div>
      <section className="panel" aria-labelledby="weekly-title">
        <h2 id="weekly-title">{t("Recompensa semanal", "Weekly reward", "Recompensa semanal")}</h2>
        <p>{t("Acumule 24 horas online na mesma semana para resgatar 200 WCoin por conta. A semana começa na segunda-feira, à meia-noite de Brasília.",
          "Spend 24 hours online in the same week to claim 200 WCoin per account. The week starts on Monday at midnight, Brasília time.",
          "Acumula 24 horas en línea en la misma semana para recibir 200 WCoin por cuenta. La semana comienza el lunes a medianoche, hora de Brasilia.")}</p>
      </section>
      <section className="panel" aria-labelledby="commands-title">
        <h2 id="commands-title">{t("Comandos no chat", "Chat commands", "Comandos del chat")}</h2>
        <p>{t("Nos comandos de atributos, troque 100 pela quantidade de pontos que deseja distribuir.", "Replace 100 with the number of stat points you want to spend.", "Cambia 100 por la cantidad de puntos que quieres distribuir.")}</p>
        <dl className="command-list">{commands.map(([command, description]) => <div key={command}><dt><code>{command}</code></dt><dd>{description}</dd></div>)}</dl>
      </section>
    </div>
  );
}
