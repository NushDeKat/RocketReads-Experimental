// ─── Reward Types ─────────────────────────────────────────────────────────────

export interface Badge {
  id: string;
  name: string;
  description: string;
  /** Emoji used as an icon placeholder */
  icon: string;
  earned: boolean;
  /** ISO date string — only present when earned === true */
  earnedAt?: string;
  /** Category helps the UI group badges */
  category: "reading" | "fluency" | "streak" | "comprehension" | "milestone" | "bonus";
}

export interface RocketUpgrade {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  /** Fuel points required to unlock */
  fuelCost: number;
  unlockedAt?: string;
}

export interface StreakReward {
  /** The day milestone that triggers this reward, e.g. 3, 7, 14, 30 */
  streakDays: number;
  label: string;
  description: string;
  icon: string;
  rewardType: "rocket-fuel" | "badge" | "planet-unlock" | "stars";
  rewardValue: number;
  /** Whether the current learner has already earned this reward */
  earned: boolean;
}

export interface UnlockedPlanet {
  /** References ReadingLevel.id */
  readingLevelId: string;
  planetName: string;
  icon: string;
  unlockedAt: string;
}

// ─── Badges ───────────────────────────────────────────────────────────────────

/**
 * All badges in the RocketReads rewards system.
 * Earned badges reflect Mia's (currentLearner) progress.
 *
 * TODO: Replace with Supabase `learner_badges` join query.
 */
export const badges: Badge[] = [
  // ── Earned badges ─────────────────────────────────────────────────────────
  {
    id: "badge-first-story",
    name: "First Story",
    description: "You completed your very first story. Your adventure has begun!",
    icon: "BookOpen",
    earned: true,
    earnedAt: "2026-04-01T09:15:00Z",
    category: "reading",
  },
  {
    id: "badge-sound-star",
    name: "Sound Star",
    description: "You mastered all your letter sounds. You are a sound superstar!",
    icon: "Star",
    earned: true,
    earnedAt: "2026-04-05T10:30:00Z",
    category: "fluency",
  },
  {
    id: "badge-rhyme-time",
    name: "Rhyme Time",
    description: "You aced the Rhyme Rocket mission. Those words all sound the same at the end!",
    icon: "Music",
    earned: true,
    earnedAt: "2026-04-08T11:00:00Z",
    category: "reading",
  },
  {
    id: "badge-3-day-streak",
    name: "3-Day Streak",
    description: "You read for three days in a row. Keep that rocket flying!",
    icon: "Flame",
    earned: true,
    earnedAt: "2026-04-12T08:45:00Z",
    category: "streak",
  },
  {
    id: "badge-word-builder",
    name: "Word Builder",
    description: "You built ten short words from letters. You are a Word Builder!",
    icon: "Layers",
    earned: true,
    earnedAt: "2026-04-15T14:20:00Z",
    category: "reading",
  },
  {
    id: "badge-story-detective",
    name: "Story Detective",
    description: "You answered all the comprehension questions correctly. Great detective work!",
    icon: "Search",
    earned: true,
    earnedAt: "2026-04-18T09:00:00Z",
    category: "comprehension",
  },
  {
    id: "badge-print-explorer",
    name: "Print Explorer",
    description: "You explored how a book works — title, words, pages, and all!",
    icon: "BookText",
    earned: true,
    earnedAt: "2026-03-28T10:10:00Z",
    category: "milestone",
  },
  {
    id: "badge-5-stories",
    name: "5 Stories Read",
    description: "You have read five whole stories. You are on a reading roll!",
    icon: "Sparkles",
    earned: true,
    earnedAt: "2026-04-22T15:30:00Z",
    category: "milestone",
  },

  // ── Locked badges ──────────────────────────────────────────────────────────
  {
    id: "badge-7-day-streak",
    name: "7-Day Streak",
    description: "Read for seven days in a row to earn this badge.",
    icon: "Flame",
    earned: false,
    category: "streak",
  },
  {
    id: "badge-fluency-flyer",
    name: "Fluency Flyer",
    description: "Complete three fluency missions to earn this badge.",
    icon: "Plane",
    earned: false,
    category: "fluency",
  },
  {
    id: "badge-comprehension-commander",
    name: "Comprehension Commander",
    description: "Score full marks on five comprehension checks.",
    icon: "Award",
    earned: false,
    category: "comprehension",
  },
  {
    id: "badge-10-stories",
    name: "10 Stories Read",
    description: "Read ten stories to earn this badge.",
    icon: "Medal",
    earned: false,
    category: "milestone",
  },
  {
    id: "badge-word-wizard",
    name: "Word Wizard",
    description: "Complete all Word Missions to earn this badge.",
    icon: "Wand2",
    earned: false,
    category: "reading",
  },
  {
    id: "badge-read-aloud-champion",
    name: "Read Aloud Champion",
    description: "Complete the Read Aloud Champion mission to earn this badge.",
    icon: "Trophy",
    earned: false,
    category: "fluency",
  },
  {
    id: "badge-planet-4-explorer",
    name: "Planet 4 Explorer",
    description: "Reach Planet 4: Sentence Pilot to unlock this badge.",
    icon: "GlobeIcon",
    earned: false,
    category: "milestone",
  },
  {
    id: "badge-inference-ace",
    name: "Inference Ace",
    description: "Score full marks on two inferential comprehension checks.",
    icon: "MessageCircle",
    earned: false,
    category: "comprehension",
  },
  {
    id: "badge-bonus-challenge",
    name: "Bonus Challenger",
    description: "Complete your first Bonus Challenge mission.",
    icon: "Sparkles",
    earned: false,
    category: "bonus",
  },
];

// ─── Rocket Upgrades ──────────────────────────────────────────────────────────

/**
 * Cosmetic rocket upgrades that learners unlock by spending rocket fuel.
 *
 * TODO: Store learner upgrade state in the database.
 */
export const rocketUpgrades: RocketUpgrade[] = [
  {
    id: "upgrade-booster",
    name: "Turbo Booster",
    description: "A shiny turbo booster for your rocket. Whoosh!",
    icon: "Zap",
    unlocked: true,
    fuelCost: 50,
    unlockedAt: "2026-04-10T12:00:00Z",
  },
  {
    id: "upgrade-rainbow-trail",
    name: "Rainbow Trail",
    description: "Leave a colourful trail as your rocket flies through space.",
    icon: "Sparkles",
    unlocked: true,
    fuelCost: 100,
    unlockedAt: "2026-04-20T09:30:00Z",
  },
  {
    id: "upgrade-star-wings",
    name: "Star Wings",
    description: "Add golden wings to your rocket for extra sparkle.",
    icon: "Sparkles",
    unlocked: false,
    fuelCost: 200,
  },
  {
    id: "upgrade-comet-nose",
    name: "Comet Nose",
    description: "A blazing comet-shaped nose cone. Very fast. Very cool.",
    icon: "Zap",
    unlocked: false,
    fuelCost: 300,
  },
  {
    id: "upgrade-planet-shield",
    name: "Planet Shield",
    description: "A round planet shield protects your rocket on every mission.",
    icon: "GlobeIcon",
    unlocked: false,
    fuelCost: 400,
  },
  {
    id: "upgrade-galaxy-paint",
    name: "Galaxy Paint Job",
    description: "Paint your rocket with the colours of the galaxy.",
    icon: "Wand2",
    unlocked: false,
    fuelCost: 600,
  },
];

// ─── Streak Rewards ───────────────────────────────────────────────────────────

/**
 * Milestones rewarded for consecutive reading days.
 *
 * TODO: Evaluate against learner.streakDays dynamically.
 */
export const streakRewards: StreakReward[] = [
  {
    streakDays: 3,
    label: "3-Day Reader",
    description: "You read three days in a row!",
    icon: "Flame",
    rewardType: "rocket-fuel",
    rewardValue: 30,
    earned: true,
  },
  {
    streakDays: 7,
    label: "Week Warrior",
    description: "A whole week of reading. You are amazing!",
    icon: "Sparkles",
    rewardType: "badge",
    rewardValue: 1,
    earned: false,
  },
  {
    streakDays: 14,
    label: "Fortnight Flyer",
    description: "Two weeks of reading! Your rocket is really flying now.",
    icon: "Rocket",
    rewardType: "rocket-fuel",
    rewardValue: 150,
    earned: false,
  },
  {
    streakDays: 30,
    label: "Month Mission Complete",
    description: "Thirty days of reading. You are a true Reading Astronaut!",
    icon: "Trophy",
    rewardType: "planet-unlock",
    rewardValue: 1,
    earned: false,
  },
];

// ─── Unlocked Planets ─────────────────────────────────────────────────────────

/**
 * Planets (reading levels) the current learner has already unlocked.
 *
 * TODO: Derive from learner reading level history in the database.
 */
export const unlockedPlanets: UnlockedPlanet[] = [
  {
    readingLevelId: "level-1",
    planetName: "Planet 1: Launchpad",
    icon: "Rocket",
    unlockedAt: "2026-03-25T08:00:00Z",
  },
  {
    readingLevelId: "level-2",
    planetName: "Planet 2: Sound Station",
    icon: "Volume2",
    unlockedAt: "2026-04-01T08:00:00Z",
  },
  {
    readingLevelId: "level-3",
    planetName: "Planet 3: Word Builder",
    icon: "Layers",
    unlockedAt: "2026-04-15T08:00:00Z",
  },
];

// ─── Aggregated Learner Reward Summary ────────────────────────────────────────

/**
 * A convenience summary of the current learner's reward totals.
 * Used by the rewards page and learner dashboard.
 *
 * TODO: Derive all values from Supabase aggregates.
 */
export const currentLearnerRewardSummary = {
  totalStars: 24,
  rocketFuel: 180,
  streakDays: 5,
  badgesEarned: badges.filter((b) => b.earned).length,
  planetsUnlocked: unlockedPlanets.length,
  rocketUpgradesUnlocked: rocketUpgrades.filter((u) => u.unlocked).length,
};

// ─── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Returns all earned badges.
 *
 * TODO: Replace with Supabase `learner_badges` query filtered by learnerId.
 */
export function getEarnedBadges(): Badge[] {
  return badges.filter((b) => b.earned);
}

/**
 * Returns all badges not yet earned (locked).
 */
export function getLockedBadges(): Badge[] {
  return badges.filter((b) => !b.earned);
}

/**
 * Returns badges filtered by category.
 */
export function getBadgesByCategory(category: Badge["category"]): Badge[] {
  return badges.filter((b) => b.category === category);
}

/**
 * Returns all unlocked rocket upgrades.
 */
export function getUnlockedUpgrades(): RocketUpgrade[] {
  return rocketUpgrades.filter((u) => u.unlocked);
}

/**
 * Returns the next streak reward the learner hasn't earned yet.
 */
export function getNextStreakReward(): StreakReward | undefined {
  return streakRewards.find((r) => !r.earned);
}
