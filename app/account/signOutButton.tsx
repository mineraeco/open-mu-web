"use client";

import { usePortalLanguage } from "../_components/portalLanguage";
import { signOut } from "next-auth/react";

export default function SignOutButton() {
  const t = usePortalLanguage();
  return <button className="outline-button" onClick={() => void signOut({ callbackUrl: "/" })}>{t("Sair", "Sign out", "Cerrar sesión")}</button>;
}
