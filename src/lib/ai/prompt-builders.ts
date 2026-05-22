// TODO: Integrate with OpenAI API (or similar) for real AI generation
// TODO: Load prompt files dynamically when calling real AI models
// TODO: Add rate limiting and cost tracking per AI call
// TODO: Add response validation against expected JSON schemas

// ============================================================
// Types
// ============================================================

export interface StoryGenerationInput {
  learnerAge: number;
  readingLevelId: string;
  targetSkillId: string;
  interest?: string;
  wordCount?: number;
  language?: string;
}

export interface ReadingCoachInput {
  learnerId: string;
  storyId: string;
  selectedWord?: string;
  readingState: 'listening' | 'paused' | 'struggling' | 'completed' | 'idle';
  supportType?: 'encouragement' | 'sound-it-out' | 'try-again' | 'comprehension' | 'celebration';
}

export interface ComprehensionCheckInput {
  storyId: string;
  readingLevelId: string;
  targetSkillId: string;
  storyTitle: string;
  storySections: string[];
  vocabularyWords: string[];
  questionCount?: number;
}

export interface ParentReportInput {
  learnerId: string;
  learnerName: string;
  learnerAge: number;
  currentReadingLevel: string;
  readingMinutesThisWeek: number;
  storiesCompleted: number;
  streakDays: number;
  fluencyScore: number;
  comprehensionScore: number;
  accuracyPercentage: number;
  strengths: string[];
  skillGaps: string[];
  recentStoryTitles: string[];
  weekStart: string;
  weekEnd: string;
}

export interface TeacherRecommendationInput {
  classId?: string;
  learners: {
    learnerId: string;
    name: string;
    age: number;
    currentReadingLevelId: string;
    fluencyScore: number;
    comprehensionScore: number;
    accuracyPercentage: number;
    skillGaps: string[];
    strengths: string[];
    readingMinutesThisWeek: number;
    storiesCompleted: number;
    streakDays: number;
    lastActive: string;
  }[];
  focusArea?: string;
  weekNumber?: number;
}

export interface ContentSafetyInput {
  storyId: string;
  title: string;
  storySections: string[];
  targetReadingLevelId: string;
  targetSkillId: string;
  vocabularyWords: string[];
  comprehensionQuestions: { question: string; options: string[] }[];
  wordCount: number;
  createdByAi: boolean;
}

// ============================================================
// Prompt Builder Functions
// ============================================================

/**
 * Builds a structured payload for AI story generation.
 * References: lib/ai/prompts/generate-story.md
 */
export function buildStoryGenerationPayload(input: StoryGenerationInput) {
  // TODO: Load generate-story.md as system prompt
  // TODO: Send to OpenAI API with structured output format
  return {
    systemPromptRef: 'lib/ai/prompts/generate-story.md',
    payload: {
      learnerAge: input.learnerAge,
      readingLevelId: input.readingLevelId,
      targetSkillId: input.targetSkillId,
      interest: input.interest || 'adventure',
      wordCount: input.wordCount || 150,
      language: input.language || 'en',
    },
    expectedOutputFields: [
      'title',
      'storySections',
      'vocabularyWords',
      'comprehensionQuestions',
      'targetSkill',
      'readingLevel',
      'safetyNotes',
    ],
  };
}

/**
 * Builds a structured payload for the AI reading coach.
 * References: lib/ai/prompts/reading-coach.md
 */
export function buildReadingCoachPayload(input: ReadingCoachInput) {
  // TODO: Load reading-coach.md as system prompt
  // TODO: Integrate with speech-to-speech pipeline
  return {
    systemPromptRef: 'lib/ai/prompts/reading-coach.md',
    payload: {
      learnerId: input.learnerId,
      storyId: input.storyId,
      selectedWord: input.selectedWord || null,
      readingState: input.readingState,
      supportType: input.supportType || inferSupportType(input.readingState),
    },
    expectedOutputFields: [
      'message',
      'suggestedAction',
      'audioPlaceholder',
      'supportLevel',
    ],
  };
}

/**
 * Builds a structured payload for comprehension check generation.
 * References: lib/ai/prompts/comprehension-check.md
 */
export function buildComprehensionCheckPayload(input: ComprehensionCheckInput) {
  // TODO: Load comprehension-check.md as system prompt
  // TODO: Support both generation and marking modes
  return {
    systemPromptRef: 'lib/ai/prompts/comprehension-check.md',
    payload: {
      storyId: input.storyId,
      readingLevelId: input.readingLevelId,
      targetSkillId: input.targetSkillId,
      storyTitle: input.storyTitle,
      storySections: input.storySections,
      vocabularyWords: input.vocabularyWords,
      questionCount: input.questionCount || 4,
    },
    expectedOutputFields: [
      'questions',
      'feedbackTemplates',
      'difficultyLevel',
    ],
  };
}

/**
 * Builds a structured payload for parent report generation.
 * References: lib/ai/prompts/parent-report.md
 */
export function buildParentReportPayload(input: ParentReportInput) {
  // TODO: Load parent-report.md as system prompt
  // TODO: Aggregate real reading session data before calling
  return {
    systemPromptRef: 'lib/ai/prompts/parent-report.md',
    payload: {
      learnerName: input.learnerName,
      learnerAge: input.learnerAge,
      currentReadingLevel: input.currentReadingLevel,
      readingMinutesThisWeek: input.readingMinutesThisWeek,
      storiesCompleted: input.storiesCompleted,
      streakDays: input.streakDays,
      fluencyScore: input.fluencyScore,
      comprehensionScore: input.comprehensionScore,
      accuracyPercentage: input.accuracyPercentage,
      strengths: input.strengths,
      skillGaps: input.skillGaps,
      recentStoryTitles: input.recentStoryTitles,
      weekStart: input.weekStart,
      weekEnd: input.weekEnd,
    },
    expectedOutputFields: [
      'warmSummary',
      'whatTheyDid',
      'whatImproved',
      'whatNeedsPractice',
      'recommendedHomeActivity',
      'encouragementLine',
    ],
  };
}

/**
 * Builds a structured payload for teacher recommendation generation.
 * References: lib/ai/prompts/teacher-recommendation.md
 */
export function buildTeacherRecommendationPayload(input: TeacherRecommendationInput) {
  // TODO: Load teacher-recommendation.md as system prompt
  // TODO: Include previous week's recommendations for continuity
  return {
    systemPromptRef: 'lib/ai/prompts/teacher-recommendation.md',
    payload: {
      classId: input.classId || null,
      learners: input.learners,
      focusArea: input.focusArea || null,
      weekNumber: input.weekNumber || 1,
    },
    expectedOutputFields: [
      'summary',
      'priorityLearners',
      'interventionGroups',
      'classRecommendation',
      'teacherActionPlan',
    ],
  };
}

/**
 * Builds a structured payload for content safety review.
 * References: lib/ai/prompts/content-safety.md
 */
export function buildContentSafetyPayload(input: ContentSafetyInput) {
  // TODO: Load content-safety.md as system prompt
  // TODO: Run automatically on every AI-generated story before human review
  return {
    systemPromptRef: 'lib/ai/prompts/content-safety.md',
    payload: {
      storyId: input.storyId,
      title: input.title,
      storySections: input.storySections,
      targetReadingLevelId: input.targetReadingLevelId,
      targetSkillId: input.targetSkillId,
      vocabularyWords: input.vocabularyWords,
      comprehensionQuestions: input.comprehensionQuestions,
      wordCount: input.wordCount,
      createdByAi: input.createdByAi,
    },
    expectedOutputFields: [
      'status',
      'overallRiskLevel',
      'criticalIssues',
      'moderateIssues',
      'readingLevelAlignment',
      'culturalSensitivity',
      'safetyVerdict',
      'reviewerNotes',
      'recommendedAction',
    ],
  };
}

// ============================================================
// Helpers
// ============================================================

function inferSupportType(
  readingState: ReadingCoachInput['readingState']
): ReadingCoachInput['supportType'] {
  switch (readingState) {
    case 'struggling':
      return 'sound-it-out';
    case 'paused':
      return 'try-again';
    case 'completed':
      return 'celebration';
    case 'listening':
      return 'encouragement';
    default:
      return 'encouragement';
  }
}
