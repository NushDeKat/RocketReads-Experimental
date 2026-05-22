// ─── Reading Level Type ───────────────────────────────────────────────────────

export interface ReadingLevel {
  /** Unique string id, e.g. "level-1", "level-3" */
  id: string;
  /** Display name, e.g. "Planet 3: Word Builder" */
  name: string;
  /** Short planet/location name used in learner UI */
  planetName: string;
  /** Sort order — 1 is the starting point */
  order: number;
  /** One-sentence description for teachers/parents */
  description: string;
  /** Primary reading focus at this level */
  focusArea: string;
  /** Lexile range string, e.g. "BR–100L" */
  lexileRange: string;
  /** Primary brand colour hex for this level */
  colourTheme: string;
  /** Soft background colour hex for cards/panels at this level */
  softBackground: string;
  /** Emoji used as the planet/level icon */
  icon: string;
  /** Whether this level is accessible to the current demo learner */
  unlocked: boolean;
  /** Current learner's progress percentage within this level (0–100) */
  progress: number;
  /** Sample skill names covered at this level */
  sampleSkills: string[];
}

// ─── Reading Levels Data ──────────────────────────────────────────────────────

/**
 * 6 RocketReads reading levels for a Grade 5 SA school year.
 * Lexile progression from BR (Beginning Reader) through 800L+.
 * Ordered by `order` ascending.
 *
 * TODO: Replace with Supabase query when database is connected.
 */
export const readingLevels: ReadingLevel[] = [
  {
    id: "level-1",
    name: "Level 1: Launchpad",
    planetName: "Launchpad",
    order: 1,
    description:
      "Building letter-sound foundations — learners decode CVC words, recognise sight words, and develop print awareness.",
    focusArea: "Letter-sound basics, CVC words, and sight words",
    lexileRange: "BR–100L",
    colourTheme: "#AFAFAF",
    softBackground: "#F5F5F5",
    icon: "Rocket",
    unlocked: true,
    progress: 100,
    sampleSkills: [
      "Letter-sound knowledge",
      "CVC word decoding",
      "High-frequency sight words (set 1)",
      "Print awareness and tracking",
    ],
  },
  {
    id: "level-2",
    name: "Level 2: Sound Station",
    planetName: "Sound Station",
    order: 2,
    description:
      "Strengthening phonics and blending — learners decode simple words and short sentences with growing confidence.",
    focusArea: "Phonics, blending, and decoding simple words",
    lexileRange: "100L–250L",
    colourTheme: "#1CB0F6",
    softBackground: "#EAF7FF",
    icon: "Volume2",
    unlocked: true,
    progress: 75,
    sampleSkills: [
      "Blending sounds to read words",
      "Consonant blends and digraphs",
      "Segmenting words into phonemes",
      "Rhyming and word families",
    ],
  },
  {
    id: "level-3",
    name: "Level 3: Word Builder",
    planetName: "Word Builder",
    order: 3,
    description:
      "Tackling longer words — learners decode multi-syllable words, expand vocabulary, and read short passages.",
    focusArea: "Multi-syllable words and vocabulary building",
    lexileRange: "250L–400L",
    colourTheme: "#7C5CFF",
    softBackground: "#F1EDFF",
    icon: "Layers",
    unlocked: true,
    progress: 40,
    sampleSkills: [
      "Decoding multi-syllable words",
      "Vocabulary in context",
      "Reading short passages",
      "High-frequency sight words (set 2)",
    ],
  },
  {
    id: "level-4",
    name: "Level 4: Sentence City",
    planetName: "Sentence City",
    order: 4,
    description:
      "Reading with understanding — learners read full sentences and paragraphs with accurate comprehension.",
    focusArea: "Fluent sentence reading and comprehension",
    lexileRange: "400L–550L",
    colourTheme: "#58CC02",
    softBackground: "#ECFBE4",
    icon: "BookOpen",
    unlocked: false,
    progress: 0,
    sampleSkills: [
      "Reading sentences fluently",
      "Answering comprehension questions",
      "Using punctuation cues",
      "Understanding paragraph structure",
    ],
  },
  {
    id: "level-5",
    name: "Level 5: Story Galaxy",
    planetName: "Story Galaxy",
    order: 5,
    description:
      "Reading stories with depth — learners infer meaning, read expressively, and discuss what they've read.",
    focusArea: "Story fluency, inference, and expression",
    lexileRange: "550L–700L",
    colourTheme: "#FFC800",
    softBackground: "#FFF7D6",
    icon: "Sparkles",
    unlocked: false,
    progress: 0,
    sampleSkills: [
      "Making inferences from text",
      "Reading with expression",
      "Retelling stories in sequence",
      "Understanding character motivation",
    ],
  },
  {
    id: "level-6",
    name: "Level 6: Independence Orbit",
    planetName: "Independence Orbit",
    order: 6,
    description:
      "Reading independently — learners read a variety of texts, think critically, and monitor their own understanding.",
    focusArea: "Independent reading and critical thinking",
    lexileRange: "700L–800L+",
    colourTheme: "#FF6B6B",
    softBackground: "#FFE5E5",
    icon: "Rocket",
    unlocked: false,
    progress: 0,
    sampleSkills: [
      "Self-monitoring comprehension",
      "Summarising and synthesising",
      "Reading for different purposes",
      "Evaluating and discussing texts",
    ],
  },
];

// ─── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Returns the reading level with the given id, or undefined if not found.
 *
 * TODO: Replace with Supabase `.select().eq('id', id).single()` query.
 */
export function getReadingLevelById(id: string): ReadingLevel | undefined {
  return readingLevels.find((level) => level.id === id);
}

/**
 * Returns the next reading level after the given level, or undefined if the
 * learner is already on the highest level.
 *
 * TODO: Replace with Supabase query when database is connected.
 */
export function getNextReadingLevel(currentId: string): ReadingLevel | undefined {
  const current = getReadingLevelById(currentId);
  if (!current) return undefined;
  return readingLevels.find((level) => level.order === current.order + 1);
}
