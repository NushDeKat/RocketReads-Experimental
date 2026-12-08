/**
 * API Route: /api/ai/tts-timed
 *
 * POST — Generates narration audio AND word-level timestamps.
 * Uses OpenAI TTS to produce audio, then Whisper to extract word timing.
 *
 * Input body:
 *   text  — The text to narrate                                     [required]
 *   voice — OpenAI voice id (nova, fable, shimmer, alloy, echo, onyx) [optional, default: nova]
 *
 * Response JSON:
 *   { success: true, audioBase64: string, words: { word: string, start: number, end: number }[] }
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAiSession } from "@/lib/ai/guard";
import { getOpenAI } from "@/lib/openai";
import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync } from "fs";
import { join } from "path";
import { randomUUID } from "crypto";

export const maxDuration = 60;

const ALLOWED_VOICES = ["nova", "fable", "shimmer", "alloy", "echo", "onyx"] as const;
type Voice = (typeof ALLOWED_VOICES)[number];

// Simple file-based cache to avoid redundant API calls
const CACHE_DIR = join(process.cwd(), "data", "tts-cache");

function getCacheKey(text: string, voice: string): string {
  // Simple hash from text + voice
  const crypto = require("crypto") as typeof import("crypto");
  return crypto.createHash("sha256").update(`${voice}:${text}`).digest("hex");
}

function getFromCache(key: string): { audioBase64: string; words: { word: string; start: number; end: number }[] } | null {
  const path = join(CACHE_DIR, `${key}.json`);
  if (existsSync(path)) {
    try {
      return JSON.parse(readFileSync(path, "utf-8"));
    } catch { /* ignore corrupt cache */ }
  }
  return null;
}

function writeToCache(key: string, data: { audioBase64: string; words: { word: string; start: number; end: number }[] }): void {
  try {
    mkdirSync(CACHE_DIR, { recursive: true });
    writeFileSync(join(CACHE_DIR, `${key}.json`), JSON.stringify(data));
  } catch { /* non-critical */ }
}

export async function POST(request: NextRequest) {
  const denied = await requireAiSession(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    const { text, voice = "nova" } = body;

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "text is required." },
        { status: 400 }
      );
    }

    if (text.length > 4000) {
      return NextResponse.json(
        { success: false, error: "text exceeds 4000 character limit." },
        { status: 400 }
      );
    }

    const selectedVoice: Voice = ALLOWED_VOICES.includes(voice as Voice)
      ? (voice as Voice)
      : "nova";

    // Check cache first
    const cacheKey = getCacheKey(text, selectedVoice);
    const cached = getFromCache(cacheKey);
    if (cached) {
      return NextResponse.json({ success: true, ...cached });
    }

    const openai = getOpenAI();

    // Step 1: Generate TTS audio
    const ttsResponse = await openai.audio.speech.create({
      model: "gpt-4o-mini-tts",
      voice: selectedVoice,
      input: text,
      response_format: "mp3",
      instructions:
        "Narrate in a warm, friendly storytelling tone suitable for young children aged 5-8. Read clearly and at a gentle pace.",
    });

    const audioBuffer = Buffer.from(await ttsResponse.arrayBuffer());
    const audioBase64 = audioBuffer.toString("base64");

    // Step 2: Transcribe with word-level timestamps using Whisper
    // Write audio to a temp file for the transcription API
    const tmpDir = join(process.cwd(), "data", "tmp");
    mkdirSync(tmpDir, { recursive: true });
    const tmpPath = join(tmpDir, `${randomUUID()}.mp3`);
    writeFileSync(tmpPath, audioBuffer);

    let words: { word: string; start: number; end: number }[] = [];

    try {
      const file = new File(
        [readFileSync(tmpPath)],
        "audio.mp3",
        { type: "audio/mpeg" }
      );

      const transcription = await openai.audio.transcriptions.create({
        model: "whisper-1",
        file,
        response_format: "verbose_json",
        timestamp_granularities: ["word"],
      });

      // Extract word timestamps from the response
      if (transcription.words && Array.isArray(transcription.words)) {
        words = transcription.words.map((w) => ({
          word: w.word,
          start: w.start,
          end: w.end,
        }));
      }
    } finally {
      // Clean up temp file
      try { unlinkSync(tmpPath); } catch { /* ignore */ }
    }

    // Cache the result
    const result = { audioBase64, words };
    writeToCache(cacheKey, result);

    return NextResponse.json({ success: true, ...result });
  } catch (err) {
    console.error("[tts-timed] error:", err);
    return NextResponse.json(
      { success: false, error: "Timed TTS generation failed. Please try again." },
      { status: 500 }
    );
  }
}
