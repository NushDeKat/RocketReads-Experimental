/**
 * lib/reading-engine/scoring.ts
 *
 * Mock read-session scoring logic. Simulates what real voice-processing
 * and comprehension analysis would produce.
 *
 * TODO: Replace with real speech-to-text scoring (Whisper / Azure Speech)
 * TODO: Store reading sessions in Supabase
 * TODO: Feed real comprehension responses into scoring
 */

import { getStoryById } from "@/lib/mock-data/stories";
import { getReadingLevelById } from "@/lib/mock-data/reading-levels";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ReadSessionInput {
  learnerId: string;
  storyId: string;
  /** Seconds the learner spent reading */
  readingDurationSeconds: number;
  /** Number of comprehension questions answered correctly (0 if skipped) */
  comprehensionCorrect: number;
  /** Total comprehension questions attempted */
  comprehensionTotal: number;
  /** Whether the session was completed (read all sections) */
  completed: boolean;
  /** Real words-correct-per-minute from voice assessment (overrides simulation) */
  realWordsCorrectPerMinute?: number;
  /** Real accuracy percentage from voice assessment (overrides simulation) */
  realAccuracyPercentage?: number;
}

export interface SupportFlag {
  type: "fluency" | "accuracy" | "comprehension" | "engagement";
  message: string;
  severity: "low" | "medium" | "high";
}

export interface RewardValues {
  starsEarned: number;
  rocketFuelEarned: number;
  badgeEarned: string | null;
  streakMaintained: boolean;
}

export interface ReadSessionScore {
  wordsRead: number;
  wordsCorrectPerMinute: number;
  accuracyPercentage: number;
  fluencyScore: number;
  comprehensionScore: number;
  supportFlags: SupportFlag[];
  rewardValues: RewardValues;
  learnerFeedback: string;
  parentSummary: string;
  teacherSummary: string;
}

// ─── Scoring Function ─────────────────────────────────────────────────────────

/**
 * Score a mock read session. Uses story metadata + simulated timing to
 * generate realistic-looking scores without real voice processing.
 */
export function scoreReadSession(input: ReadSessionInput): ReadSessionScore {
  const story = getStoryById(input.storyId);
  const level = story ? getReadingLevelById(story.readingLevelId) : null;

  const wordCount = story?.wordCount ?? 50;
  const levelOrder = level?.order ?? 3;

  // ── Simulate words read (assume some % based on completion) ──
  const completionFactor = input.completed ? 1 : 0.6 + Math.random() * 0.3;
  const wordsRead = Math.round(wordCount * completionFactor);

  // ── Simulate WPM based on reading duration ──
  const minutes = Math.max(input.readingDurationSeconds / 60, 0.5);
  const rawWpm = Math.round(wordsRead / minutes);
  // Clamp WPM to realistic range for the level (younger readers: 20–60, older: 60–150)
  const minWpm = 15 + levelOrder * 8;
  const maxWpm = 50 + levelOrder * 15;
  const wordsCorrectPerMinute = input.realWordsCorrectPerMinute
    ?? Math.min(Math.max(rawWpm, minWpm), maxWpm);

  // ── Accuracy (use real data or simulate) ──
  const accuracyPercentage = input.realAccuracyPercentage
    ?? Math.min(100, Math.max(50, Math.round(70 + levelOrder * 3 + (Math.random() - 0.5) * 10)));

  // ── Fluency score (1–5 scale) ──
  const fluencyRaw = (wordsCorrectPerMinute / maxWpm) * 5;
  const fluencyScore = Math.min(5, Math.max(1, parseFloat(fluencyRaw.toFixed(1))));

  // ── Comprehension score (percentage) ──
  const comprehensionScore =
    input.comprehensionTotal > 0
      ? Math.round((input.comprehensionCorrect / input.comprehensionTotal) * 100)
      : 0;

  // ── Support flags ──
  const supportFlags: SupportFlag[] = [];

  if (fluencyScore < 2.5) {
    supportFlags.push({
      type: "fluency",
      message: "Reading pace is below expected for this level. Consider re-reading or trying an easier story.",
      severity: fluencyScore < 1.5 ? "high" : "medium",
    });
  }

  if (accuracyPercentage < 75) {
    supportFlags.push({
      type: "accuracy",
      message: "Several words were difficult. Extra sound-it-out practice may help.",
      severity: accuracyPercentage < 60 ? "high" : "medium",
    });
  }

  if (comprehensionScore < 50 && input.comprehensionTotal > 0) {
    supportFlags.push({
      type: "comprehension",
      message: "Story understanding needs support. Try discussing the story together.",
      severity: "medium",
    });
  }

  if (!input.completed) {
    supportFlags.push({
      type: "engagement",
      message: "Session ended before the story was finished.",
      severity: "low",
    });
  }

  // ── Reward values ──
  const starsEarned = input.completed
    ? accuracyPercentage >= 90
      ? 3
      : accuracyPercentage >= 75
      ? 2
      : 1
    : 0;

  const rocketFuelEarned = input.completed
    ? Math.round(10 + fluencyScore * 4 + comprehensionScore * 0.1)
    : 5;

  const badgeEarned =
    input.completed && accuracyPercentage >= 95 && comprehensionScore >= 80
      ? "perfect-reader"
      : null;

  const rewardValues: RewardValues = {
    starsEarned,
    rocketFuelEarned,
    badgeEarned,
    streakMaintained: input.completed,
  };

  // ── Learner feedback (child-friendly) ──
  const learnerFeedback = generateLearnerFeedback(
    accuracyPercentage,
    fluencyScore,
    comprehensionScore,
    input.completed
  );

  // ── Parent summary ──
  const storyTitle = story?.title ?? "a story";
  const parentSummary = generateParentSummary(
    storyTitle,
    wordsRead,
    wordsCorrectPerMinute,
    accuracyPercentage,
    comprehensionScore,
    supportFlags
  );

  // ── Teacher summary ──
  const teacherSummary = generateTeacherSummary(
    storyTitle,
    levelOrder,
    wordsCorrectPerMinute,
    accuracyPercentage,
    fluencyScore,
    comprehensionScore,
    supportFlags
  );

  return {
    wordsRead,
    wordsCorrectPerMinute,
    accuracyPercentage,
    fluencyScore,
    comprehensionScore,
    supportFlags,
    rewardValues,
    learnerFeedback,
    parentSummary,
    teacherSummary,
  };
}

// ─── Feedback Generators ──────────────────────────────────────────────────────

function generateLearnerFeedback(
  accuracy: number,
  fluency: number,
  comprehension: number,
  completed: boolean
): string {
  if (!completed) {
    return "Nice try! Come back and finish the story to earn more stars. 🚀";
  }
  if (accuracy >= 95 && fluency >= 4) {
    return "Amazing reading! You sounded like a superstar! Keep it up!";
  }
  if (accuracy >= 85) {
    return "Great job! You read most words correctly. You're getting stronger!";
  }
  if (accuracy >= 70) {
    return "Good effort! Some tricky words in there — try reading it again to get even better!";
  }
  if (comprehension >= 80) {
    return "You understood the story really well! Keep practising the tricky words.";
  }
  return "Well done for trying! Every time you read, you get better. Let's try again soon!";
}

function generateParentSummary(
  storyTitle: string,
  wordsRead: number,
  wpm: number,
  accuracy: number,
  comprehension: number,
  flags: SupportFlag[]
): string {
  const parts: string[] = [];
  parts.push(
    `Your child read "${storyTitle}" today — ${wordsRead} words at ${wpm} words per minute.`
  );
  parts.push(`Accuracy was ${accuracy}%.`);

  if (comprehension > 0) {
    parts.push(
      `They scored ${comprehension}% on the story questions.`
    );
  }

  if (flags.length === 0) {
    parts.push("No concerns — keep up the great reading routine!");
  } else {
    const highFlags = flags.filter((f) => f.severity === "high");
    if (highFlags.length > 0) {
      parts.push(
        "Some areas could use extra practice: " +
          highFlags.map((f) => f.message).join(" ")
      );
    } else {
      parts.push("A few small areas to watch — keep encouraging daily reading.");
    }
  }

  return parts.join(" ");
}

function generateTeacherSummary(
  storyTitle: string,
  levelOrder: number,
  wpm: number,
  accuracy: number,
  fluency: number,
  comprehension: number,
  flags: SupportFlag[]
): string {
  const parts: string[] = [];
  parts.push(
    `Read "${storyTitle}" (Level ${levelOrder}). WPM: ${wpm}, Accuracy: ${accuracy}%, Fluency: ${fluency}/5.`
  );

  if (comprehension > 0) {
    parts.push(`Comprehension: ${comprehension}%.`);
  }

  if (flags.length > 0) {
    parts.push(
      `Flags: ${flags.map((f) => `${f.type} (${f.severity})`).join(", ")}.`
    );
  } else {
    parts.push("No flags — performing at expected level.");
  }

  return parts.join(" ");
}
