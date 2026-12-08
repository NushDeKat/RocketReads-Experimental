import { NextRequest, NextResponse } from "next/server";
import { guardAiRoute } from "@/lib/ai/guard";
import {
  AI_SESSION_COOKIE,
  readSession,
  resolveAiRouteSecret,
  sessionCookieOptions,
  signSessionToken,
} from "@/lib/ai/session";

/**
 * Issues the AI session cookie on app pages, and blocks /api/ai unless that
 * cookie is valid. Callers that never load the app do not receive a cookie.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/api/ai" || pathname.startsWith("/api/ai/")) {
    return guardAiRoute(request);
  }

  const secret = resolveAiRouteSecret();
  if (!secret) return NextResponse.next();

  const existing = request.cookies.get(AI_SESSION_COOKIE)?.value;
  if (existing && (await readSession(existing, secret))) {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  response.cookies.set(
    AI_SESSION_COOKIE,
    await signSessionToken(secret),
    sessionCookieOptions(request.nextUrl.protocol === "https:")
  );
  return response;
}

export const config = {
  matcher: [
    "/api/ai",
    "/api/ai/:path*",
    "/((?!api/|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
