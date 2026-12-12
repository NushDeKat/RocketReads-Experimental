/**
 * API Route: /api/ai/parent-report
 *
 * POST — Returns a mock AI-generated parent report.
 *
 * Input body:
 *   learnerId — ID of the learner
 *   weekStart — Start of the reporting week (ISO date string)
 *   weekEnd   — End of the reporting week (ISO date string)
 *
 * TODO: Replace with real AI report generation (OpenAI / Anthropic)
 * TODO: Aggregate actual data from reading sessions, comprehension scores, missions
 * TODO: Add parent notification delivery (email / push / in-app)
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAiSession } from "@/lib/ai/guard";
import { getLearnerById } from "@/lib/mock-data/learners";

export async function POST(request: NextRequest) {
  const denied = await requireAiSession(request);
  if (denied) return denied;

  const body = await request.json();
  const { learnerId, weekStart, weekEnd } = body;

  // ── Validation ──────────────────────────────────────────────
  if (!learnerId) {
    return NextResponse.json(
      { success: false, error: "learnerId is required." },
      { status: 400 }
    );
  }

  const learner = getLearnerById(learnerId);
  if (!learner) {
    return NextResponse.json(
      { success: false, error: `Learner with id "${learnerId}" not found.` },
      { status: 404 }
    );
  }

  // ── Mock parent report ──────────────────────────────────────
  const name = learner.name;
  const strengths = learner.strengths;
  const gaps = learner.skillGaps;

  const report = {
    warmSummary: `${name} had a wonderful reading week! They completed ${learner.storiesCompleted} stories and spent ${learner.readingMinutesThisWeek} minutes reading. Their confidence is growing every day.`,

    whatImproved: strengths.length > 0
      ? `${name} is getting stronger at ${strengths.slice(0, 2).join(" and ")}. Keep celebrating these wins!`
      : `${name} is making steady progress across all reading skills.`,

    whatNeedsPractice: gaps.length > 0
      ? `${name} would benefit from more practice with ${gaps.slice(0, 2).join(" and ")}. Short daily practice makes a big difference.`
      : `${name} is on track — keep up the regular reading routine.`,

    recommendedHomeActivity: {
      title: "5-Minute Sound Game",
      description: `Pick 3 words from today and ask ${name} to clap out the sounds. For example: "cat" → /c/ /a/ /t/ (3 claps). Make it playful!`,
      estimatedMinutes: 5,
      difficulty: "easy",
    },

    encouragementLine: `You're doing a great job supporting ${name}'s reading journey. Every story counts!`,

    plainLanguageExplanation: `This week, ${name} read at a pace of about ${learner.fluencyScore} words per minute with ${learner.accuracyPercentage}% accuracy. In simple terms, they're reading smoothly and getting most words right. The next step is building more expression and understanding of what they read.`,

    metadata: {
      learnerId,
      learnerName: name,
      weekStart: weekStart || "2026-04-28",
      weekEnd: weekEnd || "2026-05-04",
      generatedAt: new Date().toISOString(),
      model: "mock-v1",
    },
  };

  return NextResponse.json({
    success: true,
    data: report,
  });
}
