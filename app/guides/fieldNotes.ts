import { copy, type Language } from "@/lib/language";

export function fieldNotes(language: Language, slug: string): { heading: string; items: string[] } | undefined {
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const notes: Record<string, { heading: string; items: string[] }> = {
    "primeiros-passos": {
      heading: t("Atalhos e preparação", "Shortcuts and preparation", "Atajos y preparación"),
      items: [
        t("I abre o inventário, C abre a ficha do personagem e Enter abre o chat.", "I opens inventory, C opens the character sheet, and Enter opens chat.", "I abre el inventario, C abre la ficha del personaje y Enter abre el chat."),
        t("Comece perto da cidade da sua classe. Se as poções acabam depressa ou você erra muitos golpes, volte a uma área mais fácil antes de avançar.", "Start near your class’s town. If you run out of potions quickly or miss too often, return to an easier area before moving on.", "Empieza cerca de la ciudad de tu clase. Si agotas las pociones o fallas muchos golpes, vuelve a una zona más fácil."),
        t("O comando /resetinfo mostra o requisito do seu plano. Separe o Zen antes de usar /reset.", "/resetinfo shows your plan’s requirements. Set aside the Zen before using /reset.", "/resetinfo muestra los requisitos de tu plan. Prepara el Zen antes de usar /reset."),
      ],
    },
    "segunda-classe": {
      heading: t("Itens da etapa de Sebina", "Items for Sebina’s quest", "Objetos de la misión de Sebina"),
      items: [
        t("Primeira etapa: Scroll of Emperor. A tabela de drops da quest usa monstros de nível 45 a 60.", "First stage: Scroll of Emperor. The quest drop table uses monsters from level 45 to 60.", "Primera etapa: Scroll of Emperor. La tabla usa monstruos de nivel 45 a 60."),
        "Dark Knight: Broken Sword · Dark Wizard: Soul Shard of Wizard",
        "Fairy Elf: Tear of Elf · Summoner: Eye of Abyssal",
        t("Na segunda etapa, a tabela de drops usa monstros de nível 62 a 76. Aceite a etapa antes de começar a caçada e confira o item da sua classe no diálogo.", "The second-stage drop table uses monsters from level 62 to 76. Accept the stage before hunting and check your class’s item in the dialogue.", "La tabla de la segunda etapa usa monstruos de nivel 62 a 76. Acepta la etapa antes de cazar y comprueba el objeto de tu clase en el diálogo."),
      ],
    },
    "terceira-classe": {
      heading: t("Checklist de Devin", "Devin’s checklist", "Lista de Devin"),
      items: [
        t("No nível 380, leve 5.000.000 Zen para iniciar Evidence of Strength.", "At level 380, bring 5,000,000 Zen to begin Evidence of Strength.", "Al nivel 380, lleva 5.000.000 Zen para iniciar Evidence of Strength."),
        "Flame of Death Beam Knight · Horn of Hell Maine · Feather of Dark Phoenix",
        t("Barracks: elimine 20 Balram, 20 Death Spirit e 20 Soram.", "Barracks: defeat 20 Balram, 20 Death Spirit and 20 Soram.", "Barracks: vence a 20 Balram, 20 Death Spirit y 20 Soram."),
        t("Refuge: derrote 1 Dark Elf e volte a Devin para concluir.", "Refuge: defeat 1 Dark Elf and return to Devin to finish.", "Refuge: vence a 1 Dark Elf y vuelve con Devin para terminar."),
      ],
    },
    "asas": {
      heading: t("Antes de combinar", "Before combining", "Antes de combinar"),
      items: [
        t("Identifique a receita pela classe e pela geração da asa. Capas especiais têm receitas próprias.", "Identify the recipe by class and wing tier. Special capes have separate recipes.", "Identifica la receta por clase y nivel de ala. Las capas especiales tienen recetas propias."),
        t("Para a receita comum de segundo nível, separe asa de primeiro nível, Jewel of Chaos e Loch’s Feather. O item Excellent é um complemento elegível, conforme a receita.", "For the standard second-tier recipe, set aside first-tier wings, a Jewel of Chaos and a Loch’s Feather. An eligible Excellent item can supplement the recipe.", "Para la receta común de segundo nivel, prepara un ala de primer nivel, una Jewel of Chaos y una Loch’s Feather. Un objeto Excellent elegible puede complementar la receta."),
        t("A receita final de terceiro nível usa Feather of Condor e Flame of Condor. Confirme também os demais itens e o Zen na Chaos Machine. Separe uma asa de reserva antes de arriscar a que você usa.", "The final third-tier mix uses Feather of Condor and Flame of Condor. Check the remaining items and Zen in the Chaos Machine. Keep a spare pair before risking your equipped wings.", "La receta final de tercer nivel usa Feather of Condor y Flame of Condor. Confirma los demás objetos y el Zen en la Chaos Machine. Guarda un ala de reserva antes de arriesgar la que usas."),
      ],
    },
    "atributos": {
      heading: t("Como montar a build", "How to build your character", "Cómo preparar tu build"),
      items: [
        t("Comece pelos requisitos da arma, armadura e habilidade que você pretende usar. Use os pontos restantes no atributo principal da sua build.", "Start with your target weapon, armor and skill requirements. Spend the remaining points on your build’s main stat.", "Empieza por los requisitos del arma, armadura y habilidad. Gasta el resto en el atributo principal de tu build."),
        t("Distribua em etapas. Por exemplo, /add ene 50 aplica 50 pontos em Energia. Teste a diferença no mapa antes de gastar o restante.", "Allocate in batches. For example, /add ene 50 spends 50 points on Energy. Test the result on your map before spending the rest.", "Distribuye por etapas. Por ejemplo, /add ene 50 asigna 50 puntos a Energía. Prueba en el mapa antes de gastar el resto."),
        t("Se o dano já é suficiente, mas você morre muito ou gasta poções demais, invista em defesa e Vitalidade antes de aumentar o dano.", "If damage is enough but you die often or use too many potions, invest in defense and Vitality before adding more damage.", "Si el daño basta pero mueres o gastas demasiadas pociones, invierte en defensa y Vitalidad antes de aumentar el daño."),
      ],
    },
  };
  return notes[slug];
}
