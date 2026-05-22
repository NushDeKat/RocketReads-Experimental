/**
 * lib/reading-engine/levels.ts
 *
 * Reading level helper functions for the RocketReads engine.
 *
 * Currently backed by static mock data.
 * TODO: Replace each function's data source with a Supabase query when
 *       the database is connected (see database/schema.sql `reading_levels` table).
 */

import {
  readingLevels,
  type ReadingLevel,
} from "@/lib/mock-data/reading-levels";

// ─── Types ────────────────────────────────────────────────────────────────────

/** Compact progress snapshot used in learner-facing UI. */
export interface LevelProgress {
  levelId: string;
  levelName: string;
  icon: string;
  colourTheme: string;
  /** 0–100 progress percentage within the current level */
  progressPercent: number;
  /** Whether the learner has access to this level */
  unlocked: boolean;
  /** true when progress has reached 100 % */
  isCompleted: boolean;
}

/** Summary card shown on the teacher dashboard per-learner. */
export interface LevelSummaryForTeacher {
  levelId: string;
  levelName: string;
  order: number;
  focusArea: string;
  description: string;
  colourTheme: string;
  /** How far this learner is through the level (0–100) */
  progressPercent: number;
  /** Learner-friendly planet label, e.g. "Planet 3" */
  planetLabel: string;
}

// ─── Helper functions ─────────────────────────────────────────────────────────

/**
 * Return a reading level by its unique id.
 *
 * TODO: Replace with `supabase.from('reading_levels').select('*').eq('id', id).single()`
 */
export function getLevelById(id: string): ReadingLevel | undefined {
  return readingLevels.find((l) => l.id === id);
}

/**
 * Return the next reading level after the given one (by `order`).
 * Returns `undefined` if the given level is the highest.
 *
 * TODO: Replace with a Supabase query ordered by `order` with `gt` filter.
 */
export function getNextLevel(currentId: string): ReadingLevel | undefined {
  const current = getLevelById(currentId);
  if (!current) return undefined;
  return readingLevels.find((l) => l.order === current.order + 1);
}

/**
 * Return the previous reading level before the given one (by `order`).
 * Returns `undefined` if the given level is the lowest (order 0).
 *
 * TODO: Replace with a Supabase query ordered by `order` with `lt` filter.
 */
export function getPreviousLevel(currentId: string): ReadingLevel | undefined {
  const current = getLevelById(currentId);
  if (!current || current.order === 0) return undefined;
  return readingLevels.find((l) => l.order === current.order - 1);
}

/**
 * Return a `LevelProgress` snapshot for the given level id.
 *
 * The `progress` field on the mock ReadingLevel represents how far the
 * current demo learner is through that level (0–100).
 *
 * TODO: Accept a `learnerId` parameter and derive progress from
 *       `reading_sessions` aggregated per level in Supabase.
 */
export function getLevelProgress(levelId: string): LevelProgress | null {
  const level = getLevelById(levelId);
  if (!level) return null;
  return {
    levelId: level.id,
    levelName: level.name,
    icon: level.icon,
    colourTheme: level.colourTheme,
    progressPercent: level.progress,
    unlocked: level.unlocked,
    isCompleted: level.progress >= 100,
  };
}

/**
 * Return all reading levels that are currently unlocked.
 *
 * TODO: Accept a `learnerId` and query `learner_missions` / `reading_sessions`
 *       to derive which levels are actually accessible for that learner.
 */
export function getUnlockedLevels(): ReadingLevel[] {
  return readingLevels.filter((l) => l.unlocked);
}

/**
 * Return a short learner-friendly label for a reading level.
 *
 * Examples:
 *   "level-1" → "Launchpad 🚀"
 *   "level-3" → "Word Builder 🌍"
 *
 * TODO: Localise this label using the learner's language preference once
 *       multi-language support is added.
 */
export function getLevelLabelForLearner(levelId: string): string {
  const level = getLevelById(levelId);
  if (!level) return levelId;
  return `${level.planetName} ${level.icon}`;
}

/**
 * Return a `LevelSummaryForTeacher` used in teacher-facing dashboards.
 *
 * Provides professional language (level name, focus area, description)
 * alongside the learner's progress within the level.
 *
 * TODO: Accept `learnerId` and derive `progressPercent` from Supabase
 *       `reading_sessions` aggregated for that learner at this level.
 */
export function getLevelSummaryForTeacher(levelId: string): LevelSummaryForTeacher | null {
  const level = getLevelById(levelId);
  if (!level) return null;

  // Derive a short planet label, e.g. "Planet 3" or "Planet 1"
  const planetLabel = `Planet ${level.order}`;

  return {
    levelId: level.id,
    levelName: level.name,
    order: level.order,
    focusArea: level.focusArea,
    description: level.description,
    colourTheme: level.colourTheme,
    progressPercent: level.progress,
    planetLabel,
  };
}

/**
 * Return all reading levels sorted by order (ascending).
 * Convenience wrapper used when iterating the full level sequence.
 *
 * TODO: Replace with a Supabase `select('*').order('order')` query.
 */
export function getAllLevelsSorted(): ReadingLevel[] {
  return [...readingLevels].sort((a, b) => a.order - b.order);
}
