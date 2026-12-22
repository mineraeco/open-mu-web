import type { Metadata } from "next";
import { languages, localizedPath, type Language } from "./language";
import { getLanguage } from "./serverLanguage";

export const siteUrl = "https://mekkamu.online";
export const brandImage = "/img/mekka-mu-online-classica.png";
const siteName = "Mekka MU Online";
const hreflang = { pt: "pt-BR", en: "en", es: "es" };

export function languageAlternates(path: string) {
  return {
    ...Object.fromEntries(languages.map(language => [
      hreflang[language], siteUrl + localizedPath(path, language),
    ])),
    "x-default": siteUrl + localizedPath(path, "en"),
  };
}

export function pageMetadata(path: string, language: Language, title: string, description: string): Metadata {
  const url = siteUrl + localizedPath(path, language);
  const socialTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { type: "website", url, siteName, title: socialTitle, description, images: [{ url: brandImage, alt: siteName }] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [brandImage] },
  };
}

const pages = {
  "/": [
    ["Jogue MU Online no navegador", "Play MU Online in your browser", "Juega MU Online en tu navegador"],
    [
      "Jogue Mekka MU Online Season 6 Episódio 3 no navegador, sem baixar nem instalar. Novas contas ganham sete dias de VIP Bronze.",
      "Play Mekka MU Online Season 6 Episode 3 in your browser, with no download or installation. New accounts get seven days of Bronze VIP.",
      "Juega Mekka MU Online Season 6 Episodio 3 en tu navegador, sin descargas ni instalación. Las cuentas nuevas reciben siete días de VIP Bronce.",
    ],
  ],
  "/info": [
    ["Informações do servidor", "Server information", "Información del servidor"],
    ["Consulte as regras, os comandos e os requisitos de reset do Mekka MU.", "Find Mekka MU server rules, commands and reset requirements.", "Consulta las reglas, los comandos y los requisitos de reset de Mekka MU."],
  ],
  "/events": [
    ["Eventos e horários", "Event schedule", "Eventos y horarios"],
    ["Veja os horários, as contagens regressivas e o estado dos eventos do Mekka MU.", "Check Mekka MU event times, countdowns and live status.", "Consulta los horarios, las cuentas atrás y el estado de los eventos de Mekka MU."],
  ],
  "/ranking": [
    ["Ranking de personagens", "Character rankings", "Ranking de personajes"],
    ["Veja a classificação por resets, nível e Master Level. Busque personagens pelo nome ou pela classe.", "See rankings by resets, level and Master Level. Find characters by name or class.", "Consulta la clasificación por resets, nivel y Master Level. Busca personajes por nombre o clase."],
  ],
  "/ranking/cp": [
    ["Ranking de CP", "CP rankings", "Ranking de CP"],
    ["Veja os personagens do Mekka MU com mais poder de combate (CP), no geral ou por classe.", "See the Mekka MU characters with the most combat power (CP), overall or by class.", "Consulta los personajes de Mekka MU con más poder de combate (CP), en general o por clase."],
  ],
  "/ranking/guilds": [
    ["Ranking de guilds", "Guild rankings", "Ranking de guilds"],
    ["Veja as guilds do Mekka MU pela soma do CP dos membros e a guild dona do Castle Siege.", "See Mekka MU guilds ranked by their members' combined CP, and the guild that owns the Castle Siege.", "Consulta las guilds de Mekka MU por la suma del CP de sus miembros y la guild dueña del Castle Siege."],
  ],
  "/ranking/pk": [
    ["Ranking de PK", "PK rankings", "Ranking de PK"],
    ["Veja quem mais matou jogadores no Mekka MU, no geral e na semana.", "See who has killed the most players in Mekka MU, all time and this week.", "Consulta quién ha matado más jugadores en Mekka MU, en total y en la semana."],
  ],
  "/ranking/bosses": [
    ["Ranking de bosses", "Boss rankings", "Ranking de jefes"],
    ["Veja quem mais pontuou derrotando os bosses do Mekka MU, no geral e na semana.", "See who has scored the most by defeating Mekka MU bosses, all time and this week.", "Consulta quién ha sumado más puntos derrotando a los jefes de Mekka MU, en total y en la semana."],
  ],
  "/ranking/coliseum": [
    ["Ranking do Coliseu", "Coliseum rankings", "Ranking del Coliseo"],
    ["Veja quem mais venceu lutas no Coliseu do Mekka MU, no geral e na semana.", "See who has won the most Coliseum fights in Mekka MU, all time and this week.", "Consulta quién ha ganado más peleas en el Coliseo de Mekka MU, en total y en la semana."],
  ],
  "/ranking/tower": [
    ["Ranking da Torre Infinita", "Infinite Tower rankings", "Ranking de la Torre Infinita"],
    ["Veja quem chegou mais alto na Torre Infinita do Mekka MU.", "See who has climbed highest in the Mekka MU Infinite Tower.", "Consulta quién ha llegado más alto en la Torre Infinita de Mekka MU."],
  ],
  "/vip": [
    ["Planos VIP", "VIP plans", "Planes VIP"],
    ["Compare os planos VIP do Mekka MU e conheça os sete dias de Bronze grátis para novas contas.", "Compare Mekka MU VIP plans and learn about seven free days of Bronze for new accounts.", "Compara los planes VIP de Mekka MU y conoce los siete días de Bronce gratis para cuentas nuevas."],
  ],
  "/drops": [
    ["Pesquisa de drops", "Drop search", "Búsqueda de drops"],
    ["Descubra quais monstros dropam cada item no Mekka MU, em que mapas e com que nível, e o que cada monstro pode dropar.", "Find out which monsters drop each item in Mekka MU, on which maps and at which level, and what each monster can drop.", "Descubre qué monstruos dropean cada objeto en Mekka MU, en qué mapas y con qué nivel, y qué puede dropear cada monstruo."],
  ],
  "/balance": [
    ["Balanceamento (em breve)", "Balance (coming soon)", "Balance (próximamente)"],
    ["O balanceamento das classes do Mekka MU será publicado aqui.", "Mekka MU's class balance will be published here.", "El balance de clases de Mekka MU se publicará aquí."],
  ],
  "/guides": [
    ["Guias de MU Online", "MU Online guides", "Guías de MU Online"],
    ["Aprenda a evoluir seu personagem, distribuir pontos, fazer missões de classe, criar asas e jogar o Coliseu, a Torre Infinita, o Cassino e o Jogo do Bicho no Mekka MU.", "Learn how to level up, allocate stats, complete class quests, craft wings and play the Coliseum, the Infinite Tower, the Casino and the Jogo do Bicho in Mekka MU.", "Aprende a subir de nivel, repartir atributos, hacer misiones de clase, crear alas y jugar el Coliseo, la Torre Infinita, el Casino y el Jogo do Bicho en Mekka MU."],
  ],
} as const;

export const publicSeoPaths = Object.keys(pages);

export async function publicPageMetadata(path: keyof typeof pages) {
  const language = await getLanguage();
  const [titles, descriptions] = pages[path];
  const index = languages.indexOf(language);
  return pageMetadata(path, language, titles[index], descriptions[index]);
}

export const privatePageMetadata: Metadata = { robots: { index: false, follow: true } };
