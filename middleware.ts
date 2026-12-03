import { NextResponse, type NextRequest } from "next/server";

const publicRoutes = new Set(["/", "/info", "/login", "/register", "/ranking", "/events", "/vip", "/guides", "/account", "/img/mekka-mu-online-classica.png"]);
const authRoutes = new Set(["callback/credentials", "csrf", "error", "providers", "session", "signin", "signout"]);

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isAuthRoute = path.startsWith("/api/auth/") && authRoutes.has(path.slice("/api/auth/".length));
  if (publicRoutes.has(path) || /^\/guides\/[a-z-]+$/.test(path) || isAuthRoute) {
    return NextResponse.next();
  }

  if (path === "/api/register" && process.env.MEKKA_REGISTER_ORIGIN) {
    return NextResponse.rewrite(new URL(path, process.env.MEKKA_REGISTER_ORIGIN));
  }

  if (path === "/game" && process.env.MEKKA_GAME_ORIGIN) {
    return NextResponse.redirect(new URL(path, process.env.MEKKA_GAME_ORIGIN));
  }

  return new NextResponse(null, { status: 404 });
}

export const config = { matcher: ["/((?!_next/).*)"] };
