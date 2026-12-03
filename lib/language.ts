export type Language = "pt" | "en" | "es";

export function copy(language: Language, pt: string, en: string, es: string) {
  return { pt, en, es }[language];
}

export const locale = { pt: "pt-BR", en: "en-US", es: "es" };

export function readLanguage(value?: string): Language {
  return value === "en" || value === "es" ? value : "pt";
}
