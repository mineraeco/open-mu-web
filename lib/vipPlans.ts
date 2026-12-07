import { copy, type Language } from "./language";

export function vipPlans(language: Language) {
  return [
    { name: copy(language, "Gratuito", "Free", "Gratis"), xp: "—", reset: 400, coins: 5, dailyRewards: 1, cap: 25, offlineHours: 0, master: false, stats: false },
    { name: copy(language, "Bronze", "Bronze", "Bronce"), xp: "+20%", reset: 380, coins: 10, dailyRewards: 2, cap: 50, offlineHours: 2, master: true, stats: false },
    { name: copy(language, "Prata", "Silver", "Plata"), xp: "+50%", reset: 370, coins: 15, dailyRewards: 3, cap: 150, offlineHours: 5, master: true, stats: false },
    { name: copy(language, "Ouro", "Gold", "Oro"), xp: "+100%", reset: 350, coins: 20, dailyRewards: 4, cap: 300, offlineHours: 8, master: true, stats: true },
  ];
}

export function resetAllowanceNote(language: Language) {
  return copy(language,
    "Você pode continuar resetando após atingir o limite diário. Os WCoin ganhos por reset são somados em toda a conta. Você volta a ganhar WCoin por reset à meia-noite de São Paulo.",
    "You can keep resetting after reaching the daily cap. WCoin earned from resets counts across your account. You can earn WCoin from resets again at midnight in São Paulo.",
    "Puedes seguir haciendo resets después de alcanzar el límite diario. Los WCoin ganados por reset se suman en toda la cuenta. Vuelves a ganar WCoin por reset a medianoche en São Paulo.");
}

/** The daily /offlevel allowance of a plan, as the table shows it. */
export function offlineLevelingLabel(language: Language, hours: number) {
  return hours > 0 ? `${hours}h ${copy(language, "por dia", "per day", "por día")}` : "—";
}
