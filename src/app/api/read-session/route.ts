/**
 * API Route: /api/read-session
 *
 * POST — Scores a simulated reading session.
 *
 * Input body:
 *   learnerId          — ID of the learner
 *   storyId            — ID of the story read
 *   simulatedReadData  — Object with readingDurationSeconds, comprehensionCorrect,
 *                        comprehensionTotal, completed
 *
 * TODO: Replace simulated scoring with real microphone processing
 * TODO: Integrate speech-to-text (Whisper / Azure Speech) for actual word recognition
 * TODO: Add word-level alignment to track per-word accuracy and hesitations
 * TODO: Save reading session to database (Supabase reading_sessions table)
 */

import { NextRequest, NextResponse } from "next/server";
import { scoreReadSession } from "@/lib/reading-engine/scoring";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { learnerId, storyId, simulatedReadData } = body;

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

  // ── Build scoring input ─────────────────────────────────────
  const input = {
    learnerId,
    storyId,
    readingDurationSeconds: simulatedReadData?.readingDurationSeconds ?? 120,
    comprehensionCorrect: simulatedReadData?.comprehensionCorrect ?? 0,
    comprehensionTotal: simulatedReadData?.comprehensionTotal ?? 0,
    completed: simulatedReadData?.completed ?? true,
  };

  // ── Score the session ───────────────────────────────────────
  const result = scoreReadSession(input);

  return NextResponse.json({
    success: true,
    data: {
      score: {
        wordsRead: result.wordsRead,
        wordsCorrectPerMinute: result.wordsCorrectPerMinute,
        accuracyPercentage: result.accuracyPercentage,
        fluencyScore: result.fluencyScore,
        comprehensionScore: result.comprehensionScore,
        supportFlags: result.supportFlags,
      },
      learnerFeedback: result.learnerFeedback,
      rewards: result.rewardValues,
      parentSummary: result.parentSummary,
      teacherSummary: result.teacherSummary,
    },
  });
}
