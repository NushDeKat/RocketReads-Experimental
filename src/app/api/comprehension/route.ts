/**
 * API Route: /api/comprehension
 *
 * POST — Marks comprehension responses against mock story questions.
 *
 * Input body:
 *   storyId    — ID of the story
 *   learnerId  — ID of the learner
 *   responses  — Array of { questionId, selectedAnswer (index) }
 *
 * TODO: Add AI marking of spoken/free-text responses
 * TODO: Save comprehension responses to database (Supabase comprehension_responses table)
 * TODO: Feed results into teacher reporting and intervention grouping
 */

import { NextRequest, NextResponse } from "next/server";
import { getStoryById } from "@/lib/mock-data/stories";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { storyId, learnerId, responses } = body;

  // ── Validation ──────────────────────────────────────────────
  if (!storyId) {
    return NextResponse.json(
      { success: false, error: "storyId is required." },
      { status: 400 }
    );
  }

  if (!learnerId) {
    return NextResponse.json(
      { success: false, error: "learnerId is required." },
      { status: 400 }
    );
  }

  if (!Array.isArray(responses) || responses.length === 0) {
    return NextResponse.json(
      { success: false, error: "responses must be a non-empty array." },
      { status: 400 }
    );
  }

  // ── Fetch story questions ───────────────────────────────────
  const story = getStoryById(storyId);
  if (!story) {
    return NextResponse.json(
      { success: false, error: `Story with id "${storyId}" not found.` },
      { status: 404 }
    );
  }

  const questions = story.comprehensionQuestions;

  // ── Mark responses ──────────────────────────────────────────
  let correctCount = 0;

  const feedbackPerQuestion = questions.map((q) => {
    const response = responses.find(
      (r: { questionId: string; selectedAnswer: number }) =>
        r.questionId === q.id
    );
    const selectedAnswer = response?.selectedAnswer ?? -1;
    const isCorrect = selectedAnswer === q.correctAnswer;

    if (isCorrect) correctCount++;

    return {
      questionId: q.id,
      question: q.question,
      selectedAnswer,
      correctAnswer: q.correctAnswer,
      isCorrect,
      explanation: q.explanation,
      feedback: isCorrect
        ? "Great! You remembered the story."
        : "Almost. Let's think about the story again.",
    };
  });

  const totalQuestions = questions.length;
  const comprehensionPercentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // ── Learner-friendly message ────────────────────────────────
  let learnerMessage: string;
  if (comprehensionPercentage === 100) {
    learnerMessage = "Amazing! You remembered everything about the story!";
  } else if (comprehensionPercentage >= 75) {
    learnerMessage = "Great job! You understood most of the story.";
  } else if (comprehensionPercentage >= 50) {
    learnerMessage = "Good try! You're getting better at understanding stories.";
  } else {
    learnerMessage = "Nice effort! Let's read the story again together next time.";
  }

  // ── Reward values ───────────────────────────────────────────
  const starsEarned = comprehensionPercentage >= 75 ? 3 : comprehensionPercentage >= 50 ? 2 : 1;
  const rocketFuelEarned = Math.round(comprehensionPercentage * 0.5);
  const badgeEarned =
    comprehensionPercentage === 100 ? "comprehension-star" : null;

  return NextResponse.json({
    success: true,
    data: {
      totalQuestions,
      correctCount,
      comprehensionPercentage,
      feedbackPerQuestion,
      learnerMessage,
      rewards: {
        starsEarned,
        rocketFuelEarned,
        badgeEarned,
      },
    },
  });
}
