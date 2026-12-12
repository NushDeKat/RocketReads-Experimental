import assert from "node:assert/strict";
import path from "node:path";
import { afterEach, test } from "node:test";
import { bodyLimitFor } from "./limits.ts";
import { limitsFor, resetRateLimits, takeToken } from "./rate-limit.ts";
import {
  AI_SESSION_TTL_SECONDS,
  readSession,
  resolveAiRouteSecret,
  signSessionToken,
} from "./session.ts";
import { isSafeStoryId, storyJsonPath } from "../story-storage.ts";

const SECRET = "test-secret-that-is-long-enough-for-hmac";

afterEach(() => {
  resetRateLimits();
});

test("session token round-trips and rejects tampering", async () => {
  const token = await signSessionToken(SECRET);
  const claims = await readSession(token, SECRET);
  assert.ok(claims);
  assert.ok(claims.exp > Math.floor(Date.now() / 1000));

  assert.equal(await readSession(token, "another-secret-that-is-long-enough"), null);
  assert.equal(await readSession(`${token}x`, SECRET), null);

  const [payload, signature] = token.split(".");
  const flipped = signature.slice(0, -1) + (signature.endsWith("a") ? "b" : "a");
  assert.equal(await readSession(`${payload}.${flipped}`, SECRET), null);
});

test("expired and over-long sessions are rejected", async () => {
  const expired = await signSessionToken(SECRET, { exp: Math.floor(Date.now() / 1000) - 10 });
  assert.equal(await readSession(expired, SECRET), null);

  const forever = await signSessionToken(SECRET, {
    exp: Math.floor(Date.now() / 1000) + AI_SESSION_TTL_SECONDS + 3600,
  });
  assert.equal(await readSession(forever, SECRET), null);
});

test("production requires a long AI_ROUTE_SECRET", () => {
  assert.equal(resolveAiRouteSecret({ NODE_ENV: "production" }), null);
  assert.equal(
    resolveAiRouteSecret({ NODE_ENV: "production", AI_ROUTE_SECRET: "too-short" }),
    null
  );
  assert.equal(
    resolveAiRouteSecret({ NODE_ENV: "production", AI_ROUTE_SECRET: "x".repeat(32) }),
    "x".repeat(32)
  );
});

test("development can run without a configured secret", () => {
  const secret = resolveAiRouteSecret({ NODE_ENV: "development" });
  assert.ok(secret);
  assert.equal(secret.includes("sk-"), false);
});

test("rate limit blocks once the window is full", () => {
  const first = takeToken("ip:test", 2, 60_000, 1_000);
  const second = takeToken("ip:test", 2, 60_000, 1_100);
  const third = takeToken("ip:test", 2, 60_000, 1_200);
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  assert.equal(third.ok, false);
  assert.ok(third.retryAfterSeconds > 0);

  const later = takeToken("ip:test", 2, 60_000, 1_000 + 60_000);
  assert.equal(later.ok, true);
});

test("story generation is capped tighter than narration", () => {
  const story = limitsFor("/api/ai/generate-story");
  const tts = limitsFor("/api/ai/tts");
  assert.ok(story.ipLimit < tts.ipLimit);
  assert.ok(story.globalLimit < tts.globalLimit);
  assert.equal(bodyLimitFor("/api/ai/tts-timed") > bodyLimitFor("/api/ai/tts"), true);
  assert.ok(bodyLimitFor("/api/ai/assess-reading") > 1024 * 1024);
});

test("story ids cannot escape the stories directory", () => {
  assert.equal(isSafeStoryId("ai-1778156732458"), true);
  assert.equal(isSafeStoryId("../.env"), false);
  assert.equal(isSafeStoryId("..%2F.env"), false);
  assert.equal(isSafeStoryId("ai-1/../../.env.local"), false);
  assert.equal(isSafeStoryId(""), false);
  assert.equal(isSafeStoryId(".hidden"), false);

  const resolved = storyJsonPath("ai-1778156732458");
  assert.ok(resolved);
  assert.equal(
    resolved.startsWith(path.resolve(process.cwd(), "data", "stories") + path.sep),
    true
  );
  assert.equal(storyJsonPath("../.env"), null);
  assert.equal(storyJsonPath("ai-1/../../.env.local"), null);
});
