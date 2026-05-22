/**
 * lib/reading-engine/recommendations.ts
 *
 * Recommendation logic for learners, parents, and teachers.
 * Uses learner profile, skill gaps, and level data to suggest
 * next actions.
 *
 * TODO: Replace with ML-driven recommendations from Supabase data
 * TODO: Integrate with real reading session history
 * TODO: A/B test recommendation strategies
 */

import type { Learner } from "@/lib/mock-data/learners";
import { missions } from "@/lib/mock-data/missions";
import { getSkillById, getSkillsByLevel } from "@/lib/mock-data/skills";
import { getReadingLevelById } from "@/lib/mock-data/reading-levels";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface MissionRecommendation {
  missionId: string;
  missionTitle: string;
  reason: string;
}

export interface SkillRecommendation {
  skillId: string;
  skillName: string;
  reason: string;
}

export interface TeacherAction {
  action: string;
  priority: "high" | "medium" | "low";
  reason: string;
  targetLearnerIds: string[];
}

export interface ParentActivity {
  icon: string;
  title: string;
  description: string;
  whyItHelps: string;
  time: string;
  difficulty: "Easy" | "Medium" | "Challenge";
}

export interface InterventionGroup {
  id: string;
  name: string;
  focusSkill: string;
  focusSkillIds: string[];
  priority: "High" | "Medium" | "Low";
  accent: string;
  teacherAction: string;
  missionId: string | null;
  scheduleDay: string;
  sessionLength: string;
  description: string;
  learnerIds: string[];
}

// ─── Recommendation Functions ─────────────────────────────────────────────────

/**
 * Recommend the best next mission for a learner based on their skill gaps
 * and current reading level.
 */
export function getRecommendedMissionForLearner(
  learner: Learner
): MissionRecommendation {
  // Try to find a mission that targets one of the learner's skill gaps
  const gapMission = missions.find(
    (m) =>
      m.readingLevelId === learner.currentReadingLevelId &&
      learner.skillGaps.includes(m.targetSkillId) &&
      (m.status === "available" || m.status === "in-progress")
  );

  if (gapMission) {
    const skill = getSkillById(gapMission.targetSkillId);
    return {
      missionId: gapMission.id,
      missionTitle: gapMission.title,
      reason: `Targets ${skill?.learnerFriendlyLabel ?? "a skill"} — an area that needs practice.`,
    };
  }

  // Fall back to any available mission at their level
  const levelMission = missions.find(
    (m) =>
      m.readingLevelId === learner.currentReadingLevelId &&
      m.status === "available"
  );

  if (levelMission) {
    return {
      missionId: levelMission.id,
      missionTitle: levelMission.title,
      reason: "Matches current reading level and is ready to start.",
    };
  }

  // Last resort: use the learner's already-recommended mission
  return {
    missionId: learner.recommendedMissionId,
    missionTitle: "Daily Mission",
    reason: "Continue building reading confidence at your level.",
  };
}

/**
 * Recommend which skill the learner should focus on next.
 */
export function getRecommendedSkillFocus(learner: Learner): SkillRecommendation {
  // Priority: first gap skill at their level
  const levelSkills = getSkillsByLevel(learner.currentReadingLevelId);
  const gapAtLevel = levelSkills.find((s) => learner.skillGaps.includes(s.id));

  if (gapAtLevel) {
    return {
      skillId: gapAtLevel.id,
      skillName: gapAtLevel.learnerFriendlyLabel,
      reason: `This is a key skill for ${getReadingLevelById(learner.currentReadingLevelId)?.planetName ?? "your level"} that needs more practice.`,
    };
  }

  // If no gaps at level, pick first gap from any level
  if (learner.skillGaps.length > 0) {
    const skill = getSkillById(learner.skillGaps[0]);
    return {
      skillId: learner.skillGaps[0],
      skillName: skill?.learnerFriendlyLabel ?? "Reading skill",
      reason: "This is an area that could use extra attention.",
    };
  }

  // No gaps — recommend next-level exploration
  const nextLevelSkills = getSkillsByLevel(
    learner.currentReadingLevelId.replace(/\d+$/, (n) => String(Number(n) + 1))
  );

  if (nextLevelSkills.length > 0) {
    return {
      skillId: nextLevelSkills[0].id,
      skillName: nextLevelSkills[0].learnerFriendlyLabel,
      reason: "You're ready to start exploring the next level!",
    };
  }

  return {
    skillId: "skill-fluency",
    skillName: "Fluency",
    reason: "Keep building smooth, confident reading.",
  };
}

/**
 * Generate a recommended teacher action based on class data.
 */
export function getTeacherRecommendedAction(
  learnersNeedingSupport: Learner[]
): TeacherAction {
  if (learnersNeedingSupport.length === 0) {
    return {
      action: "All learners are progressing well. Consider introducing enrichment challenges.",
      priority: "low",
      reason: "No learners currently flagged for support.",
      targetLearnerIds: [],
    };
  }

  // Find the most common skill gap among struggling learners
  const gapCounts: Record<string, number> = {};
  for (const l of learnersNeedingSupport) {
    for (const gap of l.skillGaps) {
      gapCounts[gap] = (gapCounts[gap] || 0) + 1;
    }
  }

  const topGap = Object.entries(gapCounts).sort((a, b) => b[1] - a[1])[0];
  const topSkill = topGap ? getSkillById(topGap[0]) : null;

  const affectedIds = learnersNeedingSupport
    .filter((l) => l.skillGaps.includes(topGap?.[0] ?? ""))
    .map((l) => l.id);

  return {
    action: topSkill
      ? `Run a small-group session on ${topSkill.learnerFriendlyLabel}. ${topSkill.sampleActivity}`
      : "Schedule individual reading conferences with struggling learners.",
    priority: learnersNeedingSupport.length >= 3 ? "high" : "medium",
    reason: topSkill
      ? `${affectedIds.length} learner(s) have gaps in ${topSkill.name}.`
      : `${learnersNeedingSupport.length} learner(s) need extra support.`,
    targetLearnerIds: affectedIds,
  };
}

/**
 * Generate a home reading activity suggestion for a parent.
 */
export function getParentHomeActivity(learner: Learner): ParentActivity[] {
  const level = getReadingLevelById(learner.currentReadingLevelId);
  const levelOrder = level?.order ?? 3;

  const activities: ParentActivity[] = [];

  // Always include a bedtime story suggestion
  activities.push({
    icon: "BookOpen",
    title: "Bedtime Story Time",
    description: `Read one short story together at bedtime. Let ${learner.name} choose the book.`,
    whyItHelps: "Builds a love of reading and improves listening comprehension.",
    time: "10 min",
    difficulty: "Easy",
  });

  // Skill-gap-based activities
  if (learner.skillGaps.includes("skill-letter-sound-knowledge") || levelOrder <= 2) {
    activities.push({
      icon: "Volume2",
      title: "Sound Safari",
      description: `Walk around the house and find things that start with the same sound. Try the /s/ sound today!`,
      whyItHelps: "Strengthens letter-sound connections in a playful way.",
      time: "5 min",
      difficulty: "Easy",
    });
  }

  if (learner.skillGaps.includes("skill-blending") || levelOrder <= 3) {
    activities.push({
      icon: "Puzzle",
      title: "Robot Talk",
      description: `Say words in "robot voice" (sound by sound: c-a-t) and have ${learner.name} blend them together.`,
      whyItHelps: "Practises blending sounds into whole words — a key decoding skill.",
      time: "5 min",
      difficulty: "Easy",
    });
  }

  if (learner.skillGaps.includes("skill-sight-words") || levelOrder >= 3) {
    activities.push({
      icon: "Eye",
      title: "Word Treasure Hunt",
      description: `Write 5 sight words on sticky notes and hide them. ${learner.name} reads each word they find.`,
      whyItHelps: "Builds instant recognition of common words, boosting reading speed.",
      time: "10 min",
      difficulty: "Medium",
    });
  }

  if (learner.fluencyScore < 65 || levelOrder >= 4) {
    activities.push({
      icon: "Mic",
      title: "Read It Like a Star",
      description: `Pick a favourite page and read it with expression — silly voice, excited voice, whisper voice!`,
      whyItHelps: "Develops fluency and expression by making re-reading fun.",
      time: "5 min",
      difficulty: "Easy",
    });
  }

  if (learner.comprehensionScore < 70 || levelOrder >= 5) {
    activities.push({
      icon: "MessageCircle",
      title: "Story Chat",
      description: `After reading, ask: "What happened first? What was your favourite part? What might happen next?"`,
      whyItHelps: "Builds comprehension through simple retelling and prediction.",
      time: "5 min",
      difficulty: "Medium",
    });
  }

  // Return at most 5 activities
  return activities.slice(0, 5);
}

/**
 * Determine which intervention group a learner belongs to based on their skill gaps.
 */
export function getInterventionGroupForLearner(
  learner: Learner
): { groupName: string; focusArea: string; priority: "High" | "Medium" | "Low" } {
  const gapSet = new Set(learner.skillGaps);

  if (
    gapSet.has("skill-letter-sound-knowledge") ||
    gapSet.has("skill-phonemic-awareness") ||
    gapSet.has("skill-letter-recognition")
  ) {
    return {
      groupName: "Letter-Sound Support",
      focusArea: "Letter-sound knowledge & phonemic awareness",
      priority: "High",
    };
  }

  if (gapSet.has("skill-blending") || gapSet.has("skill-segmenting")) {
    return {
      groupName: "Blending Builders",
      focusArea: "Blending & segmenting sounds",
      priority: "High",
    };
  }

  if (gapSet.has("skill-fluency") || gapSet.has("skill-expression")) {
    return {
      groupName: "Fluency Flyers",
      focusArea: "Reading fluency & expression",
      priority: "Medium",
    };
  }

  if (
    gapSet.has("skill-literal-comprehension") ||
    gapSet.has("skill-inferential-comprehension") ||
    gapSet.has("skill-retelling")
  ) {
    return {
      groupName: "Comprehension Explorers",
      focusArea: "Understanding & retelling stories",
      priority: "Medium",
    };
  }

  return {
    groupName: "General Practice",
    focusArea: "Balanced reading practice",
    priority: "Low",
  };
}

/**
 * Generate full intervention groups from a list of learners.
 * Groups learners by their primary gap area.
 */
export function generateInterventionGroups(
  allLearners: Learner[]
): InterventionGroup[] {
  const groupMap: Record<string, { learnerIds: string[]; priority: "High" | "Medium" | "Low" }> = {};

  for (const learner of allLearners) {
    if (learner.skillGaps.length === 0) continue;
    const { groupName, priority } = getInterventionGroupForLearner(learner);
    if (!groupMap[groupName]) {
      groupMap[groupName] = { learnerIds: [], priority };
    }
    groupMap[groupName].learnerIds.push(learner.id);
  }

  const GROUP_CONFIGS: Record<string, Omit<InterventionGroup, "learnerIds" | "priority">> = {
    "Letter-Sound Support": {
      id: "letter-sound",
      name: "Letter-Sound Support",
      focusSkill: "Letter-sound knowledge & phonemic awareness",
      focusSkillIds: ["skill-letter-sound-knowledge", "skill-phonemic-awareness", "skill-letter-recognition"],
      accent: "#FF6B6B",
      teacherAction: "Use letter-sound cards in a small group. Focus on short vowels a, e, i. Play 'match the sound' games.",
      missionId: "mission-sound-letter-sounds",
      scheduleDay: "Monday",
      sessionLength: "15 min",
      description: "Learners who need explicit support connecting written letters to their sounds.",
    },
    "Blending Builders": {
      id: "blending",
      name: "Blending Builders",
      focusSkill: "Blending & segmenting sounds",
      focusSkillIds: ["skill-blending", "skill-segmenting", "skill-cvc-decoding"],
      accent: "#FFC800",
      teacherAction: "Use CVC word cards. Model slow blending, then fast. Use tapping mats for segmenting.",
      missionId: "mission-sound-blending",
      scheduleDay: "Tuesday",
      sessionLength: "15 min",
      description: "Learners who can identify sounds but struggle to blend them into words.",
    },
    "Fluency Flyers": {
      id: "fluency",
      name: "Fluency Flyers",
      focusSkill: "Reading fluency & expression",
      focusSkillIds: ["skill-fluency", "skill-expression", "skill-sentence-reading"],
      accent: "#1CB0F6",
      teacherAction: "Partner reading with a fluent peer. Use repeated reading of short familiar texts. Model expression.",
      missionId: "mission-fluency-expression",
      scheduleDay: "Wednesday",
      sessionLength: "20 min",
      description: "Learners who can decode but read slowly or without expression.",
    },
    "Comprehension Explorers": {
      id: "comprehension",
      name: "Comprehension Explorers",
      focusSkill: "Understanding & retelling stories",
      focusSkillIds: ["skill-literal-comprehension", "skill-inferential-comprehension", "skill-retelling"],
      accent: "#7C5CFF",
      teacherAction: "Use picture walks before reading. Ask prediction questions. Practice retelling with story maps.",
      missionId: "mission-comp-questions",
      scheduleDay: "Thursday",
      sessionLength: "20 min",
      description: "Learners who read fluently but struggle to recall or explain what they read.",
    },
    "General Practice": {
      id: "general",
      name: "General Practice",
      focusSkill: "Balanced reading practice",
      focusSkillIds: ["skill-vocabulary", "skill-sight-words"],
      accent: "#58CC02",
      teacherAction: "Assign independent reading at current level. Check in weekly with a quick oral reading sample.",
      missionId: null,
      scheduleDay: "Friday",
      sessionLength: "10 min",
      description: "Learners who are progressing well but benefit from regular practice.",
    },
  };

  const groups: InterventionGroup[] = [];

  for (const [name, data] of Object.entries(groupMap)) {
    const config = GROUP_CONFIGS[name];
    if (config) {
      groups.push({
        ...config,
        priority: data.priority,
        learnerIds: data.learnerIds,
      });
    }
  }

  // Sort by priority
  const priorityOrder = { High: 0, Medium: 1, Low: 2 };
  groups.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return groups;
}
