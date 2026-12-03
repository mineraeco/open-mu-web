"use client";

import { createContext, useContext, type ReactNode } from "react";
import { copy, readLanguage, type Language } from "@/lib/language";

const LanguageContext = createContext<Language>("pt");

export function PortalLanguage({ language, children }: { language: Language; children: ReactNode }) {
  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function usePortalLanguage() {
  const language = useContext(LanguageContext);
  return (pt: string, en: string, es: string) => copy(language, pt, en, es);
}

export function LanguagePicker({ language }: { language: Language }) {
  return (
    <select className="portal-select" value={language} aria-label={copy(language, "Idioma", "Language", "Idioma")}
      onChange={event => {
        const value = readLanguage(event.target.value);
        document.cookie = `mekka-language=${value}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
        location.reload();
      }}>
      <option value="pt">PT</option><option value="en">EN</option><option value="es">ES</option>
    </select>
  );
}
