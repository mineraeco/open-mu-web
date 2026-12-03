import LoginForm from "../_components/(sections)/(section1NewsAndUserPanel)/LoginForm";
import { copy } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";

export default async function LoginPage() {
  const language = await getLanguage();
  return (
    <section className="panel account-panel">
      <h1>{copy(language, "Entrar", "Sign in", "Iniciar sesión")}</h1>
      <p>{copy(language, "Use o mesmo usuário e senha do jogo.", "Use your game username and password.", "Usa el mismo usuario y contraseña del juego.")}</p>
      <LoginForm />
    </section>
  );
}
