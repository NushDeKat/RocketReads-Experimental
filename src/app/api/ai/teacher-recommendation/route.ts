/**
 * API Route: /api/ai/teacher-recommendation
 *
 * POST — Returns mock AI-generated teacher recommendations.
 *
 * Input body:
 *   classId    — (optional) Class/group identifier
 *   learnerIds — (optional) Array of learner IDs to focus on
 *   focusArea  — (optional) Specific skill area to prioritise
 *
 * TODO: Replace with real AI recommendations (OpenAI / Anthropic)
 * TODO: Integrate Merlin-style analytics for data-driven grouping
 * TODO: Connect to mission assignment system for one-click assignment
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAiSession } from "@/lib/ai/guard";
import { learners, getLearnersNeedingSupport } from "@/lib/mock-data/learners";

export async function POST(request: NextRequest) {
  const denied = await requireAiSession(request);
  if (denied) return denied;

  const body = await request.json();
  const { classId, learnerIds, focusArea } = body;

  // ── Determine target learners ───────────────────────────────
  const needingSupport = getLearnersNeedingSupport();
  const targetLearners = learnerIds
    ? learners.filter((l) => learnerIds.includes(l.id))
    : needingSupport;

  // ── Aggregate skill gaps ────────────────────────────────────
  const gapCounts: Record<string, number> = {};
  targetLearners.forEach((l) => {
    l.skillGaps.forEach((gap) => {
      gapCounts[gap] = (gapCounts[gap] || 0) + 1;
    });
  });

  const topSkillGaps = Object.entries(gapCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([skill, count]) => ({ skill, learnersAffected: count }));

  // ── Priority learners ───────────────────────────────────────
  const priorityLearners = targetLearners.slice(0, 5).map((l) => ({
    id: l.id,
    name: l.name,
    mainGap: l.skillGaps[0] || "general practice",
    fluencyScore: l.fluencyScore,
    comprehensionScore: l.comprehensionScore,
    priority: l.fluencyScore < 40 || l.comprehensionScore < 50 ? "high" : "medium",
  }));

  // ── Recommended intervention groups ─────────────────────────
  const recommendedGroups = [
    {
      name: "Letter-Sound Support",
      focusSkill: "Letter-sound knowledge",
      learnerCount: targetLearners.filter((l) =>
        l.skillGaps.includes("Letter-sound knowledge")
      ).length,
      priority: "high",
    },
    {
      name: "Blending Builders",
      focusSkill: "Blending",
      learnerCount: targetLearners.filter((l) =>
        l.skillGaps.includes("Blending")
      ).length,
      priority: "medium",
    },
    {
      name: "Fluency Flyers",
      focusSkill: "Fluency",
      learnerCount: targetLearners.filter((l) =>
        l.skillGaps.includes("Fluency")
      ).length,
      priority: "medium",
    },
    {
      name: "Comprehension Explorers",
      focusSkill: "Literal comprehension",
      learnerCount: targetLearners.filter((l) =>
        l.skillGaps.includes("Literal comprehension") ||
        l.skillGaps.includes("Inferential comprehension")
      ).length,
      priority: "low",
    },
  ].filter((g) => g.learnerCount > 0);

  // ── Recommended missions ────────────────────────────────────
  const recommendedMissions = [
    {
      missionId: "mission-sound-sort",
      title: "Sound Sort Challenge",
      reason: "Targets the most common skill gap in the class.",
      targetGroup: "Letter-Sound Support",
    },
    {
      missionId: "mission-blend-race",
      title: "Blend & Race",
      reason: "Builds blending fluency for struggling readers.",
      targetGroup: "Blending Builders",
    },
    {
      missionId: "mission-read-moon-cat",
      title: "Read: The Moon Cat",
      reason: "Short, engaging story at the right level for fluency practice.",
      targetGroup: "Fluency Flyers",
    },
  ];

  // ── Teacher action plan ─────────────────────────────────────
  const teacherActionPlan = {
    thisWeek: [
      "Run a 10-minute letter-sound warm-up with the Letter-Sound Support group.",
      "Assign 'Sound Sort Challenge' mission to struggling learners.",
      "Listen to 2 priority learners read aloud for 3 minutes each.",
    ],
    nextWeek: [
      "Review progress and move improved learners to Blending Builders.",
      "Introduce paired reading for fluency practice.",
      "Check comprehension scores and adjust groups if needed.",
    ],
  };

  // ── Overall priority level ──────────────────────────────────
  const highPriorityCount = priorityLearners.filter(
    (l) => l.priority === "high"
  ).length;
  const overallPriority =
    highPriorityCount >= 3 ? "urgent" : highPriorityCount >= 1 ? "high" : "normal";

  return NextResponse.json({
    success: true,
    data: {
      priorityLearners,
      topSkillGaps,
      recommendedGroups,
      recommendedMissions,
      teacherActionPlan,
      priorityLevel: overallPriority,
      metadata: {
        classId: classId || null,
        focusArea: focusArea || null,
        totalLearnersAnalysed: targetLearners.length,
        generatedAt: new Date().toISOString(),
        model: "mock-v1",
      },
    },
  });
}
