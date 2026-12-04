export type Language = "pt" | "en" | "es";

export function copy(language: Language, pt: string, en: string, es: string) {
  return { pt, en, es }[language];
}

export const locale = { pt: "pt-BR", en: "en-US", es: "es" };

export const languages = ["pt", "en", "es"] as const;

export function readLanguage(value?: string | null): Language | undefined {
  return languages.find(language => language === value);
}

export function browserLanguage(header: string | null): Language {
  const preferences = (header ?? "").split(",").map(entry => {
    const [tag, ...parameters] = entry.trim().toLowerCase().split(";");
    const quality = parameters.map(value => value.trim()).find(value => value.startsWith("q="));
    return { language: readLanguage(tag.split("-")[0]), weight: quality ? Number(quality.slice(2)) : 1 };
  }).filter(({ weight }) => weight > 0 && weight <= 1).sort((a, b) => b.weight - a.weight);

  return preferences.find(({ language }) => language)?.language ?? "en";
}

export function localizedPath(path: string, language: Language) {
  return `${path === "/" ? "/home" : path}?lang=${language}`;
}
