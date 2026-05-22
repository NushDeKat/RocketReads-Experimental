/**
 * lib/reading-engine/placement.ts
 *
 * Mock placement logic. Scores a learner's initial placement check
 * and recommends a starting reading level.
 *
 * TODO: Replace with adaptive placement using real response data
 * TODO: Store placement results in Supabase
 * TODO: Add audio/verbal question support
 */

import { readingLevels } from "@/lib/mock-data/reading-levels";
import { missions } from "@/lib/mock-data/missions";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface PlacementQuestion {
  id: number;
  instruction: string;
  highlight: string;
  type: "tap";
  skillArea: "letter-recognition" | "sound-matching" | "blending" | "sight-words" | "comprehension";
  options: { label: string; correct: boolean }[];
}

export interface PlacementAnswer {
  questionId: number;
  selectedIndex: number;
  correct: boolean;
}

export interface PlacementResult {
  recommendedReadingLevelId: string;
  recommendedPlanetName: string;
  strengths: string[];
  supportAreas: string[];
  recommendedMissionId: string;
  confidenceScore: number;
  learnerFriendlyMessage: string;
  parentSummary: string;
  teacherSummary: string;
}

// ─── Placement Questions ──────────────────────────────────────────────────────

export const placementQuestions: PlacementQuestion[] = [
  {
    id: 1,
    instruction: "Tap the letter that says",
    highlight: "'mmm'",
    type: "tap",
    skillArea: "letter-recognition",
    options: [
      { label: "M", correct: true },
      { label: "S", correct: false },
      { label: "T", correct: false },
      { label: "B", correct: false },
    ],
  },
  {
    id: 2,
    instruction: "Which word says",
    highlight: "'cat'?",
    type: "tap",
    skillArea: "sound-matching",
    options: [
      { label: "dog", correct: false },
      { label: "cat", correct: true },
      { label: "hat", correct: false },
      { label: "bat", correct: false },
    ],
  },
  {
    id: 3,
    instruction: "Tap the word that rhymes with",
    highlight: "'moon'",
    type: "tap",
    skillArea: "blending",
    options: [
      { label: "star", correct: false },
      { label: "sun", correct: false },
      { label: "spoon", correct: true },
      { label: "cat", correct: false },
    ],
  },
  {
    id: 4,
    instruction: "Find the word that starts with",
    highlight: "'S'",
    type: "tap",
    skillArea: "sight-words",
    options: [
      { label: "mat", correct: false },
      { label: "top", correct: false },
      { label: "sun", correct: true },
      { label: "fan", correct: false },
    ],
  },
  {
    id: 5,
    instruction: "Which picture shows a",
    highlight: "short word?",
    type: "tap",
    skillArea: "comprehension",
    options: [
      { label: "cat", correct: true },
      { label: "elephant", correct: false },
      { label: "umbrella", correct: false },
      { label: "butterfly", correct: false },
    ],
  },
];

// ─── Scoring Function ─────────────────────────────────────────────────────────

/**
 * Score placement answers and recommend a starting reading level.
 */
export function scorePlacement(answers: PlacementAnswer[]): PlacementResult {
  const total = placementQuestions.length;
  const correctCount = answers.filter((a) => a.correct).length;
  const ratio = correctCount / Math.max(total, 1);

  // Determine level based on score ratio
  let levelOrder: number;
  if (ratio >= 0.9) levelOrder = 5;
  else if (ratio >= 0.8) levelOrder = 4;
  else if (ratio >= 0.6) levelOrder = 3;
  else if (ratio >= 0.4) levelOrder = 2;
  else if (ratio >= 0.2) levelOrder = 1;
  else levelOrder = 0;

  const level = readingLevels.find((l) => l.order === levelOrder) ?? readingLevels[0];

  // Determine strengths and support areas from skill areas
  const skillResults: Record<string, boolean> = {};
  for (const answer of answers) {
    const question = placementQuestions.find((q) => q.id === answer.questionId);
    if (question) {
      skillResults[question.skillArea] = answer.correct;
    }
  }

  const SKILL_LABELS: Record<string, string> = {
    "letter-recognition": "Letter Recognition",
    "sound-matching": "Sound Matching",
    "blending": "Blending & Rhyming",
    "sight-words": "Sight Words",
    "comprehension": "Comprehension",
  };

  const strengths = Object.entries(skillResults)
    .filter(([, correct]) => correct)
    .map(([area]) => SKILL_LABELS[area] ?? area);

  const supportAreas = Object.entries(skillResults)
    .filter(([, correct]) => !correct)
    .map(([area]) => SKILL_LABELS[area] ?? area);

  // Pick a recommended mission at that level
  const recommendedMission = missions.find(
    (m) => m.readingLevelId === level.id && m.status === "available"
  );
  const recommendedMissionId = recommendedMission?.id ?? "mission-read-moon-cat";

  // Confidence score (0–100)
  const confidenceScore = Math.round(ratio * 100);

  // Learner-friendly message
  const learnerFriendlyMessage =
    correctCount === total
      ? `Amazing! You're ready for ${level.planetName}!`
      : correctCount >= total * 0.6
      ? `Great job! You're starting on ${level.planetName}!`
      : `Let's go! ${level.planetName} is the perfect place to start!`;

  // Parent summary
  const parentSummary =
    `Your child scored ${correctCount}/${total} on the Rocket Launch Check. ` +
    `They'll start at ${level.planetName} (${level.name}), focusing on ${level.focusArea}. ` +
    (strengths.length > 0
      ? `Strengths: ${strengths.join(", ")}. `
      : "") +
    (supportAreas.length > 0
      ? `Areas to grow: ${supportAreas.join(", ")}.`
      : "They showed strong skills across all areas!");

  // Teacher summary
  const teacherSummary =
    `Placement: ${correctCount}/${total} correct → Level ${level.order} (${level.name}). ` +
    `Focus: ${level.focusArea}. ` +
    (supportAreas.length > 0
      ? `Support needed: ${supportAreas.join(", ")}.`
      : "No immediate gaps identified.");

  return {
    recommendedReadingLevelId: level.id,
    recommendedPlanetName: level.planetName,
    strengths,
    supportAreas,
    recommendedMissionId,
    confidenceScore,
    learnerFriendlyMessage,
    parentSummary,
    teacherSummary,
  };
}
