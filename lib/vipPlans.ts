import { copy, type Language } from "./language";

export function vipPlans(language: Language) {
  return [
    { name: copy(language, "Gratuito", "Free", "Gratis"), xp: "—", reset: 400, coins: 5, cap: 25, master: false, stats: false },
    { name: copy(language, "Bronze", "Bronze", "Bronce"), xp: "+20%", reset: 380, coins: 10, cap: 50, master: true, stats: false },
    { name: copy(language, "Prata", "Silver", "Plata"), xp: "+50%", reset: 370, coins: 15, cap: 150, master: true, stats: false },
    { name: copy(language, "Ouro", "Gold", "Oro"), xp: "+100%", reset: 350, coins: 20, cap: 300, master: true, stats: true },
  ];
}

export function resetAllowanceNote(language: Language) {
  return copy(language,
    "O limite diário de WCoin é por conta e renova à meia-noite de São Paulo. Você pode continuar resetando após atingir o limite.",
    "The daily WCoin limit is shared by the account and resets at midnight in São Paulo. You can keep resetting after reaching the limit.",
    "El límite diario de WCoin es por cuenta y se renueva a medianoche en São Paulo. Puedes seguir haciendo resets tras alcanzar el límite.");
}
