"use client";

import Link from "next/link";
import { GameLink } from "@/app/_components/gameLink";
import { usePortalLanguage } from "@/app/_components/portalLanguage";
import { useState, type FormEvent } from "react";

export default function Register() {
  const t = usePortalLanguage();
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const { username, email, password, confirm } = Object.fromEntries(fields);
    setError("");
    if (password !== confirm) {
      setError(t("As senhas precisam ser iguais.", "The passwords must match.", "Las contraseñas deben coincidir."));
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, confirm }),
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        setCreated(true);
      } else if (response.status === 409) {
        setError(t("Esse usuário já está em uso.", "That username is already taken.", "Ese usuario ya está en uso."));
      } else if (response.status === 429) {
        setError(t("Limite de cadastros ou tentativas atingido. Tente mais tarde.", "Registration or attempt limit reached. Try again later.", "Se alcanzó el límite de registros o intentos. Inténtalo más tarde."));
      } else {
        setError(t("Não foi possível criar a conta. Confira os campos e tente novamente.", "Account creation failed. Check the fields and try again.", "No se pudo crear la cuenta. Revisa los campos e inténtalo de nuevo."));
      }
    } catch {
      setError(t("O cadastro está indisponível. Tente novamente.", "Registration is unavailable. Try again.", "El registro no está disponible. Inténtalo de nuevo."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel account-panel">
      <h1>{t("Criar conta", "Create account", "Crear cuenta")}</h1>
      {created ? (
        <>
          <p role="status">{t("Conta criada com sete dias de VIP Bronze.", "Account created with seven days of Bronze VIP.", "Cuenta creada con siete días de VIP Bronce.")}</p>
          <div className="actions"><Link href="/login">{t("Entrar no portal", "Sign in to the portal", "Iniciar sesión en el portal")}</Link><GameLink>{t("Jogar", "Play", "Jugar")}</GameLink></div>
        </>
      ) : (
        <>
          <p>{t("Receba sete dias de VIP Bronze na sua primeira conta.", "Get seven days of Bronze VIP with a new account.", "Recibe siete días de VIP Bronce con una cuenta nueva.")}</p>
          <form onSubmit={submit} className="portal-form">
            <label>{t("Usuário", "Username", "Usuario")}<input name="username" autoComplete="username" minLength={4} maxLength={10} pattern="[A-Za-z0-9]+" required /></label>
            <label>{t("E-mail", "Email", "Correo electrónico")}<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            <label>{t("Senha", "Password", "Contraseña")}<input name="password" type="password" autoComplete="new-password" minLength={4} maxLength={10} required /></label>
            <label>{t("Confirmar senha", "Confirm password", "Confirmar contraseña")}<input name="confirm" type="password" autoComplete="new-password" minLength={4} maxLength={10} required /></label>
            <p className="field-hint">{t("Use de 4 a 10 caracteres na senha, sem espaços ou acentos.", "Use 4 to 10 password characters with no spaces or accents.", "Usa de 4 a 10 caracteres en la contraseña, sin espacios ni tildes.")}</p>
            {error && <p role="alert">{error}</p>}
            <button className="gold-button" disabled={busy}>{busy ? t("Criando conta…", "Creating account…", "Creando cuenta…") : t("Criar conta", "Create account", "Crear cuenta")}</button>
          </form>
        </>
      )}
    </section>
  );
}
