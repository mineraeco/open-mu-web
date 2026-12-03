import { copy, type Language } from "@/lib/language";

export function guideArticles(language: Language) {
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  return [
    {
      slug: "primeiros-passos",
      title: t("Primeiros passos no Mekka MU", "Getting started in Mekka MU", "Primeros pasos en Mekka MU"),
      summary: t("Da criação da conta ao primeiro reset.", "From account creation to your first reset.", "Desde crear la cuenta hasta el primer reset."),
      steps: [
        [t("Abra o jogo", "Open the game", "Abre el juego"), t("Crie uma conta no portal, clique em Jogar e entre com o mesmo usuário e senha. Escolha a classe e crie o personagem no seletor.", "Create a portal account, click Play and sign in with the same credentials. Pick a class in the character selector.", "Crea tu cuenta, pulsa Jugar y entra con los mismos datos. Elige una clase en el selector.")],
        [t("Prepare o personagem", "Gear up", "Prepara al personaje"), t("Comece em mapas onde você aguente enfrentar os monstros. Use I para equipar itens e C para distribuir pontos. Antes de trocar de mapa, confira o nível exigido e leve poções.", "Start where you can handle the monsters. Press I to equip items and C to spend points. Before moving to a new map, check its level requirement and carry potions.", "Empieza donde puedas luchar con los monstruos. Pulsa I para equipar objetos y C para asignar puntos. Antes de cambiar de mapa, revisa el nivel requerido y lleva pociones.")],
        [t("Planeje seu primeiro reset", "Plan your first reset", "Planea tu primer reset"), t("Use /resetinfo no chat para conferir nível e Zen exigidos. Guarde o Zen no inventário e reserve equipamentos que você consiga usar depois de voltar a um nível baixo.", "Use /resetinfo in chat to check level and Zen requirements. Keep the Zen in your inventory and save gear you can wear after returning to a low level.", "Usa /resetinfo en el chat para ver el nivel y el Zen necesarios. Guarda el Zen en el inventario y conserva equipo para cuando vuelvas a un nivel bajo.")],
      ],
    },
    {
      slug: "segunda-classe",
      title: t("Quest da segunda classe e Marlon", "Second class quest and Marlon", "Misión de segunda clase y Marlon"),
      summary: t("Como começar com Sebina e continuar com Marlon.", "Start with Sebina and continue with Marlon.", "Cómo empezar con Sebina y continuar con Marlon."),
      steps: [
        [t("Nível 150: Sebina", "Level 150: Sebina", "Nivel 150: Sebina"), t("Para as classes elegíveis, encontre Sebina em Devias e aceite a primeira etapa. Separe 1.000.000 Zen e procure o Scroll of Emperor. Volte ao NPC com o item para concluir a etapa.", "On eligible classes, find Sebina in Devias and accept the first stage. Set aside 1,000,000 Zen and look for the Scroll of Emperor. Return to the NPC with the item.", "Con una clase elegible, busca a Sebina en Devias y acepta la primera etapa. Prepara 1.000.000 Zen y busca el Scroll of Emperor. Regresa con el objeto.")],
        [t("O tesouro da sua classe", "Your class treasure", "El tesoro de tu clase"), t("A segunda etapa custa 2.000.000 Zen. Leia o objetivo de Sebina para saber qual item sua classe deve buscar. Entregue o tesouro à NPC para concluir a evolução.", "The second stage costs 2,000,000 Zen. Read Sebina’s objective to see which item your class needs. Return it to finish the advancement.", "La segunda etapa cuesta 2.000.000 Zen. Lee el objetivo de Sebina para saber qué objeto debes buscar. Entrégalo para terminar la evolución.")],
        [t("Nível 220: Marlon", "Level 220: Marlon", "Nivel 220: Marlon"), t("Se sua classe puder aceitar Hero Status, fale com Marlon e siga a missão do Ring of Honor. O Blade Knight pode ter uma etapa adicional, Secret Dark Stone, para liberar o Combo.", "If your class can accept Hero Status, talk to Marlon and follow the Ring of Honor quest. Blade Knights can have a further Secret Dark Stone stage to unlock Combo.", "Si tu clase puede aceptar Hero Status, habla con Marlon y sigue la misión del Ring of Honor. Blade Knight puede tener una etapa adicional, Secret Dark Stone, para desbloquear el Combo.")],
      ],
    },
    {
      slug: "terceira-classe",
      title: t("Terceira classe com Priest Devin", "Third class with Priest Devin", "Tercera clase con Priest Devin"),
      summary: t("Os três passos da evolução e quando cada um libera.", "The three stages and when they unlock.", "Las tres etapas y cuándo se desbloquean."),
      steps: [
        [t("380: Evidence of Strength", "380: Evidence of Strength", "380: Evidence of Strength"), t("Fale com Priest Devin e aceite a coleta das provas. Consulte no diálogo os itens e quantidades, e volte ao NPC com tudo antes de seguir para a próxima área.", "Talk to Priest Devin and accept the evidence quest. Check the dialog for the items and quantities, then return with everything before moving on.", "Habla con Priest Devin y acepta la misión de pruebas. Consulta los objetos y cantidades en el diálogo y vuelve con todo antes de avanzar.")],
        [t("400: Barracks of Balgass", "400: Barracks of Balgass", "400: Barracks of Balgass"), t("Com a coleta concluída, aceite a missão de infiltração. Entre em Barracks e cumpra os objetivos de monstros da missão. Confira o progresso antes de sair do mapa.", "After turning in the evidence, accept the infiltration quest. Enter the Barracks and complete the assigned monster objectives. Check progress before leaving.", "Después de entregar las pruebas, acepta la infiltración. Entra en Barracks y cumple los objetivos de monstruos. Revisa el progreso antes de salir.")],
        [t("400: Refuge", "400: Refuge", "400: Refuge"), t("Na etapa final, siga a missão até Refuge e derrote o Dark Elf indicado. Volte a Devin para finalizar a evolução.", "For the last stage, follow the quest into Refuge and defeat the requested Dark Elf. Return to Devin to finish the advancement.", "En la última etapa, sigue la misión hasta Refuge y derrota al Dark Elf indicado. Vuelve con Devin para terminar la evolución.")],
      ],
    },
    {
      slug: "asas",
      title: t("Como fazer asas na Chaos Machine", "Making wings at the Chaos Machine", "Cómo crear alas en la Chaos Machine"),
      summary: t("O caminho da arma Chaos às asas de terceiro nível.", "From your Chaos weapon to third-tier wings.", "De un arma Chaos a las alas de tercer nivel."),
      steps: [
        [t("Primeiro nível", "First tier", "Primer nivel"), t("Em Noria, abra a Chaos Machine. Prepare uma arma Chaos e use a receita de asas de primeiro nível. Confira os requisitos de melhoria da arma e o custo na combinação antes de confirmar.", "Open the Chaos Machine in Noria. Prepare a Chaos weapon and use the first-tier wing recipe. Check weapon upgrade requirements and the cost before confirming.", "Abre la Chaos Machine en Noria. Prepara un arma Chaos y usa la receta de primer nivel. Comprueba las mejoras requeridas del arma y el costo antes de confirmar.")],
        [t("Segundo nível", "Second tier", "Segundo nivel"), t("Separe uma asa de primeiro nível, uma Jewel of Chaos e uma Loch’s Feather para a receita comum. Um item Excellent elegível pode ajudar na chance. Capas de algumas classes têm combinações próprias.", "For the standard recipe, set aside first-tier wings, a Jewel of Chaos and a Loch’s Feather. An eligible Excellent item can help the odds. Some class capes use their own combinations.", "Para la receta común, prepara alas de primer nivel, una Jewel of Chaos y una Loch’s Feather. Un objeto Excellent elegible puede mejorar la probabilidad. Algunas capas tienen recetas propias.")],
        [t("Terceiro nível", "Third tier", "Tercer nivel"), t("A primeira combinação prepara a Feather of Condor. Na segunda, use a pena e a Flame of Condor com os demais ingredientes pedidos pela máquina. Revise chance, custo e consumos em caso de falha.", "The first mix produces a Feather of Condor. In the second, use the feather and Flame of Condor with the remaining required ingredients. Check odds, cost and what a failure consumes.", "La primera combinación prepara una Feather of Condor. En la segunda, usa la pluma y la Flame of Condor con los demás ingredientes requeridos. Revisa la probabilidad, el costo y qué se consume al fallar.")],
      ],
    },
    {
      slug: "atributos",
      title: t("Distribuição de pontos por classe", "Stat allocation by class", "Distribución de puntos por clase"),
      summary: t("Prioridades e variações para as sete classes.", "Priorities and variants for all seven classes.", "Prioridades y variantes para las siete clases."),
      steps: [
        ["Dark Wizard", t("Priorize Energia para magia. Invista em Força e Agilidade para o próximo equipamento. Reserve Vitalidade se estiver morrendo antes de conseguir lançar suas habilidades.", "Prioritize Energy for spells. Spend Strength and Agility on your next gear requirements. Save Vitality if you die before casting.", "Prioriza Energía para la magia. Usa Fuerza y Agilidad para los requisitos del equipo. Reserva Vitalidad si mueres antes de lanzar hechizos.")],
        ["Dark Knight", t("Use Força para dano físico e requisitos de arma. Agilidade melhora velocidade e defesa. Coloque Vitalidade conforme o dano que recebe.", "Use Strength for physical damage and weapon requirements. Agility helps speed and defense. Add Vitality according to incoming damage.", "Usa Fuerza para daño físico y requisitos del arma. Agilidad mejora velocidad y defensa. Añade Vitalidad según el daño recibido.")],
        ["Fairy Elf", t("Para arco, priorize Agilidade e atenda à Força da arma. Para suporte em grupo, concentre Energia e escolha equipamentos que permitam manter os buffs ativos.", "For a bow build, prioritize Agility and meet weapon Strength. For party support, focus Energy and choose gear that lets you keep buffs up.", "Con arco, prioriza Agilidad y cumple la Fuerza del arma. Para apoyo de grupo, céntrate en Energía y usa equipo que te permita mantener los buffs.")],
        ["Magic Gladiator", t("Escolha entre Força para habilidades físicas e Energia para magias. Distribua pelo tipo de dano que usa para upar, depois complete requisitos e sobrevivência.", "Choose Strength for physical skills or Energy for spells. Build around what you use to level, then cover gear requirements and survival.", "Elige Fuerza para habilidades físicas o Energía para hechizos. Distribuye según el daño que usas para subir de nivel, luego cubre equipo y supervivencia.")],
        ["Dark Lord", t("Confira os requisitos de Comando para pets e habilidades. Use Força ou Energia conforme o ataque principal e complete Agilidade e Vitalidade para sua rota.", "Check Command requirements for pets and skills. Use Strength or Energy for your main attack, then add Agility and Vitality for your route.", "Revisa el Comando requerido por mascotas y habilidades. Usa Fuerza o Energía según tu ataque principal y completa Agilidad y Vitalidad para tu ruta.")],
        ["Summoner", t("Concentre Energia para magia e confira os requisitos do livro e do cajado. Ajuste Agilidade e Vitalidade para lidar com grupos maiores.", "Focus Energy for magic and check book and staff requirements. Adjust Agility and Vitality for larger packs.", "Céntrate en Energía para magia y revisa los requisitos del libro y el bastón. Ajusta Agilidad y Vitalidad para grupos más grandes.")],
        ["Rage Fighter", t("Escolha a habilidade principal primeiro. Algumas favorecem Força, outras Vitalidade ou Energia. Atenda aos requisitos das luvas e ajuste os pontos de acordo com o dano da habilidade escolhida.", "Pick your main skill first. Some favor Strength, others Vitality or Energy. Meet glove requirements and allocate points according to your skill’s damage scaling.", "Elige primero tu habilidad principal. Algunas favorecen Fuerza, otras Vitalidad o Energía. Cumple los requisitos de los guantes y asigna según el escalado de la habilidad.")],
      ],
    },
  ];
}
