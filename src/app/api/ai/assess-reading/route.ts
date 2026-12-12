/**
 * API Route: /api/ai/assess-reading
 *
 * POST — Accepts a student's voice recording + the expected text,
 * transcribes via Whisper, and returns reading assessment metrics.
 *
 * Input: FormData with:
 *   audio     — audio file (webm, mp4, etc.)
 *   text      — the expected story page text
 *   wordCount — total words in the page
 *
 * Output: { success, transcript, words[], wordsCorrectPerMinute,
 *           accuracyPercentage, durationSeconds, wordResults[] }
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAiSession } from "@/lib/ai/guard";
import { getOpenAI } from "@/lib/openai";
import { writeFileSync, readFileSync, unlinkSync, mkdirSync } from "fs";
import { join } from "path";
import { randomUUID } from "crypto";

const MAX_AUDIO_BYTES = 2 * 1024 * 1024;
const MAX_EXPECTED_TEXT = 4_000;
const ALLOWED_AUDIO_TYPES = new Set([
  "",
  "audio/webm",
  "audio/mp4",
  "audio/mpeg",
  "audio/wav",
  "audio/wave",
  "audio/x-wav",
  "audio/ogg",
  "video/webm",
  "application/octet-stream",
]);

function normalizeWord(w: string): string {
  return w.toLowerCase().replace(/[^a-z']/g, "");
}

export async function POST(request: NextRequest) {
  const denied = await requireAiSession(request);
  if (denied) return denied;

  try {
    const formData = await request.formData();
    const audioEntry = formData.get("audio");
    const expectedText = formData.get("text");

    if (!(audioEntry instanceof File)) {
      return NextResponse.json(
        { success: false, error: "audio file is required." },
        { status: 400 }
      );
    }
    const audioFile = audioEntry;

    if (audioFile.size <= 0 || audioFile.size > MAX_AUDIO_BYTES) {
      return NextResponse.json(
        { success: false, error: "Audio must be a recording under 2 MB." },
        { status: 413 }
      );
    }

    const mime = (audioFile.type || "").split(";")[0].trim().toLowerCase();
    if (!ALLOWED_AUDIO_TYPES.has(mime)) {
      return NextResponse.json(
        { success: false, error: "Unsupported audio type." },
        { status: 400 }
      );
    }

    if (typeof expectedText !== "string" || expectedText.trim().length === 0 || expectedText.length > MAX_EXPECTED_TEXT) {
      return NextResponse.json(
        { success: false, error: "text is required and must be 4000 characters or fewer." },
        { status: 400 }
      );
    }

    const openai = getOpenAI();

    // Write audio to temp file for Whisper
    const tmpDir = join(process.cwd(), "data", "tmp");
    mkdirSync(tmpDir, { recursive: true });

    // Determine extension from MIME type
    const mimeType = audioFile.type || "audio/webm";
    const ext = mimeType.includes("mp4") ? "mp4" : mimeType.includes("wav") ? "wav" : "webm";
    const tmpPath = join(tmpDir, `${randomUUID()}.${ext}`);

    const audioBuffer = Buffer.from(await audioFile.arrayBuffer());
    if (audioBuffer.byteLength <= 0 || audioBuffer.byteLength > MAX_AUDIO_BYTES) {
      return NextResponse.json(
        { success: false, error: "Audio must be a recording under 2 MB." },
        { status: 413 }
      );
    }
    writeFileSync(tmpPath, audioBuffer);

    let transcript = "";
    let words: { word: string; start: number; end: number }[] = [];
    let durationSeconds = 0;

    try {
      const file = new File(
        [readFileSync(tmpPath)],
        `recording.${ext}`,
        { type: mimeType }
      );

      const transcription = await openai.audio.transcriptions.create({
        model: "whisper-1",
        file,
        response_format: "verbose_json",
        timestamp_granularities: ["word"],
      });

      transcript = transcription.text ?? "";

      if (transcription.words && Array.isArray(transcription.words)) {
        words = transcription.words.map((w) => ({
          word: w.word,
          start: w.start,
          end: w.end,
        }));
      }

      // Duration = end time of last word (or fallback from transcription)
      if (words.length > 0) {
        durationSeconds = Math.ceil(words[words.length - 1].end);
      } else if (transcription.duration) {
        durationSeconds = Math.ceil(transcription.duration);
      }
    } finally {
      try { unlinkSync(tmpPath); } catch { /* ignore */ }
    }

    // ── Compare transcription to expected text ──────────────────
    const expectedWords = expectedText.split(/\s+/).filter(Boolean);
    const spokenWords = words.length > 0
      ? words.map((w) => w.word)
      : transcript.split(/\s+/).filter(Boolean);

    // Simple word-level comparison using normalized forms
    const expectedNorm = expectedWords.map(normalizeWord);
    const spokenNorm = spokenWords.map(normalizeWord);

    // Build word results by matching expected words in order
    const wordResults: { word: string; spoken: string | null; correct: boolean }[] = [];
    let spokenIdx = 0;
    let correctCount = 0;

    for (let i = 0; i < expectedNorm.length; i++) {
      const expected = expectedNorm[i];
      if (!expected) continue; // skip empty after normalization

      // Try to find a match within a small window ahead in spoken words
      let matched = false;
      for (let j = spokenIdx; j < Math.min(spokenIdx + 3, spokenNorm.length); j++) {
        if (spokenNorm[j] === expected) {
          wordResults.push({ word: expectedWords[i], spoken: spokenWords[j], correct: true });
          correctCount++;
          spokenIdx = j + 1;
          matched = true;
          break;
        }
      }
      if (!matched) {
        const spoken = spokenIdx < spokenNorm.length ? spokenWords[spokenIdx] : null;
        // Check if current spoken word matches (mispronunciation)
        if (spoken && spokenNorm[spokenIdx] === expected) {
          wordResults.push({ word: expectedWords[i], spoken, correct: true });
          correctCount++;
          spokenIdx++;
        } else {
          wordResults.push({ word: expectedWords[i], spoken: spoken ?? null, correct: false });
          if (spoken) spokenIdx++;
        }
      }
    }

    const totalExpected = expectedWords.filter((w) => normalizeWord(w).length > 0).length;
    const accuracyPercentage = totalExpected > 0
      ? Math.round((correctCount / totalExpected) * 100)
      : 0;

    // WPM = correct words / duration in minutes
    const minutes = Math.max(durationSeconds / 60, 0.1);
    const wordsCorrectPerMinute = Math.round(correctCount / minutes);

    return NextResponse.json({
      success: true,
      transcript,
      words,
      durationSeconds,
      wordsCorrectPerMinute,
      accuracyPercentage,
      correctCount,
      totalExpected,
      wordResults,
    });
  } catch (err) {
    console.error("[assess-reading] error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to assess reading. Please try again." },
      { status: 500 }
    );
  }
}
