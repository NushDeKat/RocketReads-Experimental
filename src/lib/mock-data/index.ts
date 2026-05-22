// ─── Learner Mock Data ────────────────────────────────────────────────────────

export const learnerData = {
  name: "Mia",
  currentPlanet: {
    number: 2,
    name: "Sound Station",
    color: "rocket-blue",
  },
  dailyMission: {
    title: "The Moon Cat",
    type: "Read a short story and answer 3 questions",
    reward: 20,
  },
  rocketFuel: 65,
  streak: 5,
  recentBadge: "Sound Explorer",
  stars: 42,
};

// ─── Planet Sections & Mission Map ───────────────────────────────────────────

export const planetSections = [
  {
    number: 1,
    name: "Letter Moon",
    icon: "Moon",
    gradient: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)",
    completedCount: 2,
    totalCount: 2,
    missions: [
      { id: 1, title: "Hello, Moon!", type: "Story", skill: "Letter names", reward: 15, status: "completed", icon: "BookOpen", estMins: 5 },
      { id: 2, title: "The Big Red Hen", type: "Read", skill: "Short vowels", reward: 20, status: "completed", icon: "Smile", estMins: 7 },
    ],
  },
  {
    number: 2,
    name: "Sound Station",
    icon: "Volume2",
    gradient: "linear-gradient(135deg, #7C5CFF 0%, #5A3FCC 100%)",
    completedCount: 0,
    totalCount: 1,
    missions: [
      { id: 3, title: "Sound Hunt", type: "Rocket Launch Check", skill: "Phonics", reward: 25, status: "current", icon: "Search", estMins: 5 },
    ],
  },
  {
    number: 3,
    name: "Word Builder",
    icon: "GlobeIcon",
    gradient: "linear-gradient(135deg, #58CC02 0%, #3F9900 100%)",
    completedCount: 0,
    totalCount: 2,
    missions: [
      { id: 4, title: "The Moon Cat", type: "Story", skill: "Blending", reward: 20, status: "unlocked", icon: "Smile", estMins: 6 },
      { id: 5, title: "Word Builder Blast", type: "Activity", skill: "Word building", reward: 30, status: "locked", icon: "Target", estMins: 8 },
    ],
  },
  {
    number: 4,
    name: "Sentence City",
    icon: "Layers",
    gradient: "linear-gradient(135deg, #FF9500 0%, #CC7700 100%)",
    completedCount: 0,
    totalCount: 2,
    missions: [
      { id: 6, title: "Sentence Station", type: "Read", skill: "Full sentences", reward: 25, status: "locked", icon: "FileText", estMins: 6 },
      { id: 7, title: "Make a Sentence!", type: "Activity", skill: "Sentence building", reward: 30, status: "locked", icon: "FileText", estMins: 8 },
    ],
  },
  {
    number: 5,
    name: "Story Galaxy",
    icon: "Sparkles",
    gradient: "linear-gradient(135deg, #FFC800 0%, #E0A800 100%)",
    completedCount: 0,
    totalCount: 2,
    missions: [
      { id: 8, title: "Star Words", type: "Story", skill: "Sight words", reward: 35, status: "locked", icon: "Star", estMins: 10 },
      { id: 9, title: "Galaxy Story", type: "Read", skill: "Comprehension", reward: 40, status: "locked", icon: "Sparkles", estMins: 12 },
    ],
  },
];

// ─── Stories ─────────────────────────────────────────────────────────────────

export const stories: Record<string, {
  id: string;
  title: string;
  planet: number;
  readingLevel: string;
  sceneEmoji: string;
  sceneGradient: string;
  pages: { text: string; illustration: string }[];
  questions: { question: string; options: string[]; correct: number }[];
  reward: number;
}> = {
  "loadshedding": {
    id: "loadshedding",
    title: "Loadshedding",
    planet: 2,
    readingLevel: "Level 2",
    sceneEmoji: "Candle",
    sceneGradient: "linear-gradient(160deg, #1A0845 0%, #3B1F82 50%, #FFC800 100%)",
    pages: [
      { text: "The lights went off. Again. Mom sighs.", illustration: "Frown" },
      { text: "It is loadshedding. We cannot use the TV or the stove.", illustration: "Zap" },
      { text: "Dad finds the candles. We put them on the table.", illustration: "Flame" },
      { text: "We play a card game by candlelight. I win two rounds.", illustration: "Smile" },
    ],
    questions: [
      { question: "Why did the lights go off?", options: ["A storm", "Loadshedding", "A broken switch", "Bedtime"], correct: 1 },
      { question: "What does the family eat?", options: ["Hot soup", "Pizza", "Cold sandwiches", "Cereal"], correct: 2 },
      { question: "What was more fun?", options: ["TV", "Card game", "Both", "Neither"], correct: 1 },
    ],
    reward: 20,
  },
};

// ─── Launch Check Questions ───────────────────────────────────────────────────

export const launchCheckQuestions = [
  {
    id: 1,
    instruction: "Tap the letter that says",
    highlight: "'mmm'",
    type: "tap" as const,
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
    type: "tap" as const,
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
    type: "tap" as const,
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
    type: "tap" as const,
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
    type: "tap" as const,
    options: [
      { label: "cat", correct: true },
      { label: "elephant", correct: false },
      { label: "umbrella", correct: false },
      { label: "butterfly", correct: false },
    ],
  },
];

// ─── Badges ───────────────────────────────────────────────────────────────────

export const badges = [
  { id: 1, icon: "Moon", title: "First Story", description: "Read your first story", earned: true, colorClass: "from-blue-400 to-blue-600" },
  { id: 2, icon: "Volume2", title: "Sound Explorer", description: "Found 10 letter sounds", earned: true, colorClass: "from-purple-400 to-purple-600" },
  { id: 3, icon: "Target", title: "Word Builder", description: "Built 5 words", earned: true, colorClass: "from-green-400 to-green-600" },
  { id: 4, icon: "Flame", title: "5-Day Streak", description: "Read 5 days in a row", earned: true, colorClass: "from-orange-400 to-red-500" },
  { id: 5, icon: "BookOpen", title: "Story Star", description: "Complete 3 stories", earned: false, colorClass: "from-sky-400 to-sky-600" },
  { id: 6, icon: "Rocket", title: "Rocket Reader", description: "Reach Planet 4", earned: false, colorClass: "from-indigo-400 to-indigo-600" },
  { id: 7, icon: "Sparkles", title: "Fluency Flyer", description: "Read 10 stories", earned: false, colorClass: "from-pink-400 to-pink-600" },
  { id: 8, icon: "Trophy", title: "Galaxy Master", description: "Complete all planets", earned: false, colorClass: "from-yellow-400 to-yellow-600" },
];

// ─── Rocket Upgrades ──────────────────────────────────────────────────────────

export const rocketUpgrades = [
  { id: 1, icon: "Rocket", title: "Basic Rocket", description: "Your starting rocket", unlocked: true },
  { id: 2, icon: "Zap", title: "Turbo Boost", description: "Reach 50 rocket fuel", unlocked: true },
  { id: 3, icon: "Sparkles", title: "Rainbow Trail", description: "Complete Planet 3: Word Builder", unlocked: false },
  { id: 4, icon: "Sparkles", title: "Star Engine", description: "Earn 100 stars", unlocked: false },
];


// ─── Parent Mock Data ────────────────────────────────────────────────────────

export const parentData = {
  childName: "Mia",
  readingMinutes: 47,
  storiesCompleted: 8,
  currentLevel: "Level 3 – Word Builder",
  strengths: ["Letter sounds", "Rhyming words", "Story recall"],
  needsPractice: ["Blending CVC words", "Sight words"],
  weeklyNote:
    "Mia has been reading more confidently this week! She completed two new stories and earned her Sound Explorer badge.",
  suggestedActivity: "Practice blending 3-letter words together at home using fridge magnets or letter cards.",
};

// ─── Teacher Mock Data ────────────────────────────────────────────────────────

export const teacherData = {
  className: "Room 4B",
  totalLearners: 24,
  activeToday: 18,
  averageLevel: 2.8,
  levelDistribution: [
    { level: "Level 1 – Letter Moon", count: 4 },
    { level: "Level 2 – Sound Station", count: 7 },
    { level: "Level 3 – Word Builder", count: 8 },
    { level: "Level 4 – Sentence City", count: 3 },
    { level: "Level 5 – Story Galaxy", count: 2 },
  ],
  needingSupport: [
    { name: "Liam", area: "Letter recognition", level: 1 },
    { name: "Ava", area: "Blending sounds", level: 2 },
    { name: "Noah", area: "Sight words", level: 2 },
  ],
  recentAssignments: [
    { title: "The Moon Cat", assignedTo: "Full class", completionRate: 75 },
    { title: "Red Hat Sam", assignedTo: "Group A", completionRate: 100 },
  ],
};

// ─── Admin Mock Data ──────────────────────────────────────────────────────────

export const adminData = {
  storiesCreated: 156,
  storiesInReview: 12,
  totalLearners: 1240,
  activeSchools: 18,
  readingLevels: 5,
  skillsCovered: 32,
  aiSafetyStatus: "All Clear",
  engagementMetrics: {
    dailyActiveUsers: 834,
    averageSessionMinutes: 12,
    missionsCompletedToday: 2150,
    averageAccuracy: 82,
  },
  contentCoverage: [
    { skill: "Phonemic awareness", stories: 34 },
    { skill: "Phonics", stories: 42 },
    { skill: "Fluency", stories: 28 },
    { skill: "Vocabulary", stories: 31 },
    { skill: "Comprehension", stories: 21 },
  ],
};
