// ─── Mission Types ────────────────────────────────────────────────────────────

export type MissionCategory =
  | "Story Missions"
  | "Sound Missions"
  | "Word Missions"
  | "Fluency Missions"
  | "Comprehension Missions"
  | "Bonus Challenges";

export type MissionStatus =
  | "locked"
  | "available"
  | "in-progress"
  | "completed";

export type RewardType = "stars" | "rocket-fuel" | "badge" | "planet-unlock";

export interface Mission {
  id: string;
  title: string;
  category: MissionCategory;
  description: string;
  /** References ReadingLevel.id */
  readingLevelId: string;
  /** References ReadingSkill.id */
  targetSkillId: string;
  estimatedMinutes: number;
  rewardType: RewardType;
  /** Quantity of the reward (stars count, fuel points, etc.) */
  rewardValue: number;
  status: MissionStatus;
  /** References Story.id — only set for story-based missions */
  storyId?: string;
  /** Emoji used as an icon placeholder */
  icon: string;
  /** Short instruction written for a child to read */
  learnerFriendlyInstruction: string;
}

// ─── Missions Data ────────────────────────────────────────────────────────────

/**
 * 20 RocketReads missions across 6 categories.
 * Spread across reading levels 0–7 with realistic skill alignment.
 *
 * TODO: Replace with Supabase query when database is connected.
 * TODO: Status should be derived from learner progress, not stored statically.
 */
export const missions: Mission[] = [

  // ── Story Missions (4) ────────────────────────────────────────────────────

  {
    id: "mission-read-loadshedding",
    title: "Read: Loadshedding",
    category: "Story Missions",
    description: "A story about a family making the best of a power cut. Practise blending sounds as you read.",
    readingLevelId: "level-2",
    targetSkillId: "skill-blending",
    estimatedMinutes: 3,
    rewardType: "stars",
    rewardValue: 3,
    status: "available",
    storyId: "loadshedding",
    icon: "Flame",
    learnerFriendlyInstruction: "Read the story out loud. Blend the sounds to read each word. Your Co-Pilot is here to help!",
  },
  {
    id: "mission-read-robot-dog",
    title: "Read: The Robot Dog",
    category: "Story Missions",
    description: "A fun story about a robot pet and a real pet learning to live together. Build your vocabulary!",
    readingLevelId: "level-3",
    targetSkillId: "skill-vocabulary",
    estimatedMinutes: 4,
    rewardType: "stars",
    rewardValue: 3,
    status: "available",
    storyId: "the-robot-dog",
    icon: "Smile",
    learnerFriendlyInstruction: "Read each page carefully. Look out for new words like 'silver' and 'growled'. Can you guess what they mean?",
  },
  {
    id: "mission-read-surfing",
    title: "Read: Surfing at Muizenberg",
    category: "Story Missions",
    description: "A story about learning to surf at Muizenberg Beach. Practise reading smoothly and expressively.",
    readingLevelId: "level-4",
    targetSkillId: "skill-fluency",
    estimatedMinutes: 5,
    rewardType: "stars",
    rewardValue: 4,
    status: "available",
    storyId: "surfing-at-muizenberg",
    icon: "Waves",
    learnerFriendlyInstruction: "Read this story like you are telling it to a friend. Try to read smoothly — not too fast, not too slow!",
  },
  {
    id: "mission-read-drone",
    title: "Read: The Drone Delivery",
    category: "Story Missions",
    description: "A story about a drone delivering a package to the wrong house. Great for inferential comprehension.",
    readingLevelId: "level-5",
    targetSkillId: "skill-inferential-comprehension",
    estimatedMinutes: 7,
    rewardType: "stars",
    rewardValue: 5,
    status: "locked",
    storyId: "the-drone-delivery",
    icon: "Package",
    learnerFriendlyInstruction: "Read the story carefully. Think about WHY the characters do what they do. What are they feeling?",
  },

  // ── Sound Missions (4) ────────────────────────────────────────────────────

  {
    id: "mission-sound-letter-sounds",
    title: "Letter Sound Blast",
    category: "Sound Missions",
    description: "Listen to and match letter sounds. Practise the sounds that letters make.",
    readingLevelId: "level-1",
    targetSkillId: "skill-letter-sound-knowledge",
    estimatedMinutes: 3,
    rewardType: "rocket-fuel",
    rewardValue: 10,
    status: "completed",
    icon: "Type",
    learnerFriendlyInstruction: "Listen to the sound. Find the letter that makes that sound. Ready? Let's go!",
  },
  {
    id: "mission-sound-rhyme-match",
    title: "Rhyme Rocket",
    category: "Sound Missions",
    description: "Match words that rhyme. Listen for words that end in the same sound.",
    readingLevelId: "level-2",
    targetSkillId: "skill-rhyming",
    estimatedMinutes: 4,
    rewardType: "rocket-fuel",
    rewardValue: 10,
    status: "completed",
    icon: "Music",
    learnerFriendlyInstruction: "Which words sound the same at the end? Tap the two words that rhyme!",
  },
  {
    id: "mission-sound-phonemic-tap",
    title: "Sound Tapping",
    category: "Sound Missions",
    description: "Tap out the sounds in a word. How many sounds can you hear?",
    readingLevelId: "level-2",
    targetSkillId: "skill-phonemic-awareness",
    estimatedMinutes: 4,
    rewardType: "rocket-fuel",
    rewardValue: 15,
    status: "available",
    icon: "ThumbsUp",
    learnerFriendlyInstruction: "Listen to the word. Tap once for each sound you hear. /c/ /a/ /t/ — that's three taps!",
  },
  {
    id: "mission-sound-blend-words",
    title: "Blend It!",
    category: "Sound Missions",
    description: "Listen to sounds spoken one at a time and blend them into a word.",
    readingLevelId: "level-3",
    targetSkillId: "skill-blending",
    estimatedMinutes: 5,
    rewardType: "rocket-fuel",
    rewardValue: 15,
    status: "in-progress",
    icon: "Volume2",
    learnerFriendlyInstruction: "I will say the sounds slowly. You put them together to make a word. /m/ ... /oo/ ... /n/ — what's the word?",
  },

  // ── Word Missions (4) ─────────────────────────────────────────────────────

  {
    id: "mission-word-sight-words",
    title: "Sight Word Speed",
    category: "Word Missions",
    description: "Read common sight words as fast as you can. These are words we see all the time!",
    readingLevelId: "level-3",
    targetSkillId: "skill-sight-words",
    estimatedMinutes: 4,
    rewardType: "stars",
    rewardValue: 2,
    status: "available",
    icon: "Zap",
    learnerFriendlyInstruction: "Read each word as fast as you can. Don't sound it out — just read it! You know these words.",
  },
  {
    id: "mission-word-cvc-builder",
    title: "Word Builder",
    category: "Word Missions",
    description: "Build short three-letter words. Put the sounds together to make a real word.",
    readingLevelId: "level-3",
    targetSkillId: "skill-cvc-decoding",
    estimatedMinutes: 5,
    rewardType: "rocket-fuel",
    rewardValue: 20,
    status: "available",
    icon: "Layers",
    learnerFriendlyInstruction: "Choose letters to build a real word. Tap the sounds in order — beginning, middle, end!",
  },
  {
    id: "mission-word-vocabulary-snail",
    title: "Word Explorer: Garden",
    category: "Word Missions",
    description: "Learn new words from the whale watching story. Find out what they mean and how to say them.",
    readingLevelId: "level-3",
    targetSkillId: "skill-vocabulary",
    estimatedMinutes: 5,
    rewardType: "stars",
    rewardValue: 3,
    status: "available",
    storyId: "whale-watching",
    icon: "Leaf",
    learnerFriendlyInstruction: "Read each new word. Listen to how it sounds. Then match it to its meaning. You're a word explorer!",
  },
  {
    id: "mission-word-sentence-reading",
    title: "Sentence Pilot",
    category: "Word Missions",
    description: "Read whole sentences clearly. Pay attention to full stops and commas.",
    readingLevelId: "level-4",
    targetSkillId: "skill-sentence-reading",
    estimatedMinutes: 5,
    rewardType: "rocket-fuel",
    rewardValue: 20,
    status: "locked",
    icon: "Plane",
    learnerFriendlyInstruction: "Read each sentence out loud. Stop at the full stop. Pause at the comma. You are the pilot now!",
  },

  // ── Fluency Missions (4) ──────────────────────────────────────────────────

  {
    id: "mission-fluency-echo-read",
    title: "Echo Reading",
    category: "Fluency Missions",
    description: "Listen to a sentence being read aloud, then read it back the same way.",
    readingLevelId: "level-4",
    targetSkillId: "skill-fluency",
    estimatedMinutes: 5,
    rewardType: "rocket-fuel",
    rewardValue: 25,
    status: "available",
    icon: "Repeat",
    learnerFriendlyInstruction: "Listen carefully to the sentence. Then read it back just like you heard it. Try to match the speed and feeling!",
  },
  {
    id: "mission-fluency-expression",
    title: "Read with Feeling",
    category: "Fluency Missions",
    description: "Read a passage with expression. Make it sound exciting, sad, or funny — whatever fits!",
    readingLevelId: "level-6",
    targetSkillId: "skill-expression",
    estimatedMinutes: 6,
    rewardType: "stars",
    rewardValue: 4,
    status: "locked",
    storyId: "the-township-mural",
    icon: "Mic",
    learnerFriendlyInstruction: "Read this story section out loud. Use your voice to show how the characters feel. Make it come alive!",
  },
  {
    id: "mission-fluency-read-again",
    title: "Read It Again, Faster!",
    category: "Fluency Missions",
    description: "Read the same short passage three times. Try to get a little faster and smoother each time.",
    readingLevelId: "level-5",
    targetSkillId: "skill-fluency",
    estimatedMinutes: 6,
    rewardType: "rocket-fuel",
    rewardValue: 30,
    status: "available",
    storyId: "cross-country",
    icon: "Rocket",
    learnerFriendlyInstruction: "Read this page three times. Each time, try to read it a little more smoothly. You will get better every round!",
  },
  {
    id: "mission-fluency-read-aloud",
    title: "Read Aloud Champion",
    category: "Fluency Missions",
    description: "Read a full story from start to finish without stopping. Show off your reading power!",
    readingLevelId: "level-5",
    targetSkillId: "skill-fluency",
    estimatedMinutes: 8,
    rewardType: "badge",
    rewardValue: 1,
    status: "locked",
    storyId: "shark-spotters",
    icon: "Trophy",
    learnerFriendlyInstruction: "Read the whole story from beginning to end. Do your best and earn the Read Aloud Champion badge!",
  },

  // ── Comprehension Missions (4) ────────────────────────────────────────────

  {
    id: "mission-comp-literal-pip",
    title: "Story Detective: Pip",
    category: "Comprehension Missions",
    description: "Answer questions about the Power Cut Heroes story. Find the answers in the text.",
    readingLevelId: "level-4",
    targetSkillId: "skill-literal-comprehension",
    estimatedMinutes: 5,
    rewardType: "stars",
    rewardValue: 4,
    status: "available",
    storyId: "power-cut-heroes",
    icon: "Search",
    learnerFriendlyInstruction: "Read the questions carefully. The answers are hiding in the story. Can you find them?",
  },
  {
    id: "mission-comp-retell-fat-cat",
    title: "Retell the Story",
    category: "Comprehension Missions",
    description: "Retell the Match Day story in your own words. What happened first, next, and last?",
    readingLevelId: "level-1",
    targetSkillId: "skill-retelling",
    estimatedMinutes: 5,
    rewardType: "rocket-fuel",
    rewardValue: 20,
    status: "available",
    storyId: "the-match-day",
    icon: "BookOpen",
    learnerFriendlyInstruction: "Think about the story. Tell me what happened — beginning, middle, and end. Use your own words!",
  },
  {
    id: "mission-comp-sequence-stars",
    title: "Story Sequence: Stars",
    category: "Comprehension Missions",
    description: "Put the events of The Karoo Road Trip in the right order.",
    readingLevelId: "level-6",
    targetSkillId: "skill-sequencing",
    estimatedMinutes: 6,
    rewardType: "stars",
    rewardValue: 5,
    status: "locked",
    storyId: "the-karoo-road-trip",
    icon: "Star",
    learnerFriendlyInstruction: "What happened first? What happened next? Put the events in the right order to show you understood the story.",
  },
  {
    id: "mission-comp-infer-sunflower",
    title: "Think About It: Sunflowers",
    category: "Comprehension Missions",
    description: "Answer tricky questions about The Time Capsule. Think about why characters do what they do.",
    readingLevelId: "level-6",
    targetSkillId: "skill-inferential-comprehension",
    estimatedMinutes: 7,
    rewardType: "stars",
    rewardValue: 5,
    status: "locked",
    storyId: "the-time-capsule",
    icon: "MessageCircle",
    learnerFriendlyInstruction: "These questions don't have easy answers. Think deeply about the story. What do you think the characters are feeling?",
  },

  // ── Bonus Challenges (4) ──────────────────────────────────────────────────

  {
    id: "mission-bonus-alphabet-hunt",
    title: "Alphabet Hunt",
    category: "Bonus Challenges",
    description: "Find and name every letter of the alphabet. How many can you spot in one minute?",
    readingLevelId: "level-1",
    targetSkillId: "skill-letter-sound-knowledge",
    estimatedMinutes: 3,
    rewardType: "rocket-fuel",
    rewardValue: 15,
    status: "available",
    icon: "Search",
    learnerFriendlyInstruction: "Look at the letters on the screen. Name each one as fast as you can! How many do you know?",
  },
  {
    id: "mission-bonus-segment-challenge",
    title: "Segment It!",
    category: "Bonus Challenges",
    description: "Break words apart into their individual sounds. How many sounds are in each word?",
    readingLevelId: "level-2",
    targetSkillId: "skill-segmenting",
    estimatedMinutes: 4,
    rewardType: "rocket-fuel",
    rewardValue: 20,
    status: "available",
    icon: "Target",
    learnerFriendlyInstruction: "Say the word slowly and break it into sounds. 'Sun' has three sounds: /s/ /u/ /n/. Try the next one!",
  },
  {
    id: "mission-bonus-print-explorer",
    title: "Print Explorer",
    category: "Bonus Challenges",
    description: "Explore how books work. Find the title, the author, the first word, and the last page.",
    readingLevelId: "level-1",
    targetSkillId: "skill-letter-sound-knowledge",
    estimatedMinutes: 3,
    rewardType: "badge",
    rewardValue: 1,
    status: "completed",
    icon: "BookText",
    learnerFriendlyInstruction: "Explore this book page by page. Can you find the title? Can you point to the first word? Great exploring!",
  },
  {
    id: "mission-bonus-5-in-5",
    title: "5 Stories in 5 Days",
    category: "Bonus Challenges",
    description: "Complete one story mission every day for five days in a row. A mega reading challenge!",
    readingLevelId: "level-4",
    targetSkillId: "skill-fluency",
    estimatedMinutes: 35,
    rewardType: "planet-unlock",
    rewardValue: 1,
    status: "available",
    icon: "Sparkles",
    learnerFriendlyInstruction: "Read one story every day for five days. Come back tomorrow and the day after! Can you do it?",
  },
];

// ─── Featured Daily Mission ───────────────────────────────────────────────────

/**
 * The featured mission shown on the learner home screen and at the top of the missions page.
 *
 * TODO: Derive this dynamically from the learner's current level + uncompleted missions.
 * TODO: Rotate daily — store the current daily mission id in the database or edge config.
 */
export const dailyMission: Mission = missions.find(
  (m) => m.id === "mission-read-loadshedding"
)!;

// ─── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Returns the mission with the given id, or undefined if not found.
 *
 * TODO: Replace with Supabase `.select().eq('id', id).single()` query.
 */
export function getMissionById(id: string): Mission | undefined {
  return missions.find((m) => m.id === id);
}

/**
 * Returns all missions in a given category.
 *
 * TODO: Replace with Supabase `.select().eq('category', category)` query.
 */
export function getMissionsByCategory(category: MissionCategory): Mission[] {
  return missions.filter((m) => m.category === category);
}

/**
 * Returns all missions with a given status.
 *
 * TODO: Replace with a learner-specific Supabase query joining learner_missions.
 */
export function getMissionsByStatus(status: MissionStatus): Mission[] {
  return missions.filter((m) => m.status === status);
}
