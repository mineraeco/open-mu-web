"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePortalLanguage } from "./portalLanguage";

const MobileContext = createContext(false);

export function GameDevice({ mobile, children }: { mobile: boolean; children: ReactNode }) {
  return <MobileContext.Provider value={mobile}>{children}</MobileContext.Provider>;
}

export function GameLink({ children, className = "gold-button" }: { children: ReactNode; className?: string }) {
  const mobile = useContext(MobileContext);
  const t = usePortalLanguage();
  if (mobile) {
    return <a className="mobile-soon" href="/mobile">{t("Mobile em breve", "Mobile coming soon", "Móvil próximamente")}</a>;
  }
  return <a className={className} href="/game">{children}</a>;
}
