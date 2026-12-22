import Link from "next/link";
import { copy, localizedPath, locale, type Language } from "@/lib/language";

type T = (pt: string, en: string, es: string) => string;
const translator = (language: Language): T => (pt, en, es) => copy(language, pt, en, es);

/** What the server has, for someone deciding where to play (owner, 22 December 2026: a site that sells). */
export function FeatureGrid({ language }: { language: Language }) {
  const t = translator(language);
  const features = [
    { icon: "⌖", name: t("Spots com rota automática", "Spots with auto-route", "Spots con ruta automática"), guide: null,
      text: t("Escolha o mapa, veja os spots do servidor com nível e monstros e clique em Ir: o personagem anda sozinho até lá.", "Pick a map, see the server's spots with level and monsters and click Go: your character walks there by itself.", "Elige el mapa, mira los spots del servidor con nivel y monstruos y pulsa Ir: el personaje camina solo hasta allí.") },
    { icon: "★", name: t("Conquistas e títulos", "Achievements and titles", "Logros y títulos"), guide: "conquistas",
      text: t("Cada monstro, chefe e evento tem 3 estrelas com joias e WCoin. Os títulos dão bônus de ataque, defesa, vida, XP e Zen, e todos se somam.", "Every monster, boss and event has 3 stars with jewels and WCoin. Titles give attack, defense, life, XP and Zen, and they all add up.", "Cada monstruo, jefe y evento tiene 3 estrellas con joyas y WCoin. Los títulos dan ataque, defensa, vida, XP y Zen, y se suman.") },
    { icon: "⚔", name: t("Coliseu com apostas", "Coliseum with bets", "Coliseo con apuestas"), guide: "coliseu",
      text: t("Desafie outro jogador numa luta melhor de 3 valendo WCoin. O público assiste ao vivo e aposta em quem vai ganhar.", "Challenge another player to a best-of-3 fight for WCoin. Spectators watch live and bet on the winner.", "Desafía a otro jugador a una pelea al mejor de 3 por WCoin. El público mira en vivo y apuesta por el ganador.") },
    { icon: "♜", name: t("Torre Infinita", "Infinite Tower", "Torre Infinita"), guide: "torre-infinita",
      text: t("Suba sozinho ou em party, com boss a cada 10 andares, salas com armadilhas e prêmios até a asa de terceiro nível.", "Climb alone or in a party, with a boss every 10 floors, trap rooms and prizes up to a third-tier wing.", "Sube solo o en grupo, con un jefe cada 10 pisos, salas con trampas y premios hasta alas de tercer nivel.") },
    { icon: "🎰", name: t("Cassino do Moss", "Moss's casino", "Casino de Moss"), guide: "cassino",
      text: t("Gire a roleta em Elbeland e leve joias, pacotes e itens Excellent. Armas sempre com habilidade.", "Spin the wheel in Elbeland for jewels, bundles and Excellent items. Weapons always come with their skill.", "Gira la ruleta en Elbeland por joyas, paquetes e ítems Excellent. Las armas siempre con habilidad.") },
    { icon: "🦁", name: t("Jogo do Bicho", "Jogo do Bicho", "Jogo do Bicho"), guide: "jogo-do-bicho",
      text: t("Aposte WCoin num dos 25 bichos com o Bicheiro de Lorencia. Quatro sorteios por dia e o bicho certo paga 15 vezes.", "Bet WCoin on one of 25 animals with the Bicheiro in Lorencia. Four draws a day and the right animal pays 15 times.", "Apuesta WCoin a uno de los 25 animales con el Bicheiro de Lorencia. Cuatro sorteos al día y el animal correcto paga 15 veces.") },
    { icon: "⚑", name: t("Guerra de Gens", "Gens war", "Guerra de Gens"), guide: null,
      text: t("Duprian contra Vanert em Vulcanus. A gens que fizer mais pontos na semana ganha bônus de experiência para todos os membros.", "Duprian against Vanert in Vulcanus. The gens with the most points of the week gets an experience bonus for all its members.", "Duprian contra Vanert en Vulcanus. La gens con más puntos de la semana gana bonus de experiencia para todos sus miembros.") },
    { icon: "🐍", name: t("Medusa e chefes", "Medusa and bosses", "Medusa y jefes"), guide: null,
      text: t("Kundun, Erohim, Selupan, Medusa e mais. O drop vai para quem deu mais dano e o ranking semanal mostra quem manda.", "Kundun, Erohim, Selupan, Medusa and more. The drop goes to the top damage and the weekly ranking shows who rules.", "Kundun, Erohim, Selupan, Medusa y más. El drop va a quien hizo más daño y el ranking semanal muestra quién manda.") },
    { icon: "🎨", name: t("Skins de cor", "Colour skins", "Skins de color"), guide: null,
      text: t("Pinte asa, capa, armadura e armas com as cores que você comprar. Só visual: não dá atributo nenhum.", "Paint wings, cape, armour and weapons with the colours you buy. Looks only: no attributes at all.", "Pinta alas, capa, armadura y armas con los colores que compres. Solo visual: no da atributos.") },
    { icon: "💎", name: t("Recompensas por jogar", "Rewards for playing", "Recompensas por jugar"), guide: null,
      text: t("Joias a cada 30 min, 1 h, 2 h e 4 h online, WCoin toda semana e presentes nos primeiros dias da conta.", "Jewels at 30 min, 1 h, 2 h and 4 h online, WCoin every week and gifts in the account's first days.", "Joyas a los 30 min, 1 h, 2 h y 4 h en línea, WCoin cada semana y regalos en los primeros días de la cuenta.") },
    { icon: "🗄", name: t("Baú com abas", "Vault with tabs", "Baúl con pestañas"), guide: null,
      text: t("Até 5 baús por conta, botão para guardar joias, agrupar pacotes e organizar tudo num clique.", "Up to 5 vaults per account, buttons to store jewels, group bundles and tidy everything in one click.", "Hasta 5 baúles por cuenta, botones para guardar joyas, agrupar paquetes y ordenar todo en un clic.") },
    { icon: "🎄", name: "Santa Village", guide: "santa-village",
      text: t("30 WCoin por dia com o Papai Noel e buffs de 30 minutos dos Little Santas.", "30 WCoin a day from Santa Claus and 30-minute buffs from the Little Santas.", "30 WCoin al día con Papá Noel y buffs de 30 minutos de los Little Santas.") },
  ];
  return (
    <section className="panel home-section" aria-labelledby="features-title">
      <p className="section-kicker">{t("O que você encontra", "What you will find", "Lo que encontrarás")}</p>
      <h2 id="features-title">{t("Muito mais que um MU clássico", "Much more than a classic MU", "Mucho más que un MU clásico")}</h2>
      <ul className="feature-grid">
        {features.map(feature => <li key={feature.name}>
          <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
          <h3>{feature.name}</h3>
          <p>{feature.text}</p>
          {feature.guide && <Link href={localizedPath(`/guides/${feature.guide}`, language)}>{t("Saiba mais →", "Learn more →", "Saber más →")}</Link>}
        </li>)}
      </ul>
    </section>
  );
}

/** Where to find the NPCs of the server's features, with their coordinates (owner, 22 December 2026). */
export function NpcMap({ language }: { language: Language }) {
  const t = translator(language);
  const npcs = [
    [t("Bicheiro", "Bicheiro", "Bicheiro"), "Lorencia", "122, 123", t("Jogo do Bicho, no bar", "Jogo do Bicho, in the bar", "Jogo do Bicho, en el bar")],
    [t("Emissário do Clã Bancário", "Banking Clan Emissary", "Emisario del Clan Bancario"), "Lorencia", "131, 139", t("Empréstimo de WCoin", "WCoin loans", "Préstamos de WCoin")],
    [t("Guardião da Torre", "Tower Keeper", "Guardián de la Torre"), "Lorencia", "140, 140", t("Torre Infinita, solo e party", "Infinite Tower, solo and party", "Torre Infinita, solo y grupo")],
    ["Lahap", "Lorencia", "150, 144", t("Pacotes de joias e Agrupar joias", "Jewel bundles and Group jewels", "Paquetes de joyas y Agrupar joyas")],
    ["Baz", "Lorencia", "147, 145", t("Baú com abas", "Vault with tabs", "Baúl con pestañas")],
    ["Gens Duprian", "Lorencia", "144, 127", t("Entrar na gens Duprian", "Join the Duprian gens", "Unirse a la gens Duprian")],
    ["Gens Vanert", "Noria", "167, 100", t("Entrar na gens Vanert", "Join the Vanert gens", "Unirse a la gens Vanert")],
    ["Moss The Merchant", "Elbeland", "22, 225", t("Cassino do Moss", "Moss's casino", "Casino de Moss")],
    ["Charon", "Noria", "171, 105", "Devil Square"],
    [t("Mensageiro do Arcanjo", "Messenger of Archangel", "Mensajero del Arcángel"), "Devias", "209, 30", "Blood Castle"],
    ["Chaos Goblin", "Noria", "180, 103", t("Máquina do Caos", "Chaos Machine", "Máquina del Caos")],
    ["Santa Claus", "Santa Village", "213, 25", t("WCoin diário e buffs", "Daily WCoin and buffs", "WCoin diario y buffs")],
    ["Medusa", t("Pântano da Calma", "Swamp of Calmness", "Pantano de la Calma"), "214, 46", t("Chefe que volta a cada 8 horas", "Boss that returns every 8 hours", "Jefe que vuelve cada 8 horas")],
  ] as const;
  return (
    <section className="panel home-section" aria-labelledby="npc-title">
      <p className="section-kicker">{t("Mapa rápido", "Quick map", "Mapa rápido")}</p>
      <h2 id="npc-title">{t("Onde encontrar cada coisa", "Where to find everything", "Dónde encontrar cada cosa")}</h2>
      <p className="section-lead">{t("Coordenadas dos NPCs e chefes. No jogo, aperte M para o mapa ou use os Spots para ir andando.", "NPC and boss coordinates. In game, press M for the map or use the Spots to walk there.", "Coordenadas de NPCs y jefes. En el juego, pulsa M para el mapa o usa los Spots para ir caminando.")}</p>
      <div className="table-scroll">
        <table className="ranking-table npc-table">
          <thead><tr><th>NPC</th><th>{t("Mapa", "Map", "Mapa")}</th><th>{t("Coordenadas", "Coordinates", "Coordenadas")}</th><th>{t("Para quê", "What for", "Para qué")}</th></tr></thead>
          <tbody>{npcs.map(([name, map, xy, what]) => <tr key={name + map}>
            <th scope="row">{name}</th><td>{map}</td><td><code>{xy}</code></td><td>{what}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="section-note">{t("O Coliseu abre pelo botão Coliseu na barra lateral do jogo, de qualquer lugar.", "The Coliseum opens from the Coliseum button on the game's side rail, from anywhere.", "El Coliseo se abre con el botón Coliseo en la barra lateral del juego, desde cualquier lugar.")}</p>
    </section>
  );
}

/** Three steps from the site to Lorencia. */
export function StartSteps({ language }: { language: Language }) {
  const t = translator(language);
  const steps = [
    [t("Crie sua conta", "Create your account", "Crea tu cuenta"), t("Cadastro grátis em segundos. Conta nova ganha 7 dias de VIP Bronze.", "Free sign-up in seconds. New accounts get 7 days of Bronze VIP.", "Registro gratis en segundos. Las cuentas nuevas reciben 7 días de VIP Bronce."), "/register", t("Criar conta", "Create account", "Crear cuenta")],
    [t("Clique em Jogar", "Click Play", "Pulsa Jugar"), t("O jogo abre no navegador. Nada para baixar ou instalar.", "The game opens in your browser. Nothing to download or install.", "El juego se abre en el navegador. Nada que descargar ni instalar."), "/game", t("Jogar", "Play", "Jugar")],
    [t("Escolha sua classe", "Pick your class", "Elige tu clase"), t("Sete classes do Season 6. Siga o guia de primeiros passos e parta para Lorencia.", "Seven Season 6 classes. Follow the first steps guide and head to Lorencia.", "Siete clases de la Season 6. Sigue la guía de primeros pasos y parte hacia Lorencia."), "/guides/primeiros-passos", t("Primeiros passos", "First steps", "Primeros pasos")],
  ] as const;
  return (
    <section className="panel home-section" aria-labelledby="steps-title">
      <p className="section-kicker">{t("Em 3 passos", "In 3 steps", "En 3 pasos")}</p>
      <h2 id="steps-title">{t("Comece a jogar agora", "Start playing now", "Empieza a jugar ahora")}</h2>
      <ol className="step-grid">
        {steps.map(([title, text, href, label], index) => <li key={title}>
          <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{text}</p>
          <Link href={href === "/game" ? href : localizedPath(href, language)}>{label} →</Link>
        </li>)}
      </ol>
    </section>
  );
}

/** The questions a new player asks first. */
export function Faq({ language, xp }: { language: Language; xp: number | null }) {
  const t = translator(language);
  const rate = xp === null ? "" : new Intl.NumberFormat(locale[language]).format(xp) + "×";
  const questions = [
    [t("Preciso baixar alguma coisa?", "Do I need to download anything?", "¿Necesito descargar algo?"),
      t("Não. O Mekka MU roda direto no navegador (Chrome, Edge ou Safari recentes) no Windows, macOS e Linux. A versão para celular está em desenvolvimento.", "No. Mekka MU runs straight in the browser (recent Chrome, Edge or Safari) on Windows, macOS and Linux. The mobile version is in development.", "No. Mekka MU funciona directo en el navegador (Chrome, Edge o Safari recientes) en Windows, macOS y Linux. La versión móvil está en desarrollo.")],
    [t("É de graça?", "Is it free?", "¿Es gratis?"),
      t("Sim. O VIP é opcional e dá mais experiência e reset mais cedo. Equipamento não se compra com dinheiro: vem do jogo.", "Yes. VIP is optional and gives more experience and earlier resets. Gear can't be bought with money: it comes from the game.", "Sí. El VIP es opcional y da más experiencia y reset antes. El equipo no se compra con dinero: viene del juego.")],
    [t("Qual a versão e a experiência?", "Which version and experience rate?", "¿Qué versión y experiencia?"),
      t(`Season 6 Episódio 3, nível máximo 400, com resets. Experiência ${rate}.`, `Season 6 Episode 3, max level 400, with resets. Experience ${rate}.`, `Season 6 Episodio 3, nivel máximo 400, con resets. Experiencia ${rate}.`)],
    [t("Como ganho WCoin?", "How do I earn WCoin?", "¿Cómo gano WCoin?"),
      t("Jogando: resets, recompensas por tempo online, conquistas, Torre, eventos e Santa Village. Dá para gastar na loja, no Cassino, no Bicho e no Coliseu.", "By playing: resets, online-time rewards, achievements, Tower, events and Santa Village. Spend it in the shop, the Casino, the Bicho and the Coliseum.", "Jugando: resets, recompensas por tiempo en línea, logros, Torre, eventos y Santa Village. Se gasta en la tienda, el Casino, el Bicho y el Coliseo.")],
    [t("Quando é o lançamento?", "When is the launch?", "¿Cuándo es el lanzamiento?"),
      t("O lançamento oficial é em 1º de janeiro de 2027 às 12h (Brasília). O beta aberto já está no ar: entre e teste.", "The official launch is on January 1, 2027 at 12:00 (Brasília). The open beta is live: come in and try it.", "El lanzamiento oficial es el 1 de enero de 2027 a las 12:00 (Brasilia). La beta abierta ya está en línea: entra y prueba.")],
  ] as const;
  return (
    <section className="panel home-section" aria-labelledby="faq-title">
      <p className="section-kicker">{t("Tire suas dúvidas", "Questions", "Dudas")}</p>
      <h2 id="faq-title">{t("Perguntas frequentes", "Frequently asked questions", "Preguntas frecuentes")}</h2>
      <div className="faq-list">
        {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </section>
  );
}
