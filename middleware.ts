import { readLanguage } from "@/lib/language";
import { isMobileClient } from "@/lib/mobileClient";
import { NextResponse, type NextRequest } from "next/server";

const publicRoutes = new Set(["/", "/home", "/info", "/login", "/register", "/ranking", "/ranking/cp", "/ranking/guilds", "/ranking/pk", "/ranking/bosses", "/ranking/tower", "/ranking/coliseum", "/events", "/mobile", "/vip", "/guides", "/drops", "/balance", "/account", "/robots.txt", "/sitemap.xml", "/img/mekka-mu-online-classica.png"]);
const authRoutes = new Set(["callback/credentials", "csrf", "error", "providers", "session", "signin", "signout"]);

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isAuthRoute = path.startsWith("/api/auth/") && authRoutes.has(path.slice("/api/auth/".length));
  if (publicRoutes.has(path) || /^\/guides\/[a-z-]+$/.test(path) || /^\/img\/game\/[a-z0-9-]+\.jpg$/.test(path) || isAuthRoute) {
    const headers = new Headers(request.headers);
    headers.delete("x-mekka-language");
    const language = readLanguage(request.nextUrl.searchParams.get("lang"));
    if (language) headers.set("x-mekka-language", language);
    if (path === "/home") {
      const destination = request.nextUrl.clone();
      destination.pathname = "/";
      return NextResponse.rewrite(destination, { request: { headers } });
    }
    return NextResponse.next({ request: { headers } });
  }

  if (path === "/api/register" && process.env.MEKKA_REGISTER_ORIGIN) {
    return NextResponse.rewrite(new URL(path, process.env.MEKKA_REGISTER_ORIGIN));
  }

  if ((path === "/game" || path === "/game/") && isMobileClient(request.headers)) {
    const response = NextResponse.redirect(new URL("/mobile", request.url));
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  if (path === "/game" && process.env.MEKKA_GAME_ORIGIN) {
    return NextResponse.redirect(new URL(path, process.env.MEKKA_GAME_ORIGIN));
  }

  return new NextResponse(null, { status: 404 });
}

export const config = { matcher: ["/((?!_next/).*)"] };
