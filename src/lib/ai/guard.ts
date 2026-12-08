import { NextRequest, NextResponse } from "next/server";
import { bodyLimitFor } from "@/lib/ai/limits";
import { limitsFor, takeToken } from "@/lib/ai/rate-limit";
import { AI_SESSION_COOKIE, readSession, resolveAiRouteSecret } from "@/lib/ai/session";

export function clientIp(request: NextRequest): string {
  const platformIp = (request as NextRequest & { ip?: string | null }).ip;
  if (platformIp) return platformIp;

  // Prefer the proxy-set address. The left-most X-Forwarded-For hop is
  // client-controlled, so it is not used as a rate-limit key.
  const realIp = request.headers.get("x-real-ip")?.split(",")[0]?.trim();
  if (realIp) return realIp;

  return "unknown";
}

function jsonError(status: number, error: string, retryAfterSeconds?: number): NextResponse {
  const headers: Record<string, string> = { "Cache-Control": "private, no-store" };
  if (retryAfterSeconds) headers["Retry-After"] = String(retryAfterSeconds);
  return NextResponse.json({ success: false, error }, { status, headers });
}

/**
 * Auth and body-size check shared by the request proxy and each AI route handler.
 * Returns a response when the request must stop, or null when it may continue.
 * Does not consume a rate-limit token (the proxy does that once).
 */
export async function requireAiSession(request: NextRequest): Promise<NextResponse | null> {
  const secret = resolveAiRouteSecret();
  if (!secret) {
    return jsonError(503, "AI routes are disabled.");
  }

  const method = request.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
    const declared = request.headers.get("content-length");
    if (declared === null) {
      return jsonError(411, "Content-Length required.");
    }
    if (!/^\d+$/.test(declared)) {
      return jsonError(400, "Invalid Content-Length.");
    }
    const size = Number(declared);
    if (size > bodyLimitFor(request.nextUrl.pathname)) {
      return jsonError(413, "Request body is too large.");
    }
  }

  const token = request.cookies.get(AI_SESSION_COOKIE)?.value;
  if (!token || !(await readSession(token, secret))) {
    return jsonError(401, "Authentication required.");
  }

  return null;
}

/**
 * Full gate for /api/ai: session, body size, and rate limit.
 */
export async function guardAiRoute(request: NextRequest): Promise<NextResponse> {
  const denied = await requireAiSession(request);
  if (denied) {
    if (denied.status === 401) {
      const anon = takeToken(`anon:${clientIp(request)}`, 120, 60_000);
      if (!anon.ok) {
        return jsonError(429, "Too many requests. Please wait and try again.", anon.retryAfterSeconds);
      }
    }
    return denied;
  }

  const rule = limitsFor(request.nextUrl.pathname);
  const ip = clientIp(request);
  const token = request.cookies.get(AI_SESSION_COOKIE)?.value ?? "";
  const secret = resolveAiRouteSecret();
  const session = secret ? await readSession(token, secret) : null;
  const clientKey =
    ip === "unknown" && session ? `session:${session.n}:${rule.bucket}` : `ip:${ip}:${rule.bucket}`;

  const perClient = takeToken(clientKey, rule.ipLimit, rule.windowMs);
  if (!perClient.ok) {
    return jsonError(429, "Too many requests. Please wait and try again.", perClient.retryAfterSeconds);
  }

  const global = takeToken(`global:${rule.bucket}`, rule.globalLimit, rule.windowMs);
  if (!global.ok) {
    return jsonError(429, "Too many requests. Please wait and try again.", global.retryAfterSeconds);
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
