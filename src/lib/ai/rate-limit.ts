/**
 * Best-effort in-memory rate limiter for a single server process.
 * A horizontally scaled deploy should replace this with a shared store;
 * the global ceiling still caps spend on each instance.
 */

export interface RateLimitResult {
  ok: boolean;
  retryAfterSeconds: number;
}

interface RateRule {
  bucket: string;
  /** Requests allowed for one client in the window. */
  ipLimit: number;
  /** Requests allowed for the whole process in the window. */
  globalLimit: number;
  windowMs: number;
}

const MINUTE = 60_000;

const buckets = new Map<string, number[]>();
const MAX_KEYS = 10_000;

export function limitsFor(pathname: string): RateRule {
  if (pathname.startsWith("/api/ai/generate-story")) {
    // Image generation is the expensive call. One site can still run a small class session.
    return { bucket: "generate-story", ipLimit: 20, globalLimit: 80, windowMs: 60 * MINUTE };
  }
  if (pathname.startsWith("/api/ai/tts-timed")) {
    return { bucket: "tts-timed", ipLimit: 60, globalLimit: 400, windowMs: 10 * MINUTE };
  }
  if (pathname.startsWith("/api/ai/tts")) {
    // Exercise phoneme playback issues one request per sound.
    return { bucket: "tts", ipLimit: 240, globalLimit: 2_000, windowMs: 10 * MINUTE };
  }
  if (pathname.startsWith("/api/ai/assess-reading")) {
    return { bucket: "assess-reading", ipLimit: 40, globalLimit: 300, windowMs: 10 * MINUTE };
  }
  return { bucket: "ai-other", ipLimit: 120, globalLimit: 800, windowMs: 10 * MINUTE };
}

export function takeToken(key: string, limit: number, windowMs: number, now = Date.now()): RateLimitResult {
  const start = now - windowMs;
  let hits = buckets.get(key);
  if (!hits) {
    if (buckets.size >= MAX_KEYS) {
      const drop = Math.ceil(MAX_KEYS / 10);
      const keys = buckets.keys();
      for (let i = 0; i < drop; i++) {
        const oldest = keys.next().value;
        if (typeof oldest === "string") buckets.delete(oldest);
      }
    }
    hits = [];
    buckets.set(key, hits);
  }

  let stale = 0;
  while (stale < hits.length && hits[stale] <= start) stale++;
  if (stale > 0) hits.splice(0, stale);

  if (hits.length >= limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((hits[0] + windowMs - now) / 1000));
    return { ok: false, retryAfterSeconds };
  }

  hits.push(now);
  return { ok: true, retryAfterSeconds: 0 };
}

/** Test helper. */
export function resetRateLimits(): void {
  buckets.clear();
}
