/**
 * API Route: /api/ai/tts
 *
 * POST — Converts text to speech using OpenAI's gpt-4o-mini-tts model.
 * Returns an audio/mpeg stream for immediate playback.
 *
 * Input body:
 *   text  — The text to narrate                                     [required]
 *   voice — OpenAI voice id (nova, fable, shimmer, alloy, echo, onyx) [optional, default: nova]
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAiSession } from "@/lib/ai/guard";
import { getOpenAI } from "@/lib/openai";

// Allow up to 30s for TTS generation
export const maxDuration = 30;

const ALLOWED_VOICES = ["nova", "fable", "shimmer", "alloy", "echo", "onyx"] as const;
type Voice = (typeof ALLOWED_VOICES)[number];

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

    if (text.length > 2000) {
      return NextResponse.json(
        { success: false, error: "text exceeds 2000 character limit." },
        { status: 400 }
      );
    }

    const selectedVoice: Voice = ALLOWED_VOICES.includes(voice as Voice)
      ? (voice as Voice)
      : "nova";

    const response = await getOpenAI().audio.speech.create({
      model: "gpt-4o-mini-tts",
      voice: selectedVoice,
      input: text,
      response_format: "mp3",
      instructions: "Narrate in a warm, friendly storytelling tone suitable for young children aged 5-8. Read clearly and at a gentle pace.",
    });

    // Stream the audio response back to the client
    const audioBuffer = Buffer.from(await response.arrayBuffer());

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.length.toString(),
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("[tts] error:", err);
    return NextResponse.json(
      { success: false, error: "Text-to-speech failed. Please try again." },
      { status: 500 }
    );
  }
}
