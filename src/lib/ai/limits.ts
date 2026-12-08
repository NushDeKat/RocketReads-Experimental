const KB = 1024;
const MB = 1024 * KB;

const BODY_LIMITS: Record<string, number> = {
  "/api/ai/assess-reading": 3 * MB,
  "/api/ai/tts-timed": 16 * KB,
  "/api/ai/tts": 8 * KB,
  "/api/ai/generate-story": 8 * KB,
  "/api/ai/parent-report": 4 * KB,
  "/api/ai/reading-coach": 4 * KB,
  "/api/ai/teacher-recommendation": 8 * KB,
  "/api/ai/saved-stories": KB,
};

const DEFAULT_BODY_LIMIT = 8 * KB;

export function bodyLimitFor(pathname: string): number {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  let best = DEFAULT_BODY_LIMIT;
  let bestLength = -1;
  for (const [prefix, limit] of Object.entries(BODY_LIMITS)) {
    if ((path === prefix || path.startsWith(`${prefix}/`)) && prefix.length > bestLength) {
      best = limit;
      bestLength = prefix.length;
    }
  }
  return best;
}
