/**
 * API Route: /api/ai/reading-coach
 *
 * POST — Returns mock AI Reading Co-Pilot responses.
 *
 * Input body:
 *   learnerId    — ID of the learner
 *   storyId      — ID of the story being read
 *   selectedWord — (optional) Word the learner tapped for help
 *   readingState — Current state: "listening" | "paused" | "struggling" | "finished"
 *   supportType  — Type of support needed: "encouragement" | "sound-it-out" |
 *                  "try-again" | "comprehension" | "celebration"
 *
 * TODO: Replace with real voice conversation (Whisper + TTS pipeline)
 * TODO: Integrate AgenticONE-style speech-to-speech for live coaching
 * TODO: Add safety boundaries — block inappropriate learner input, keep responses child-safe
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAiSession } from "@/lib/ai/guard";

type SupportType =
  | "encouragement"
  | "sound-it-out"
  | "try-again"
  | "comprehension"
  | "celebration";

type ReadingState = "listening" | "paused" | "struggling" | "finished";

interface CoachResponse {
  message: string;
  suggestedAction: string;
  audioPlaceholder: string;
  supportLevel: "gentle" | "moderate" | "strong";
}

const RESPONSES: Record<SupportType, CoachResponse[]> = {
  encouragement: [
    {
      message: "You're doing great! Keep going.",
      suggestedAction: "continue-reading",
      audioPlaceholder: "audio://encouragement-01.mp3",
      supportLevel: "gentle",
    },
    {
      message: "I love how you're reading! You sound like a real astronaut.",
      suggestedAction: "continue-reading",
      audioPlaceholder: "audio://encouragement-02.mp3",
      supportLevel: "gentle",
    },
    {
      message: "Wow, you read that really well. Ready for the next part?",
      suggestedAction: "next-section",
      audioPlaceholder: "audio://encouragement-03.mp3",
      supportLevel: "gentle",
    },
  ],
  "sound-it-out": [
    {
      message: "Let's break that word into sounds. Listen carefully...",
      suggestedAction: "phonics-help",
      audioPlaceholder: "audio://sound-it-out-01.mp3",
      supportLevel: "moderate",
    },
    {
      message: "Try saying each sound slowly. You've got this!",
      suggestedAction: "phonics-help",
      audioPlaceholder: "audio://sound-it-out-02.mp3",
      supportLevel: "moderate",
    },
    {
      message: "Start with the first sound. What letter do you see?",
      suggestedAction: "phonics-help",
      audioPlaceholder: "audio://sound-it-out-03.mp3",
      supportLevel: "strong",
    },
  ],
  "try-again": [
    {
      message: "Almost! Let's try that word one more time.",
      suggestedAction: "retry-word",
      audioPlaceholder: "audio://try-again-01.mp3",
      supportLevel: "moderate",
    },
    {
      message: "Good try! Listen to me say it, then you try again.",
      suggestedAction: "model-word",
      audioPlaceholder: "audio://try-again-02.mp3",
      supportLevel: "moderate",
    },
    {
      message: "That was close. Let's slow down and try together.",
      suggestedAction: "retry-word",
      audioPlaceholder: "audio://try-again-03.mp3",
      supportLevel: "strong",
    },
  ],
  comprehension: [
    {
      message: "What do you think happened in that part of the story?",
      suggestedAction: "ask-comprehension",
      audioPlaceholder: "audio://comprehension-01.mp3",
      supportLevel: "gentle",
    },
    {
      message: "Can you tell me who the story is about?",
      suggestedAction: "ask-comprehension",
      audioPlaceholder: "audio://comprehension-02.mp3",
      supportLevel: "moderate",
    },
    {
      message: "Think about what the character did. Why did they do that?",
      suggestedAction: "ask-comprehension",
      audioPlaceholder: "audio://comprehension-03.mp3",
      supportLevel: "moderate",
    },
  ],
  celebration: [
    {
      message: "Amazing reading! You finished the whole story!",
      suggestedAction: "show-rewards",
      audioPlaceholder: "audio://celebration-01.mp3",
      supportLevel: "gentle",
    },
    {
      message: "You did it! Your rocket is zooming to the next planet!",
      suggestedAction: "show-rewards",
      audioPlaceholder: "audio://celebration-02.mp3",
      supportLevel: "gentle",
    },
    {
      message: "What a superstar reader! Ready for your story questions?",
      suggestedAction: "start-comprehension",
      audioPlaceholder: "audio://celebration-03.mp3",
      supportLevel: "gentle",
    },
  ],
};

export async function POST(request: NextRequest) {
  const denied = await requireAiSession(request);
  if (denied) return denied;

  const body = await request.json();
  const { learnerId, storyId, selectedWord, readingState, supportType } = body;

  // ── Validation ──────────────────────────────────────────────
  if (!learnerId) {
    return NextResponse.json(
      { success: false, error: "learnerId is required." },
      { status: 400 }
    );
  }

  if (!storyId) {
    return NextResponse.json(
      { success: false, error: "storyId is required." },
      { status: 400 }
    );
  }

  // ── Determine support type ──────────────────────────────────
  const resolvedType: SupportType = supportType || inferSupportType(readingState);
  const options = RESPONSES[resolvedType] || RESPONSES.encouragement;
  const response = options[Math.floor(Math.random() * options.length)];

  // If a specific word was selected, enrich the sound-it-out message
  const tappedWord = typeof selectedWord === "string" ? selectedWord.trim().slice(0, 64) : "";
  let enrichedMessage = response.message;
  if (tappedWord && resolvedType === "sound-it-out") {
    enrichedMessage = `Let's sound out "${tappedWord}". Break it into parts and try each sound.`;
  }

  return NextResponse.json({
    success: true,
    data: {
      message: enrichedMessage,
      suggestedAction: response.suggestedAction,
      audioPlaceholder: response.audioPlaceholder,
      supportLevel: response.supportLevel,
      context: {
        learnerId,
        storyId,
        selectedWord: tappedWord || null,
        readingState: readingState || "listening",
        supportType: resolvedType,
      },
    },
  });
}

// ── Helpers ───────────────────────────────────────────────────

function inferSupportType(readingState?: ReadingState): SupportType {
  switch (readingState) {
    case "struggling":
      return "try-again";
    case "finished":
      return "celebration";
    case "paused":
      return "encouragement";
    case "listening":
    default:
      return "encouragement";
  }
}
