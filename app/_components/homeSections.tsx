import Image from "next/image";
import Link from "next/link";
import { copy, localizedPath, locale, type Language } from "@/lib/language";

type T = (pt: string, en: string, es: string) => string;
const translator = (language: Language): T => (pt, en, es) => copy(language, pt, en, es);

/**
 * The features that sell the server, each with a real screenshot of the game (owner, 22 December 2026: a site that
 * sells, with images, in the colours of the in-game windows). Rows alternate the picture's side.
 */
export function Showcase({ language }: { language: Language }) {
  const t = translator(language);
  const rows = [
    {
      image: "/img/game/coliseu-4-rodada.jpg", guide: "coliseu",
      title: t("Coliseu: luta valendo WCoin", "Coliseum: fights for WCoin", "Coliseo: peleas por WCoin"),
      text: t("Desafie qualquer jogador numa luta melhor de 3. Quem assiste também aposta, e o ranking semanal mostra quem manda na arena.", "Challenge any player to a best-of-3 fight. Spectators bet too, and the weekly ranking shows who rules the arena.", "Desafía a cualquier jugador a una pelea al mejor de 3. Quien mira también apuesta, y el ranking semanal muestra quién manda en la arena."),
      points: [t("Aposta de 0 a 10.000 WCoin", "Stakes from 0 to 10,000 WCoin", "Apuesta de 0 a 10.000 WCoin"), t("Plateia ao vivo com apostas", "Live audience with bets", "Público en vivo con apuestas"), t("Sem perder item nem experiência", "No item or experience loss", "Sin perder ítems ni experiencia")],
    },
    {
      image: "/img/game/torre-dungeon-salao.jpg", guide: "torre-infinita",
      title: t("Torre Infinita", "Infinite Tower", "Torre Infinita"),
      text: t("Suba andar por andar, sozinho ou com a party. Salas sorteadas, armadilhas, um chefe a cada 10 andares e prêmio na primeira vitória de cada andar.", "Climb floor by floor, alone or with your party. Random rooms, traps, a boss every 10 floors and a prize on the first clear of each floor.", "Sube piso a piso, solo o con tu grupo. Salas al azar, trampas, un jefe cada 10 pisos y premio en la primera victoria de cada piso."),
      points: [t("Torre solo e torre party", "Solo and party towers", "Torre solo y torre en grupo"), t("Asa de 3º nível no andar 150", "Third-tier wing on floor 150", "Alas de 3er nivel en el piso 150"), t("Ranking próprio", "Its own ranking", "Ranking propio")],
    },
    {
      image: "/img/game/bicho-sorteio-11h.jpg", guide: "jogo-do-bicho",
      title: t("Jogo do Bicho", "Jogo do Bicho", "Jogo do Bicho"),
      text: t("O Bicheiro do bar de Lorencia aceita apostas em WCoin nos 25 bichos. Quatro sorteios por dia, aviso na tela 5 minutos antes, e o bicho certo paga 15 vezes.", "The Bicheiro in the Lorencia bar takes WCoin bets on the 25 animals. Four draws a day, an on-screen warning 5 minutes before, and the right animal pays 15 times.", "El Bicheiro del bar de Lorencia acepta apuestas en WCoin a los 25 animales. Cuatro sorteos al día, aviso en pantalla 5 minutos antes, y el animal correcto paga 15 veces."),
      points: [t("Sorteios às 4h, 10h, 16h e 22h", "Draws at 4h, 10h, 16h and 22h", "Sorteos a las 4h, 10h, 16h y 22h"), t("Paga 15x a aposta", "Pays 15x the bet", "Paga 15x la apuesta")],
    },
    {
      image: "/img/game/spots.jpg", guide: "spots",
      title: t("Spots com rota automática", "Spots with auto-route", "Spots con ruta automática"),
      text: t("Abra os Spots, escolha o mapa e clique em Ir: o personagem atravessa o mapa sozinho até o monstro certo para o seu nível. Marque os favoritos para voltar a eles depois.", "Open the Spots, pick a map and click Go: your character crosses the map by itself to the right monster for your level. Star your favourites to come back to them later.", "Abre los Spots, elige el mapa y pulsa Ir: el personaje cruza el mapa solo hasta el monstruo adecuado a tu nivel. Marca los favoritos para volver a ellos después."),
      points: [t("Spots de todos os mapas, Vulcanus incluído", "Spots on every map, Vulcanus included", "Spots de todos los mapas, Vulcanus incluido"), t("Favoritos por personagem", "Favourites per character", "Favoritos por personaje")],
    },
    {
      image: "/img/game/vip-novo-conquistas.jpg", guide: "conquistas",
      title: t("Conquistas e títulos que somam", "Achievements and titles that add up", "Logros y títulos que se suman"),
      text: t("Cada monstro, chefe, evento e joia tem 3 estrelas com joias e WCoin. A última dá um título com bônus de ataque, defesa, vida, XP ou Zen, e todos os bônus se somam.", "Every monster, boss, event and jewel has 3 stars with jewels and WCoin. The last one gives a title with an attack, defense, life, XP or Zen bonus, and all bonuses add up.", "Cada monstruo, jefe, evento y joya tiene 3 estrellas con joyas y WCoin. La última da un título con bonus de ataque, defensa, vida, XP o Zen, y todos los bonus se suman."),
      points: [t("Títulos de mapa e de chefe", "Map and boss titles", "Títulos de mapa y de jefe"), t("Título aparece acima do nome", "The title shows above your name", "El título aparece sobre tu nombre")],
    },
    {
      image: "/img/game/guarda-roupa-armas.jpg", guide: "skins",
      title: t("Skins de cor", "Colour skins", "Skins de color"),
      text: t("Pinte asa, capa, armadura e armas com as cores que você liberar. Cada parte tem a sua cor, e todo mundo em volta vê.", "Paint wings, cape, armour and weapons with the colours you unlock. Each part has its own colour, and everyone around sees it.", "Pinta alas, capa, armadura y armas con los colores que desbloquees. Cada parte tiene su color, y todos a tu alrededor lo ven."),
      points: [t("Só visual, sem atributos", "Looks only, no attributes", "Solo visual, sin atributos"), t("Vale para todos os personagens da conta", "Works on every character of the account", "Vale para todos los personajes de la cuenta")],
    },
  ];
  return (
    <section className="showcase" aria-labelledby="showcase-title">
      <h2 id="showcase-title" className="home-heading">{t("O que só o Mekka MU tem", "What only Mekka MU has", "Lo que solo Mekka MU tiene")}</h2>
      {rows.map((row, index) => <article key={row.guide} className={index % 2 ? "showcase-row flip" : "showcase-row"}>
        <figure className="showcase-shot">
          <Image src={row.image} alt={row.title} width={1280} height={720} sizes="(max-width: 52rem) 100vw, 40rem" />
        </figure>
        <div className="showcase-copy">
          <h3>{row.title}</h3>
          <p>{row.text}</p>
          <ul>{row.points.map(point => <li key={point}>{point}</li>)}</ul>
          <Link className="text-link" href={localizedPath(`/guides/${row.guide}`, language)}>{t("Ler o guia", "Read the guide", "Leer la guía")}</Link>
        </div>
      </article>)}
    </section>
  );
}

/** The rest of the server's extras, shorter. */
export function MoreFeatures({ language }: { language: Language }) {
  const t = translator(language);
  const items = [
    [t("Cassino do Moss", "Moss's casino", "Casino de Moss"), t("Roleta em Elbeland com joias, pacotes, WCoin e itens Excellent. Armas sempre com habilidade.", "A wheel in Elbeland with jewels, bundles, WCoin and Excellent items. Weapons always with their skill.", "Ruleta en Elbeland con joyas, paquetes, WCoin e ítems Excellent. Armas siempre con habilidad."), "cassino"],
    [t("Guerra de Gens", "Gens war", "Guerra de Gens"), t("Duprian contra Vanert em Vulcanus. A gens vencedora da semana ganha bônus de experiência.", "Duprian against Vanert in Vulcanus. The week's winning gens gets an experience bonus.", "Duprian contra Vanert en Vulcanus. La gens ganadora de la semana gana bonus de experiencia."), "gens"],
    [t("Chefes e Medusa", "Bosses and Medusa", "Jefes y Medusa"), t("O drop vai para quem deu mais dano, armas sempre com habilidade, e o ranking semanal de chefes.", "The drop goes to the top damage, weapons always with their skill, and a weekly boss ranking.", "El drop va a quien hizo más daño, armas siempre con habilidad, y un ranking semanal de jefes."), null],
    [t("Recompensas por jogar", "Rewards for playing", "Recompensas por jugar"), t("Joias aos 30 min, 1 h, 2 h e 4 h online, WCoin toda semana e presentes nos primeiros dias.", "Jewels at 30 min, 1 h, 2 h and 4 h online, WCoin every week and gifts in your first days.", "Joyas a los 30 min, 1 h, 2 h y 4 h en línea, WCoin cada semana y regalos en los primeros días."), null],
    [t("Baú e Lahap", "Vault and Lahap", "Baúl y Lahap"), t("Até 5 baús por conta, joias soltas viram pacotes e bolsa e baú se organizam num clique.", "Up to 5 vaults per account, loose jewels become bundles and bag and vault tidy up in one click.", "Hasta 5 baúles por cuenta, las joyas sueltas se vuelven paquetes y mochila y baúl se ordenan en un clic."), "bau-e-joias"],
    [t("MU Helper", "MU Helper", "MU Helper"), t("Caça automática no jogo e, no VIP, upar offline algumas horas por dia.", "Auto-hunting in game and, with VIP, offline leveling for a few hours a day.", "Caza automática en el juego y, con VIP, subir offline algunas horas al día."), null],
  ] as const;
  return (
    <section className="more-features" aria-labelledby="more-title">
      <h2 id="more-title" className="home-heading">{t("E ainda", "And also", "Y además")}</h2>
      <dl>{items.map(([name, text, guide]) => <div key={name}>
        <dt>{guide ? <Link href={localizedPath(`/guides/${guide}`, language)}>{name}</Link> : name}</dt>
        <dd>{text}</dd>
      </div>)}</dl>
    </section>
  );
}

/** Where to find the NPCs of the server's features, with their coordinates (owner, 22 December 2026). */
export function NpcMap({ language }: { language: Language }) {
  const t = translator(language);
  const npcs = [
    [t("Bicheiro", "Bicheiro", "Bicheiro"), "Lorencia", "122, 123", t("Jogo do Bicho, no bar", "Jogo do Bicho, in the bar", "Jogo do Bicho, en el bar")],
    [t("Guardião da Torre", "Tower Keeper", "Guardián de la Torre"), "Lorencia", "140, 140", t("Torre Infinita, solo e party", "Infinite Tower, solo and party", "Torre Infinita, solo y grupo")],
    ["Lahap", "Lorencia", "150, 144", t("Pacotes e Agrupar joias", "Bundles and Group jewels", "Paquetes y Agrupar joyas")],
    ["Baz", "Lorencia", "147, 145", t("Baú com abas", "Vault with tabs", "Baúl con pestañas")],
    ["Gens Duprian", "Lorencia", "144, 127", t("Entrar na gens Duprian", "Join the Duprian gens", "Unirse a la gens Duprian")],
    ["Gens Vanert", "Noria", "167, 100", t("Entrar na gens Vanert", "Join the Vanert gens", "Unirse a la gens Vanert")],
    ["Moss The Merchant", "Elbeland", "22, 225", t("Cassino do Moss", "Moss's casino", "Casino de Moss")],
    ["Charon", "Noria", "171, 105", "Devil Square"],
    [t("Mensageiro do Arcanjo", "Messenger of Archangel", "Mensajero del Arcángel"), "Devias", "209, 30", "Blood Castle"],
    ["Chaos Goblin", "Noria", "180, 103", t("Máquina do Caos", "Chaos Machine", "Máquina del Caos")],
    ["Medusa", t("Pântano da Calma", "Swamp of Calmness", "Pantano de la Calma"), "214, 46", t("Chefe, volta a cada 8 horas", "Boss, returns every 8 hours", "Jefe, vuelve cada 8 horas")],
  ] as const;
  return (
    <section className="home-block" aria-labelledby="npc-title">
      <h2 id="npc-title" className="home-heading">{t("Onde encontrar cada coisa", "Where to find everything", "Dónde encontrar cada cosa")}</h2>
      <p className="home-lead">{t("NPCs e chefes com as coordenadas. O Coliseu abre pelo botão Coliseu na lateral do jogo, de qualquer lugar.", "NPCs and bosses with their coordinates. The Coliseum opens from the Coliseum button on the game's side rail, from anywhere.", "NPCs y jefes con sus coordenadas. El Coliseo se abre con el botón Coliseo en la barra lateral del juego, desde cualquier lugar.")}</p>
      <div className="table-scroll">
        <table className="ranking-table npc-table">
          <thead><tr><th>NPC</th><th>{t("Mapa", "Map", "Mapa")}</th><th>{t("Coordenadas", "Coordinates", "Coordenadas")}</th><th>{t("Para quê", "What for", "Para qué")}</th></tr></thead>
          <tbody>{npcs.map(([name, map, xy, what]) => <tr key={name + map}>
            <th scope="row">{name}</th><td>{map}</td><td><span className="coords">{xy}</span></td><td>{what}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

/** Three steps from the site to Lorencia: a real sequence, so the numbers carry meaning. */
export function StartSteps({ language }: { language: Language }) {
  const t = translator(language);
  const steps = [
    [t("Crie sua conta", "Create your account", "Crea tu cuenta"), t("Cadastro grátis em segundos. Conta nova ganha 7 dias de VIP Bronze.", "Free sign-up in seconds. New accounts get 7 days of Bronze VIP.", "Registro gratis en segundos. Las cuentas nuevas reciben 7 días de VIP Bronce."), "/register", t("Criar minha conta", "Create my account", "Crear mi cuenta")],
    [t("Clique em Jogar", "Click Play", "Pulsa Jugar"), t("O jogo abre no navegador. Nada para baixar ou instalar.", "The game opens in your browser. Nothing to download or install.", "El juego se abre en el navegador. Nada que descargar ni instalar."), "/game", t("Abrir o jogo", "Open the game", "Abrir el juego")],
    [t("Escolha sua classe", "Pick your class", "Elige tu clase"), t("Sete classes do Season 6. O guia de primeiros passos leva você até o primeiro reset.", "Seven Season 6 classes. The first steps guide takes you to your first reset.", "Siete clases de la Season 6. La guía de primeros pasos te lleva hasta el primer reset."), "/guides/primeiros-passos", t("Ver primeiros passos", "See first steps", "Ver primeros pasos")],
  ] as const;
  return (
    <section className="home-block" aria-labelledby="steps-title">
      <h2 id="steps-title" className="home-heading">{t("Comece a jogar agora", "Start playing now", "Empieza a jugar ahora")}</h2>
      <ol className="step-row">
        {steps.map(([title, text, href, label], index) => <li key={title}>
          <span className="step-number" aria-hidden="true">{index + 1}</span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
            <Link className="text-link" href={href === "/game" ? href : localizedPath(href, language)}>{label}</Link>
          </div>
        </li>)}
      </ol>
    </section>
  );
}

/** The questions a new player asks first. */
export function Faq({ language, xp }: { language: Language; xp: number | null }) {
  const t = translator(language);
  const rate = xp === null ? "" : " " + t("Experiência", "Experience", "Experiencia") + " " + new Intl.NumberFormat(locale[language]).format(xp) + "×.";
  const questions = [
    [t("Preciso baixar alguma coisa?", "Do I need to download anything?", "¿Necesito descargar algo?"),
      t("Não. O Mekka MU roda direto no navegador (Chrome, Edge ou Safari recentes) no Windows, macOS e Linux. A versão para celular está em desenvolvimento.", "No. Mekka MU runs straight in the browser (recent Chrome, Edge or Safari) on Windows, macOS and Linux. The mobile version is in development.", "No. Mekka MU funciona directo en el navegador (Chrome, Edge o Safari recientes) en Windows, macOS y Linux. La versión móvil está en desarrollo.")],
    [t("É de graça?", "Is it free?", "¿Es gratis?"),
      t("Sim. O VIP é opcional e dá mais experiência, reset mais cedo e recompensas multiplicadas.", "Yes. VIP is optional and gives more experience, earlier resets and multiplied rewards.", "Sí. El VIP es opcional y da más experiencia, reset antes y recompensas multiplicadas.")],
    [t("Qual a versão do servidor?", "Which version is the server?", "¿Qué versión es el servidor?"),
      t("Season 6 Episódio 3, nível máximo 400, com resets e as sete classes." + rate, "Season 6 Episode 3, max level 400, with resets and all seven classes." + rate, "Season 6 Episodio 3, nivel máximo 400, con resets y las siete clases." + rate)],
    [t("Como ganho WCoin jogando?", "How do I earn WCoin by playing?", "¿Cómo gano WCoin jugando?"),
      t("Com resets, recompensas por tempo online, conquistas, Torre Infinita e eventos. Dá para usar na loja, no Cassino, no Jogo do Bicho e no Coliseu.", "With resets, online-time rewards, achievements, the Infinite Tower and events. Spend it in the shop, the Casino, the Jogo do Bicho and the Coliseum.", "Con resets, recompensas por tiempo en línea, logros, la Torre Infinita y eventos. Se usa en la tienda, el Casino, el Jogo do Bicho y el Coliseo.")],
    [t("Quando é o lançamento?", "When is the launch?", "¿Cuándo es el lanzamiento?"),
      t("Em 1º de janeiro de 2027 às 12h (Brasília). O beta aberto já está no ar.", "On January 1, 2027 at 12:00 (Brasília). The open beta is already live.", "El 1 de enero de 2027 a las 12:00 (Brasilia). La beta abierta ya está en línea.")],
  ] as const;
  return (
    <section className="home-block" aria-labelledby="faq-title">
      <h2 id="faq-title" className="home-heading">{t("Perguntas frequentes", "Frequently asked questions", "Preguntas frecuentes")}</h2>
      <div className="faq-list">
        {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </section>
  );
}
