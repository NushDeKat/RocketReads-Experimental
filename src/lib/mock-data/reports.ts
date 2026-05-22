// ─── Report Types ─────────────────────────────────────────────────────────────

export interface SkillProgressItem {
  skillId: string;
  skillName: string;
  progressPercent: number;
  trend: "improving" | "steady" | "needs-support";
}

export interface RecentStoryActivity {
  storyId: string;
  title: string;
  completedAt: string;
  fluencyScore: number;
  comprehensionScore: number;
  wordsRead: number;
}

// ── Parent weekly summary ──────────────────────────────────────────────────────

export interface ExerciseResult {
  missionTitle: string;
  exerciseType: string;
  score: number;
  starsEarned: number;
  completedAt: string;
}

export interface ReadingAssessment {
  storyTitle: string;
  wordsPerMinute: number;
  accuracyPercentage: number;
  completedAt: string;
}

export interface AiStoryEntry {
  id: string;
  title: string;
  coverImageUrl: string;
  createdAt: string;
}

export interface ParentWeeklySummary {
  /** ISO week start date */
  weekStart: string;
  weekEnd: string;
  learnerName: string;
  currentReadingLevel: string;
  readingMinutesThisWeek: number;
  storiesCompleted: number;
  streakDays: number;
  /** 0–100 */
  fluencyScore: number;
  comprehensionScore: number;
  strengths: string[];
  needsPractice: string[];
  progressNote: string;
  suggestedHomeActivity: {
    title: string;
    description: string;
    estimatedMinutes: number;
  };
  recentStories: RecentStoryActivity[];
  /** Placeholder text — will be AI-generated in production */
  aiParentNote: string;
  /** New: exercise/mission results */
  missionsCompleted: number;
  exerciseResults: ExerciseResult[];
  /** New: voice recording assessment data */
  wordsPerMinute: number;
  accuracyPercentage: number;
  readingAssessments: ReadingAssessment[];
  /** New: AI stories created by the child */
  aiStoriesCreated: AiStoryEntry[];
  /** New: vocabulary words mastered this week */
  vocabularyWordsLearned: string[];
}

// ── Teacher class summary ─────────────────────────────────────────────────────

export interface LearnerSupportFlag {
  learnerId: string;
  learnerName: string;
  reason: string;
  urgency: "low" | "medium" | "high";
  recommendedAction: string;
}

export interface TeacherClassSummary {
  weekStart: string;
  weekEnd: string;
  className: string;
  totalLearners: number;
  activeThisWeek: number;
  averageReadingLevel: string;
  averageFluencyScore: number;
  averageComprehensionScore: number;
  readingMinutesTotal: number;
  storiesCompletedTotal: number;
  missionsCompletedTotal: number;
  topSkillGaps: SkillProgressItem[];
  learnersNeedingSupport: LearnerSupportFlag[];
  recommendedClassFocus: string;
  recommendedMissionId: string;
  weeklyTrend: "improving" | "steady" | "declining";
}

// ── Admin impact summary ──────────────────────────────────────────────────────

export interface ContentPipelineSummary {
  generated: number;
  inReview: number;
  approved: number;
  needsChanges: number;
  rejected: number;
}

export interface AdminImpactSummary {
  reportDate: string;
  totalLearners: number;
  activeLearners: number;
  activeSchools: number;
  activeProgrammes: number;
  storiesPublished: number;
  aiStoriesInReview: number;
  readingSessionsTotal: number;
  aiCoachingSessionsTotal: number;
  storiesCompletedTotal: number;
  averageReadingGrowthLevels: number;
  contentPipeline: ContentPipelineSummary;
  topReadingLevelsByEnrolment: Array<{ levelName: string; learnerCount: number }>;
  platformTrend: "growing" | "steady" | "declining";
}

// ── Programme summary ─────────────────────────────────────────────────────────

export interface SchoolSummary {
  schoolName: string;
  totalLearners: number;
  activePercent: number;
  storiesCompleted: number;
  averageLevelGrowth: number;
}

export interface WeeklyEngagement {
  weekLabel: string;
  activeLearners: number;
  readingMinutes: number;
  storiesCompleted: number;
}

export interface ProgrammeSummary {
  programmeName: string;
  sponsorName: string;
  region: string;
  activeFrom: string;
  activeTo: string;
  numberOfSchools: number;
  numberOfLearners: number;
  activeLearnersPercent: number;
  readingMinutesTotal: number;
  storiesCompletedTotal: number;
  aiCoachingSessionsTotal: number;
  averageReadingGrowthLevels: number;
  schools: SchoolSummary[];
  weeklyEngagement: WeeklyEngagement[];
  insights: {
    accessInsight: string;
    learningProgressInsight: string;
    interventionInsight: string;
  };
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

/**
 * Weekly summary for Mia's parent.
 *
 * TODO: Generate dynamically from Supabase reading_sessions, learner, and skill data.
 */
export const parentWeeklySummary: ParentWeeklySummary = {
  weekStart: "2026-04-28",
  weekEnd: "2026-05-04",
  learnerName: "Mia",
  currentReadingLevel: "Planet 2: Sound Station",
  readingMinutesThisWeek: 38,
  storiesCompleted: 3,
  streakDays: 5,
  fluencyScore: 72,
  comprehensionScore: 78,
  strengths: [
    "Blending sounds to read short words",
    "Remembering story details",
    "Staying focused during reading sessions",
  ],
  needsPractice: [
    "Reading longer words with two syllables",
    "Expressing emotion when reading aloud",
  ],
  progressNote:
    "Mia is making great progress on Planet 2. She is getting better at blending sounds together and remembering what happens in stories. This week she read three stories — that is excellent effort! Her next step is practising longer words and adding more expression when reading aloud.",
  suggestedHomeActivity: {
    title: "Rhyme Hunt",
    description:
      "Pick any book or magazine at home. Read a page together and spot all the words that rhyme. Take turns saying the rhyming pairs out loud — it is a great way to strengthen Mia's ear for sounds.",
    estimatedMinutes: 5,
  },
  recentStories: [
    {
      storyId: "loadshedding",
      title: "Loadshedding",
      completedAt: "2026-05-02T10:15:00Z",
      fluencyScore: 74,
      comprehensionScore: 80,
      wordsRead: 72,
    },
    {
      storyId: "the-skateboard",
      title: "The Skateboard",
      completedAt: "2026-04-30T09:45:00Z",
      fluencyScore: 70,
      comprehensionScore: 75,
      wordsRead: 75,
    },
    {
      storyId: "the-match-day",
      title: "The Match Day",
      completedAt: "2026-04-28T11:00:00Z",
      fluencyScore: 68,
      comprehensionScore: 72,
      wordsRead: 55,
    },
  ],
  aiParentNote:
    "Mia is building real reading confidence this week. She tackled three stories and completed five missions — including her first vocabulary explorer! Her reading speed improved from 28 to 34 words per minute. To keep her momentum going, try reading together for just five minutes at bedtime — let her lead and ask her what she thinks will happen next.",
  missionsCompleted: 5,
  exerciseResults: [
    { missionTitle: "Sight Word Speed", exerciseType: "sight-word-flash", score: 83, starsEarned: 2, completedAt: "2026-05-03T14:20:00Z" },
    { missionTitle: "Word Builder", exerciseType: "word-builder", score: 70, starsEarned: 2, completedAt: "2026-05-02T10:45:00Z" },
    { missionTitle: "Word Explorer: Garden", exerciseType: "vocab-explorer", score: 88, starsEarned: 3, completedAt: "2026-05-01T15:30:00Z" },
    { missionTitle: "Blend It!", exerciseType: "blend-it", score: 75, starsEarned: 2, completedAt: "2026-04-30T09:00:00Z" },
    { missionTitle: "Sound Tapping", exerciseType: "sound-tapping", score: 63, starsEarned: 1, completedAt: "2026-04-29T11:15:00Z" },
  ],
  wordsPerMinute: 34,
  accuracyPercentage: 82,
  readingAssessments: [
    { storyTitle: "Loadshedding", wordsPerMinute: 36, accuracyPercentage: 85, completedAt: "2026-05-02T10:15:00Z" },
    { storyTitle: "The Skateboard", wordsPerMinute: 34, accuracyPercentage: 82, completedAt: "2026-04-30T09:45:00Z" },
    { storyTitle: "The Match Day", wordsPerMinute: 28, accuracyPercentage: 78, completedAt: "2026-04-28T11:00:00Z" },
  ],
  aiStoriesCreated: [
    { id: "ai-1778156732458", title: "Rikus and the Magical Movie Machine", coverImageUrl: "/ai-stories/ai-1778156732458/page-1.png", createdAt: "2026-05-03T16:00:00Z" },
    { id: "ai-1778164464874", title: "Rikus and the Big Surfing Challenge", coverImageUrl: "/ai-stories/ai-1778164464874/page-1.png", createdAt: "2026-05-04T08:30:00Z" },
  ],
  vocabularyWordsLearned: ["trail", "crept", "nibbled", "swooped", "dew", "shelter", "petals"],
};

/**
 * Weekly class summary for a teacher.
 *
 * TODO: Aggregate from Supabase across all learners in the teacher's class.
 */
export const teacherClassSummary: TeacherClassSummary = {
  weekStart: "2026-04-28",
  weekEnd: "2026-05-04",
  className: "Grade 5 — Room 4",
  totalLearners: 10,
  activeThisWeek: 7,
  averageReadingLevel: "Planet 2: Sound Station",
  averageFluencyScore: 64,
  averageComprehensionScore: 67,
  readingMinutesTotal: 284,
  storiesCompletedTotal: 18,
  missionsCompletedTotal: 22,
  topSkillGaps: [
    {
      skillId: "skill-blending",
      skillName: "Blending",
      progressPercent: 52,
      trend: "improving",
    },
    {
      skillId: "skill-fluency",
      skillName: "Fluency",
      progressPercent: 44,
      trend: "needs-support",
    },
    {
      skillId: "skill-literal-comprehension",
      skillName: "Literal Comprehension",
      progressPercent: 58,
      trend: "steady",
    },
    {
      skillId: "skill-sight-words",
      skillName: "Sight Words",
      progressPercent: 61,
      trend: "improving",
    },
    {
      skillId: "skill-letter-sound-knowledge",
      skillName: "Letter-Sound Knowledge",
      progressPercent: 70,
      trend: "improving",
    },
  ],
  learnersNeedingSupport: [
    {
      learnerId: "learner-aisha",
      learnerName: "Aisha",
      reason: "Low fluency score (38) and comprehension score (45). Not active last 3 days.",
      urgency: "high",
      recommendedAction: "Schedule a 10-minute one-on-one blending session. Assign Letter Sound Blast mission.",
    },
    {
      learnerId: "learner-jake",
      learnerName: "Jake",
      reason: "Fluency score 22, comprehension 30. Still on Planet 1.",
      urgency: "high",
      recommendedAction: "Place in Letter-Sound Support group. Assign Print Explorer mission immediately.",
    },
    {
      learnerId: "learner-kai",
      learnerName: "Kai",
      reason: "Fluency below threshold (55). Needs blending support.",
      urgency: "medium",
      recommendedAction: "Add to Blending Builders group. Assign Blend It! mission.",
    },
  ],
  recommendedClassFocus:
    "Focus this week on fluency and blending. Three learners are below the fluency threshold. Run a short group blending warm-up at the start of each reading session.",
  recommendedMissionId: "mission-sound-blend-words",
  weeklyTrend: "improving",
};

/**
 * Platform-level admin impact summary.
 *
 * TODO: Aggregate from Supabase across all schools, learners, and sessions.
 */
export const adminImpactSummary: AdminImpactSummary = {
  reportDate: "2026-05-05",
  totalLearners: 248,
  activeLearners: 183,
  activeSchools: 6,
  activeProgrammes: 2,
  storiesPublished: 12,
  aiStoriesInReview: 4,
  readingSessionsTotal: 1842,
  aiCoachingSessionsTotal: 1204,
  storiesCompletedTotal: 3614,
  averageReadingGrowthLevels: 1.4,
  contentPipeline: {
    generated: 24,
    inReview: 4,
    approved: 12,
    needsChanges: 5,
    rejected: 3,
  },
  topReadingLevelsByEnrolment: [
    { levelName: "Planet 3: Word Builder", learnerCount: 74 },
    { levelName: "Planet 2: Sound Starter", learnerCount: 58 },
    { levelName: "Planet 4: Sentence Pilot", learnerCount: 46 },
    { levelName: "Planet 1: Letter Explorer", learnerCount: 38 },
    { levelName: "Planet 5: Story Explorer", learnerCount: 22 },
    { levelName: "Launchpad 0: Pre-reader", learnerCount: 10 },
  ],
  platformTrend: "growing",
};

/**
 * Impact summary for the active sponsorship programme.
 *
 * TODO: Derive from Supabase `programmes` and related tables.
 */
export const programmeSummary: ProgrammeSummary = {
  programmeName: "Western Cape Literacy Initiative",
  sponsorName: "Horizon Foundation",
  region: "Western Cape, South Africa",
  activeFrom: "2026-02-01",
  activeTo: "2026-11-30",
  numberOfSchools: 4,
  numberOfLearners: 148,
  activeLearnersPercent: 74,
  readingMinutesTotal: 11240,
  storiesCompletedTotal: 2180,
  aiCoachingSessionsTotal: 742,
  averageReadingGrowthLevels: 1.6,
  schools: [
    {
      schoolName: "Blouvlei Primary",
      totalLearners: 42,
      activePercent: 81,
      storiesCompleted: 640,
      averageLevelGrowth: 1.8,
    },
    {
      schoolName: "Stellenbosch Road Primary",
      totalLearners: 38,
      activePercent: 76,
      storiesCompleted: 572,
      averageLevelGrowth: 1.5,
    },
    {
      schoolName: "Malmesbury Central Primary",
      totalLearners: 36,
      activePercent: 69,
      storiesCompleted: 504,
      averageLevelGrowth: 1.4,
    },
    {
      schoolName: "Paarl Valley Primary",
      totalLearners: 32,
      activePercent: 72,
      storiesCompleted: 464,
      averageLevelGrowth: 1.7,
    },
  ],
  weeklyEngagement: [
    { weekLabel: "Week 1 (Feb 3)", activeLearners: 88, readingMinutes: 720, storiesCompleted: 136 },
    { weekLabel: "Week 2 (Feb 10)", activeLearners: 102, readingMinutes: 864, storiesCompleted: 158 },
    { weekLabel: "Week 3 (Feb 17)", activeLearners: 110, readingMinutes: 942, storiesCompleted: 172 },
    { weekLabel: "Week 4 (Feb 24)", activeLearners: 115, readingMinutes: 980, storiesCompleted: 178 },
    { weekLabel: "Week 5 (Mar 3)", activeLearners: 118, readingMinutes: 1020, storiesCompleted: 188 },
    { weekLabel: "Week 6 (Mar 10)", activeLearners: 112, readingMinutes: 960, storiesCompleted: 174 },
    { weekLabel: "Week 7 (Mar 17)", activeLearners: 120, readingMinutes: 1060, storiesCompleted: 192 },
    { weekLabel: "Week 8 (Mar 24)", activeLearners: 109, readingMinutes: 930, storiesCompleted: 168 },
  ],
  insights: {
    accessInsight:
      "74% of enrolled learners completed at least one reading session this week. Engagement is highest at Blouvlei Primary (81%). Two schools are below the 75% target — targeted teacher outreach is recommended.",
    learningProgressInsight:
      "Learners in the programme have progressed an average of 1.6 reading levels since enrolment in February. 34 learners have moved from Planet 1 to Planet 3 or higher — demonstrating strong foundational gains in phonics and blending.",
    interventionInsight:
      "22 learners across all four schools have a fluency score below 50. These learners are flagged for small-group intervention. The AI co-pilot has been their most-used support tool. Assigning the Blend It! and Letter Sound Blast missions to this group is the recommended next step.",
  },
};

// ─── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Returns the parent weekly summary (currently a single fixed record).
 *
 * TODO: Accept learnerId and week parameters, query from Supabase.
 */
export function getParentWeeklySummary(): ParentWeeklySummary {
  return parentWeeklySummary;
}

/**
 * Returns the teacher class summary.
 *
 * TODO: Accept classId/teacherId and week parameters, query from Supabase.
 */
export function getTeacherClassSummary(): TeacherClassSummary {
  return teacherClassSummary;
}

/**
 * Returns the admin platform impact summary.
 *
 * TODO: Compute from Supabase aggregates on demand.
 */
export function getAdminImpactSummary(): AdminImpactSummary {
  return adminImpactSummary;
}

/**
 * Returns the programme summary.
 *
 * TODO: Accept programmeId parameter, query from Supabase `programmes` table.
 */
export function getProgrammeSummary(): ProgrammeSummary {
  return programmeSummary;
}
