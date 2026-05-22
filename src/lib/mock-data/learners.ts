// ─── Learner Type ─────────────────────────────────────────────────────────────

export type LearnerStatus = "active" | "inactive" | "needs-support";

export interface Learner {
  /** Unique string id */
  id: string;
  /** Learner's first name */
  name: string;
  /** Icon name for avatar placeholder (Lucide icon name string) */
  avatar: string;
  /** Age in years */
  age: number;
  /** School grade / year group, e.g. "Grade 1" */
  grade: string;
  /** ID of the learner's current reading level — references ReadingLevel.id */
  currentReadingLevelId: string;
  /** Minutes read during the current week */
  readingMinutesThisWeek: number;
  /** Cumulative words read across all sessions */
  totalWordsRead: number;
  /** Number of stories completed */
  storiesCompleted: number;
  /** Consecutive days the learner has been active */
  streakDays: number;
  /** Fluency score 0–100 */
  fluencyScore: number;
  /** Comprehension score 0–100 */
  comprehensionScore: number;
  /** Reading accuracy percentage 0–100 */
  accuracyPercentage: number;
  /** Skill IDs where the learner is below mastery — references ReadingSkill.id */
  skillGaps: string[];
  /** Skill IDs where the learner has demonstrated mastery */
  strengths: string[];
  /** ISO date string of the learner's last active session */
  lastActive: string;
  /** Learner status for teacher dashboard filtering */
  status: LearnerStatus;
  /** ID of the recommended next mission — references Mission.id */
  recommendedMissionId: string;
  /** Names of recently earned badges */
  recentBadges: string[];
}

// ─── Learners Data ────────────────────────────────────────────────────────────

/**
 * 10 mock learners for Room 4B.
 * Includes a mix of reading levels, scores, and statuses for demo purposes.
 *
 * TODO: Replace with Supabase query filtered by class/teacher when database is connected.
 */
export const learners: Learner[] = [
  // ── 1. Mia — current demo learner ──────────────────────────────────────────
  {
    id: "learner-mia",
    name: "Mia",
    avatar: "User",
    age: 11,
    grade: "Grade 5",
    currentReadingLevelId: "level-2",
    readingMinutesThisWeek: 47,
    totalWordsRead: 1840,
    storiesCompleted: 8,
    streakDays: 5,
    fluencyScore: 72,
    comprehensionScore: 78,
    accuracyPercentage: 88,
    skillGaps: ["skill-blending", "skill-segmenting"],
    strengths: ["skill-letter-sound-knowledge", "skill-cvc-decoding", "skill-sight-words"],
    lastActive: "2026-05-05",
    status: "active",
    recommendedMissionId: "mission-sound-blend-words",
    recentBadges: ["Sound Explorer", "5-Day Streak"],
  },

  // ── 2. Leo — strong performer ───────────────────────────────────────────────
  {
    id: "learner-leo",
    name: "Leo",
    avatar: "User",
    age: 11,
    grade: "Grade 5",
    currentReadingLevelId: "level-4",
    readingMinutesThisWeek: 62,
    totalWordsRead: 4210,
    storiesCompleted: 18,
    streakDays: 12,
    fluencyScore: 88,
    comprehensionScore: 85,
    accuracyPercentage: 94,
    skillGaps: ["skill-inferential-comprehension"],
    strengths: [
      "skill-blending",
      "skill-vocabulary",
      "skill-fluency",
      "skill-literal-comprehension",
    ],
    lastActive: "2026-05-05",
    status: "active",
    recommendedMissionId: "mission-story-galaxy",
    recentBadges: ["Rocket Pilot", "Fluency Flyer", "12-Day Streak"],
  },

  // ── 3. Aisha — needs support, low fluency ───────────────────────────────────
  {
    id: "learner-aisha",
    name: "Aisha",
    avatar: "User",
    age: 10,
    grade: "Grade 5",
    currentReadingLevelId: "level-1",
    readingMinutesThisWeek: 14,
    totalWordsRead: 520,
    storiesCompleted: 2,
    streakDays: 1,
    fluencyScore: 38,
    comprehensionScore: 45,
    accuracyPercentage: 62,
    skillGaps: ["skill-cvc-decoding", "skill-sight-words", "skill-blending"],
    strengths: ["skill-letter-sound-knowledge"],
    lastActive: "2026-05-04",
    status: "needs-support",
    recommendedMissionId: "mission-sound-hunt",
    recentBadges: ["First Story"],
  },

  // ── 4. Tom — steady progress ────────────────────────────────────────────────
  {
    id: "learner-tom",
    name: "Tom",
    avatar: "User",
    age: 11,
    grade: "Grade 5",
    currentReadingLevelId: "level-2",
    readingMinutesThisWeek: 38,
    totalWordsRead: 1290,
    storiesCompleted: 6,
    streakDays: 3,
    fluencyScore: 65,
    comprehensionScore: 68,
    accuracyPercentage: 82,
    skillGaps: ["skill-rhyming", "skill-segmenting"],
    strengths: ["skill-letter-sound-knowledge", "skill-cvc-decoding", "skill-blending"],
    lastActive: "2026-05-05",
    status: "active",
    recommendedMissionId: "mission-word-builder-blast",
    recentBadges: ["Sound Explorer"],
  },

  // ── 5. Zoe — above average reader ──────────────────────────────────────────
  {
    id: "learner-zoe",
    name: "Zoe",
    avatar: "User",
    age: 11,
    grade: "Grade 5",
    currentReadingLevelId: "level-3",
    readingMinutesThisWeek: 55,
    totalWordsRead: 3020,
    storiesCompleted: 13,
    streakDays: 8,
    fluencyScore: 80,
    comprehensionScore: 82,
    accuracyPercentage: 91,
    skillGaps: ["skill-vocabulary", "skill-sentence-reading"],
    strengths: [
      "skill-blending",
      "skill-segmenting",
      "skill-rhyming",
      "skill-letter-sound-knowledge",
    ],
    lastActive: "2026-05-05",
    status: "active",
    recommendedMissionId: "mission-sentence-station",
    recentBadges: ["Word Builder", "8-Day Streak", "Story Star"],
  },

  // ── 6. Sam — not active this week ──────────────────────────────────────────
  {
    id: "learner-sam",
    name: "Sam",
    avatar: "User",
    age: 10,
    grade: "Grade 5",
    currentReadingLevelId: "level-1",
    readingMinutesThisWeek: 0,
    totalWordsRead: 740,
    storiesCompleted: 3,
    streakDays: 0,
    fluencyScore: 52,
    comprehensionScore: 58,
    accuracyPercentage: 74,
    skillGaps: ["skill-cvc-decoding", "skill-sight-words"],
    strengths: ["skill-letter-sound-knowledge"],
    lastActive: "2026-04-28",
    status: "inactive",
    recommendedMissionId: "mission-sound-hunt",
    recentBadges: ["First Story"],
  },

  // ── 7. Lily — strong comprehension, weak fluency ───────────────────────────
  {
    id: "learner-lily",
    name: "Lily",
    avatar: "User",
    age: 11,
    grade: "Grade 5",
    currentReadingLevelId: "level-3",
    readingMinutesThisWeek: 42,
    totalWordsRead: 2450,
    storiesCompleted: 10,
    streakDays: 4,
    fluencyScore: 58,
    comprehensionScore: 88,
    accuracyPercentage: 86,
    skillGaps: ["skill-fluency", "skill-expression"],
    strengths: [
      "skill-literal-comprehension",
      "skill-vocabulary",
      "skill-sentence-reading",
    ],
    lastActive: "2026-05-04",
    status: "active",
    recommendedMissionId: "mission-fluency-race",
    recentBadges: ["Comprehension Star", "Story Star"],
  },

  // ── 8. Jake — needs support, just started ──────────────────────────────────
  {
    id: "learner-jake",
    name: "Jake",
    avatar: "User",
    age: 10,
    grade: "Grade 5",
    currentReadingLevelId: "level-1",
    readingMinutesThisWeek: 18,
    totalWordsRead: 210,
    storiesCompleted: 1,
    streakDays: 2,
    fluencyScore: 22,
    comprehensionScore: 30,
    accuracyPercentage: 48,
    skillGaps: [
      "skill-letter-sound-knowledge",
      "skill-cvc-decoding",
      "skill-sight-words",
    ],
    strengths: [],
    lastActive: "2026-05-05",
    status: "needs-support",
    recommendedMissionId: "mission-letter-moon",
    recentBadges: [],
  },

  // ── 9. Nina — advanced reader ───────────────────────────────────────────────
  {
    id: "learner-nina",
    name: "Nina",
    avatar: "User",
    age: 11,
    grade: "Grade 5",
    currentReadingLevelId: "level-5",
    readingMinutesThisWeek: 75,
    totalWordsRead: 7800,
    storiesCompleted: 32,
    streakDays: 21,
    fluencyScore: 94,
    comprehensionScore: 91,
    accuracyPercentage: 97,
    skillGaps: ["skill-critical-thinking"],
    strengths: [
      "skill-fluency",
      "skill-expression",
      "skill-literal-comprehension",
      "skill-inferential-comprehension",
      "skill-vocabulary",
    ],
    lastActive: "2026-05-05",
    status: "active",
    recommendedMissionId: "mission-fluency-race",
    recentBadges: ["Galaxy Master", "21-Day Streak", "Rocket Pilot"],
  },

  // ── 10. Kai — inconsistent, some gaps ──────────────────────────────────────
  {
    id: "learner-kai",
    name: "Kai",
    avatar: "User",
    age: 11,
    grade: "Grade 5",
    currentReadingLevelId: "level-2",
    readingMinutesThisWeek: 22,
    totalWordsRead: 980,
    storiesCompleted: 4,
    streakDays: 0,
    fluencyScore: 55,
    comprehensionScore: 60,
    accuracyPercentage: 76,
    skillGaps: ["skill-segmenting", "skill-rhyming", "skill-blending"],
    strengths: ["skill-letter-sound-knowledge", "skill-cvc-decoding"],
    lastActive: "2026-05-02",
    status: "needs-support",
    recommendedMissionId: "mission-word-builder-blast",
    recentBadges: ["First Story"],
  },
];

// ─── Derived Data ─────────────────────────────────────────────────────────────

/**
 * The currently active demo learner — used on learner-facing pages.
 * In production this would come from the authenticated session.
 *
 * TODO: Replace with Supabase auth session lookup.
 */
export const currentLearner: Learner = learners.find((l) => l.id === "learner-mia")!;

// ─── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Returns the learner with the given id, or undefined if not found.
 *
 * TODO: Replace with Supabase `.select().eq('id', id).single()` query.
 */
export function getLearnerById(id: string): Learner | undefined {
  return learners.find((l) => l.id === id);
}

/**
 * Returns learners who need teacher support.
 * Criteria: status is "needs-support" OR fluencyScore < 55 OR comprehensionScore < 55.
 *
 * TODO: Replace with Supabase query using server-side thresholds.
 */
export function getLearnersNeedingSupport(): Learner[] {
  return learners.filter(
    (l) =>
      l.status === "needs-support" ||
      l.fluencyScore < 55 ||
      l.comprehensionScore < 55
  );
}
