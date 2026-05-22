/**
 * API Route: /api/placement
 *
 * GET  — Returns placement questions.
 * POST — Accepts placement answers, scores them, returns placement result.
 *
 * TODO: Add authentication (verify learner identity)
 * TODO: Save placement result to Supabase
 * TODO: Track placement analytics (time per question, retakes, etc.)
 */

import { NextRequest, NextResponse } from "next/server";
import {
  placementQuestions,
  scorePlacement,
  type PlacementAnswer,
} from "@/lib/reading-engine/placement";

// ─── GET — Return placement questions ─────────────────────────────────────────

export function GET() {
  return NextResponse.json({
    success: true,
    data: {
      questions: placementQuestions,
      totalQuestions: placementQuestions.length,
    },
  });
}

// ─── POST — Score placement answers ──────────────────────────────────────────

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // Validate answers array exists
  const { answers } = body as { answers?: PlacementAnswer[] };

  if (!answers || !Array.isArray(answers) || answers.length === 0) {
    return NextResponse.json(
      {
        success: false,
        error: "Missing or empty 'answers' array. Provide an array of { questionId, selectedIndex, correct } objects.",
      },
      { status: 400 }
    );
  }

  // Basic shape validation
  for (const answer of answers) {
    if (
      typeof answer.questionId !== "number" ||
      typeof answer.selectedIndex !== "number" ||
      typeof answer.correct !== "boolean"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Each answer must have: questionId (number), selectedIndex (number), correct (boolean).",
        },
        { status: 400 }
      );
    }
  }

  // Score the placement
  const result = scorePlacement(answers);

  // TODO: Save result to Supabase (learner_placements table)
  // TODO: Emit analytics event for placement completion
  // TODO: Trigger parent notification with placement summary

  return NextResponse.json({
    success: true,
    data: result,
  });
}
