"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { usePortalLanguage } from "@/app/_components/portalLanguage";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function LoginForm() {
  const t = usePortalLanguage();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const result = await signIn("credentials", {
        username: form.get("username"),
        password: form.get("password"),
        redirect: false,
      });
      if (!result?.ok || result.error) {
        setError(t("Não foi possível entrar. Confira o usuário e a senha.", "Sign-in failed. Check your username and password.", "No se pudo iniciar sesión. Revisa tu usuario y contraseña."));
        return;
      }
      router.replace("/account");
      router.refresh();
    } catch {
      setError(t("O login está indisponível. Tente novamente.", "Sign-in is unavailable. Try again.", "El inicio de sesión no está disponible. Inténtalo de nuevo."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="portal-form" onSubmit={submit}>
      <label>{t("Usuário", "Username", "Usuario")}<input autoComplete="username" name="username" required maxLength={10} /></label>
      <label>{t("Senha", "Password", "Contraseña")}<input autoComplete="current-password" name="password" type="password" required maxLength={10} /></label>
      {error && <p role="alert">{error}</p>}
      <button className="gold-button" disabled={busy}>{busy ? t("Entrando…", "Signing in…", "Iniciando sesión…") : t("Entrar", "Sign in", "Iniciar sesión")}</button>
      <Link href="/register">{t("Criar conta", "Create account", "Crear cuenta")}</Link>
    </form>
  );
}
