import { authOptions } from "@/lib/auth";
import NextAuth from "next-auth";
import { NextResponse, type NextRequest } from "next/server";

const handler = NextAuth(authOptions);
const attemptWindowMs = 60_000;
const attemptsPerIp = 10;
const maxTrackedIps = 10_000;
const attempts = new Map<string, number>();
let windowEndsAt = 0;

export { handler as GET };

export async function POST(request: NextRequest, context: { params: Promise<{ nextauth: string[] }> }) {
  const path = (await context.params).nextauth.join("/");
  if (path === "callback/credentials" && process.env.MEKKA_TRUST_PORTAL_PROXY === "1") {
    const ip = request.headers.get("x-mekka-client-ip");
    if (!ip) return NextResponse.json({ error: "LoginUnavailable" }, { status: 503 });

    const now = Date.now();
    if (now >= windowEndsAt) {
      attempts.clear();
      windowEndsAt = now + attemptWindowMs;
    }
    const count = attempts.get(ip) ?? 0;
    if (count >= attemptsPerIp || (count === 0 && attempts.size >= maxTrackedIps)) {
      return NextResponse.json({ error: "TooManyRequests" }, {
        status: 429,
        headers: { "Retry-After": String(Math.ceil((windowEndsAt - now) / 1000)) },
      });
    }
    attempts.set(ip, count + 1);
  }
  return handler(request, context);
}
