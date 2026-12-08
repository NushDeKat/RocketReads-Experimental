/**
 * Server-signed session for /api/ai.
 *
 * The app has no user accounts yet (Supabase auth is only planned), so AI
 * routes require a cookie this server signed. The signing key stays on the
 * server. Production refuses to sign or accept sessions until AI_ROUTE_SECRET
 * is set, so a public deploy cannot leave the routes open.
 *
 * Indirect env access is deliberate: Next inlines literal process.env.NAME
 * references at build time, which would ignore a secret provided at runtime.
 */

export const AI_SESSION_COOKIE = "rr_ai_session";
export const AI_SESSION_TTL_SECONDS = 12 * 60 * 60;

const MIN_SECRET_LENGTH = 32;

/** Used only when NODE_ENV is not production. Not a credential. */
const DEV_ONLY_SECRET = "development-only-ai-route-secret-not-a-credential";

export interface SessionClaims {
  exp: number;
  n: string;
}

function readEnv(name: string): string | undefined {
  const value = (process as { env?: Record<string, string | undefined> }).env?.[name];
  return typeof value === "string" ? value : undefined;
}

export function resolveAiRouteSecret(source?: {
  AI_ROUTE_SECRET?: string;
  NODE_ENV?: string;
}): string | null {
  const configured = (source ? source.AI_ROUTE_SECRET : readEnv("AI_ROUTE_SECRET"))?.trim();
  const nodeEnv = source ? source.NODE_ENV : readEnv("NODE_ENV");
  if (configured && configured.length >= MIN_SECRET_LENGTH) return configured;
  if (nodeEnv !== "production") return DEV_ONLY_SECRET;
  return null;
}

export function sessionCookieOptions(secure: boolean): {
  httpOnly: true;
  sameSite: "lax";
  secure: boolean;
  path: string;
  maxAge: number;
} {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: AI_SESSION_TTL_SECONDS,
  };
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(value: string): Uint8Array {
  const remainder = value.length % 4;
  const pad = remainder === 0 ? "" : "=".repeat(4 - remainder);
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function hmacSha256(secret: string, data: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return new Uint8Array(signature);
}

export async function signSessionToken(
  secret: string,
  overrides?: Partial<SessionClaims>
): Promise<string> {
  const claims: SessionClaims = {
    exp: overrides?.exp ?? Math.floor(Date.now() / 1000) + AI_SESSION_TTL_SECONDS,
    n: overrides?.n ?? bytesToBase64Url(crypto.getRandomValues(new Uint8Array(16))),
  };
  const payload = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(claims)));
  const signature = bytesToBase64Url(await hmacSha256(secret, payload));
  return `${payload}.${signature}`;
}

export async function readSession(token: string, secret: string): Promise<SessionClaims | null> {
  const dot = token.indexOf(".");
  if (dot <= 0 || dot !== token.lastIndexOf(".")) return null;

  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  if (!payload || !signature) return null;

  let actual: Uint8Array;
  let expected: Uint8Array;
  try {
    actual = base64UrlToBytes(signature);
    expected = await hmacSha256(secret, payload);
  } catch {
    return null;
  }
  if (!timingSafeEqual(actual, expected)) return null;

  try {
    const parsed = JSON.parse(new TextDecoder().decode(base64UrlToBytes(payload))) as Partial<SessionClaims>;
    if (typeof parsed.exp !== "number" || !Number.isFinite(parsed.exp)) return null;
    if (typeof parsed.n !== "string" || parsed.n.length < 8 || parsed.n.length > 64) return null;

    const now = Math.floor(Date.now() / 1000);
    if (parsed.exp < now) return null;
    if (parsed.exp > now + AI_SESSION_TTL_SECONDS + 60) return null;
    return { exp: parsed.exp, n: parsed.n };
  } catch {
    return null;
  }
}
