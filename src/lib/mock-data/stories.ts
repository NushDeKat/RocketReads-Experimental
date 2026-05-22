// ─── Story Types ──────────────────────────────────────────────────────────────

export type StoryStatus = "draft" | "in-review" | "approved" | "needs-changes";
export type SafetyStatus = "pending" | "approved" | "flagged";
export type ComprehensionQuestionType =
  | "literal"
  | "vocabulary"
  | "inference"
  | "sequencing"
  | "retelling";

export interface VocabularyWord {
  /** Target word as it appears in the story */
  word: string;
  /** Child-friendly definition */
  definition: string;
  /** Phonics sound-it-out hint for the reading co-pilot */
  soundHint: string;
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  options: string[];
  /** 0-based index of the correct option */
  correctAnswer: number;
  /** Explanation shown after answering */
  explanation: string;
  type: ComprehensionQuestionType;
}

/**
 * A single illustrated page of a story.
 * imageUrl is populated after gpt-image-1 generation and upload to Supabase Storage.
 * imagePrompt records what was sent to the image model (useful for regeneration).
 */
export interface StoryPage {
  /** The text shown on this page — kept short (10–25 words for early levels) */
  text: string;
  /** Permanent URL from Supabase Storage, or undefined for mock/placeholder stories */
  imageUrl?: string;
  /** The prompt used to generate this illustration — stored for transparency & regeneration */
  imagePrompt?: string;
  /** Accessible description of the illustration */
  imageAlt?: string;
}

export interface Story {
  /** Unique id — also used as the URL slug, e.g. /learner/read/loadshedding */
  id: string;
  title: string;
  /** References ReadingLevel.id */
  readingLevelId: string;
  /** References ReadingSkill.id */
  targetSkillId: string;
  wordCount: number;
  estimatedMinutes: number;
  /**
   * Illustrated pages — the canonical page data for the story reader.
   * For existing mock stories, each page maps from the original sections[] entry.
   * For AI-generated stories, pages are created by gpt-4o and illustrated by gpt-image-1.
   */
  pages: StoryPage[];
  /**
   * @deprecated Use pages[].text instead.
   * Kept for backward-compat while old reader references are migrated.
   */
  sections: string[];
  vocabularyWords: VocabularyWord[];
  comprehensionQuestions: ComprehensionQuestion[];
  /** Emoji used as a placeholder when no imageUrl is available */
  illustrationPlaceholder: string;
  status: StoryStatus;
  createdByAi: boolean;
  safetyStatus: SafetyStatus;
  /** ID of the learner who generated this story, for personal library queries */
  createdByLearnerId?: string;
  /** Supabase Storage URL for the book cover image */
  coverImageUrl?: string;
}

// ─── Stories Data ─────────────────────────────────────────────────────────────

/**
 * 24 RocketReads stories for Grade 5 South African learners.
 * 4 stories per level across 6 levels (BR–800L+).
 * All themes are age-appropriate for 10–11 year olds.
 *
 * TODO: Replace with Supabase query when database is connected.
 */
export const stories: Story[] = [

  // ═══════════════════════════════════════════════════════════════════════════
  // LEVEL 1: LAUNCHPAD (BR–100L)
  // Short text, familiar words, simple CVC/sight word focus
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: "the-match-day",
    title: "The Match Day",
    readingLevelId: "level-1",
    targetSkillId: "skill-cvc-decoding",
    wordCount: 55,
    estimatedMinutes: 3,
    sections: [],
    pages: [
      { text: "It is match day. The sun is hot." },
      { text: "Dan has his kit. Red top. Red socks." },
      { text: "He can run. He can kick." },
      { text: "The ball hits the net. Goal!" },
      { text: "His team did win. Dan is glad." },
    ],
    vocabularyWords: [
      { word: "match", definition: "A game between two teams.", soundHint: "/m/ /a/ /tch/ — match" },
      { word: "goal", definition: "When the ball goes into the net to score a point.", soundHint: "/g/ /oa/ /l/ — goal" },
      { word: "kit", definition: "The special clothes you wear for sport.", soundHint: "/k/ /i/ /t/ — kit" },
    ],
    comprehensionQuestions: [
      { id: "md-1", question: "What day is it?", options: ["Match day", "School day", "Rest day", "Market day"], correctAnswer: 0, explanation: "The story says 'It is match day.'", type: "literal" },
      { id: "md-2", question: "What colour is Dan's kit?", options: ["Blue", "Green", "Red", "Yellow"], correctAnswer: 2, explanation: "Dan has a red top and red socks.", type: "literal" },
      { id: "md-3", question: "How does Dan feel at the end?", options: ["Sad", "Glad", "Tired", "Scared"], correctAnswer: 1, explanation: "The story says Dan is glad because his team won.", type: "literal" },
    ],
    illustrationPlaceholder: "⚽",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "my-street",
    title: "My Street",
    readingLevelId: "level-1",
    targetSkillId: "skill-sight-words",
    wordCount: 52,
    estimatedMinutes: 3,
    sections: [],
    pages: [
      { text: "This is my street. It is long." },
      { text: "I can see a shop. The shop has bread." },
      { text: "A dog sits at the gate. It is big." },
      { text: "A man sells fruit. Red and green." },
      { text: "I like my street. It is home." },
    ],
    vocabularyWords: [
      { word: "street", definition: "A road in a town where people live.", soundHint: "/s/ /t/ /r/ /ee/ /t/ — street" },
      { word: "gate", definition: "A door in a fence or wall.", soundHint: "/g/ /ay/ /t/ — gate" },
      { word: "sells", definition: "Gives something to someone for money.", soundHint: "/s/ /e/ /l/ /z/ — sells" },
    ],
    comprehensionQuestions: [
      { id: "ms-1", question: "What does the shop have?", options: ["Sweets", "Bread", "Toys", "Milk"], correctAnswer: 1, explanation: "The story says the shop has bread.", type: "literal" },
      { id: "ms-2", question: "Where does the dog sit?", options: ["On the road", "In the shop", "At the gate", "On the roof"], correctAnswer: 2, explanation: "The dog sits at the gate.", type: "literal" },
      { id: "ms-3", question: "How does the narrator feel about the street?", options: ["Scared", "Bored", "Happy", "Angry"], correctAnswer: 2, explanation: "They say 'I like my street. It is home.'", type: "inference" },
    ],
    illustrationPlaceholder: "🏘️",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-phone",
    title: "The Phone",
    readingLevelId: "level-1",
    targetSkillId: "skill-letter-sound-knowledge",
    wordCount: 48,
    estimatedMinutes: 2,
    sections: [],
    pages: [
      { text: "Mom has a new phone. It is black." },
      { text: "She can tap the screen. Tap, tap, tap." },
      { text: "A song plays. I like the song." },
      { text: "I want to play a game. Mom says yes." },
      { text: "The phone is fun. But not all day." },
    ],
    vocabularyWords: [
      { word: "phone", definition: "A device you use to call people, play games, and take photos.", soundHint: "/f/ /oh/ /n/ — phone" },
      { word: "screen", definition: "The flat part of a phone or computer that shows pictures and words.", soundHint: "/s/ /k/ /r/ /ee/ /n/ — screen" },
      { word: "tap", definition: "To touch something quickly and lightly.", soundHint: "/t/ /a/ /p/ — tap" },
    ],
    comprehensionQuestions: [
      { id: "tp-1", question: "What colour is the phone?", options: ["White", "Blue", "Black", "Red"], correctAnswer: 2, explanation: "The phone is black.", type: "literal" },
      { id: "tp-2", question: "What does Mom let the child do?", options: ["Make a call", "Take a photo", "Play a game", "Send a text"], correctAnswer: 2, explanation: "Mom says yes when the child wants to play a game.", type: "literal" },
      { id: "tp-3", question: "What does 'not all day' mean?", options: ["The phone is broken", "You should not use it too long", "It is night time", "The game is short"], correctAnswer: 1, explanation: "'Not all day' means you should not use the phone for too long.", type: "inference" },
    ],
    illustrationPlaceholder: "📱",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "lunchtime",
    title: "Lunchtime",
    readingLevelId: "level-1",
    targetSkillId: "skill-cvc-decoding",
    wordCount: 50,
    estimatedMinutes: 2,
    sections: [],
    pages: [
      { text: "The bell rings. It is time to eat." },
      { text: "I open my bag. I have a jam sandwich." },
      { text: "My friend has chips. We sit on the bench." },
      { text: "We talk and laugh. The sun is warm." },
      { text: "The bell rings again. Back to class!" },
    ],
    vocabularyWords: [
      { word: "bench", definition: "A long seat where more than one person can sit.", soundHint: "/b/ /e/ /n/ /ch/ — bench" },
      { word: "sandwich", definition: "Two slices of bread with food in between.", soundHint: "/s/ /a/ /n/ /d/ /w/ /i/ /ch/ — sandwich" },
      { word: "rings", definition: "Makes a sound, like a bell.", soundHint: "/r/ /i/ /ng/ /z/ — rings" },
    ],
    comprehensionQuestions: [
      { id: "lt-1", question: "What does the narrator eat?", options: ["Chips", "A jam sandwich", "An apple", "Rice"], correctAnswer: 1, explanation: "They have a jam sandwich.", type: "literal" },
      { id: "lt-2", question: "What happens first?", options: ["They sit down", "The bell rings", "They open their bag", "They go to class"], correctAnswer: 1, explanation: "The bell rings first, then they eat.", type: "sequencing" },
      { id: "lt-3", question: "Where do they sit?", options: ["In class", "On the grass", "On a bench", "On the steps"], correctAnswer: 2, explanation: "They sit on the bench.", type: "literal" },
    ],
    illustrationPlaceholder: "🥪",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LEVEL 2: SOUND STATION (100L–250L)
  // Short sentences, phonics focus, slightly longer texts
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: "loadshedding",
    title: "Loadshedding",
    readingLevelId: "level-2",
    targetSkillId: "skill-blending",
    wordCount: 72,
    estimatedMinutes: 3,
    sections: [],
    pages: [
      { text: "The lights went off. Again. Mom sighs." },
      { text: "It is loadshedding. We cannot use the TV or the stove." },
      { text: "Dad finds the candles. We put them on the table." },
      { text: "Mom makes cold sandwiches. We eat in the glow." },
      { text: "We play a card game by candlelight. I win two rounds." },
      { text: "The lights come back on. But the card game was more fun." },
    ],
    vocabularyWords: [
      { word: "loadshedding", definition: "When the power company turns off the electricity for a while.", soundHint: "/l/ /oa/ /d/ /sh/ /e/ /d/ /i/ /ng/ — loadshedding" },
      { word: "candles", definition: "Sticks of wax with a string inside that you light for flame.", soundHint: "/k/ /a/ /n/ /d/ /l/ /z/ — candles" },
      { word: "glow", definition: "A soft, warm light.", soundHint: "/g/ /l/ /oh/ — glow" },
    ],
    comprehensionQuestions: [
      { id: "ls-1", question: "Why did the lights go off?", options: ["A storm", "Loadshedding", "A broken switch", "Bedtime"], correctAnswer: 1, explanation: "It is loadshedding.", type: "literal" },
      { id: "ls-2", question: "What does the family eat?", options: ["Hot soup", "Pizza", "Cold sandwiches", "Cereal"], correctAnswer: 2, explanation: "Mom makes cold sandwiches because the stove does not work.", type: "literal" },
      { id: "ls-3", question: "What does the narrator enjoy more — TV or the card game?", options: ["TV", "Card game", "Both the same", "Neither"], correctAnswer: 1, explanation: "The story ends with 'the card game was more fun'.", type: "inference" },
    ],
    illustrationPlaceholder: "🕯️",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-skateboard",
    title: "The Skateboard",
    readingLevelId: "level-2",
    targetSkillId: "skill-segmenting",
    wordCount: 75,
    estimatedMinutes: 3,
    sections: [],
    pages: [
      { text: "I got a skateboard for my birthday. It is blue with flames on it." },
      { text: "I take it to the park. My knees shake a bit." },
      { text: "I step on. I push with my foot. I roll!" },
      { text: "I fall. My hands sting. But I get up." },
      { text: "I try again and again. Now I can go all the way down the path." },
      { text: "Next week I want to learn a trick." },
    ],
    vocabularyWords: [
      { word: "skateboard", definition: "A flat board with wheels that you stand on and ride.", soundHint: "/s/ /k/ /ay/ /t/ /b/ /or/ /d/ — skateboard" },
      { word: "flames", definition: "Shapes that look like fire, often painted on things.", soundHint: "/f/ /l/ /ay/ /m/ /z/ — flames" },
      { word: "sting", definition: "A sharp, burning feeling on your skin.", soundHint: "/s/ /t/ /i/ /ng/ — sting" },
    ],
    comprehensionQuestions: [
      { id: "sb-1", question: "Why did the narrator get a skateboard?", options: ["They bought it", "It was a birthday gift", "They found it", "A friend gave it"], correctAnswer: 1, explanation: "They got it for their birthday.", type: "literal" },
      { id: "sb-2", question: "What happens after the narrator falls?", options: ["They cry", "They go home", "They get up and try again", "They break the board"], correctAnswer: 2, explanation: "They fall but get up and try again.", type: "sequencing" },
      { id: "sb-3", question: "What word best describes the narrator?", options: ["Lazy", "Brave", "Silly", "Mean"], correctAnswer: 1, explanation: "They keep trying even after falling, which shows bravery.", type: "inference" },
    ],
    illustrationPlaceholder: "🛹",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "game-night",
    title: "Game Night",
    readingLevelId: "level-2",
    targetSkillId: "skill-blending",
    wordCount: 68,
    estimatedMinutes: 3,
    sections: [],
    pages: [
      { text: "It is Friday. My friends come over for game night." },
      { text: "We sit on the floor with the controller. The screen loads." },
      { text: "We play a racing game. I pick the red car." },
      { text: "Jayden wins the first race. I come second." },
      { text: "We swap games. Now we build a world together." },
      { text: "Mom brings us popcorn. This is the best Friday." },
    ],
    vocabularyWords: [
      { word: "controller", definition: "A device with buttons that you use to play video games.", soundHint: "/k/ /on/ /t/ /r/ /oh/ /l/ /er/ — controller" },
      { word: "swap", definition: "To change one thing for another.", soundHint: "/s/ /w/ /o/ /p/ — swap" },
      { word: "racing", definition: "A competition to see who can go the fastest.", soundHint: "/r/ /ay/ /s/ /i/ /ng/ — racing" },
    ],
    comprehensionQuestions: [
      { id: "gn-1", question: "What day is game night?", options: ["Monday", "Wednesday", "Friday", "Saturday"], correctAnswer: 2, explanation: "The story says 'It is Friday.'", type: "literal" },
      { id: "gn-2", question: "Who wins the first race?", options: ["The narrator", "Jayden", "Mom", "Nobody"], correctAnswer: 1, explanation: "Jayden wins the first race.", type: "literal" },
      { id: "gn-3", question: "What do they do after the racing game?", options: ["Go outside", "Eat dinner", "Build a world together", "Watch TV"], correctAnswer: 2, explanation: "They swap games and build a world together.", type: "sequencing" },
    ],
    illustrationPlaceholder: "🎮",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-market",
    title: "The Market",
    readingLevelId: "level-2",
    targetSkillId: "skill-rhyming",
    wordCount: 70,
    estimatedMinutes: 3,
    sections: [],
    pages: [
      { text: "On Saturday, Gogo takes me to the market." },
      { text: "There are tables with fruit: mangoes, bananas, and grapes." },
      { text: "A lady calls out, 'Fresh fish! Come get your fresh fish!'" },
      { text: "Gogo buys tomatoes and onions. I carry the bag." },
      { text: "We stop for vetkoek. It is warm and soft inside." },
      { text: "I love market days with Gogo." },
    ],
    vocabularyWords: [
      { word: "market", definition: "A place where people buy and sell food and other things.", soundHint: "/m/ /ar/ /k/ /e/ /t/ — market" },
      { word: "vetkoek", definition: "A South African fried dough bread, often filled with mince or jam.", soundHint: "/f/ /e/ /t/ /k/ /oo/ /k/ — vetkoek" },
      { word: "fresh", definition: "Just made or picked, not old.", soundHint: "/f/ /r/ /e/ /sh/ — fresh" },
    ],
    comprehensionQuestions: [
      { id: "tm-1", question: "Who takes the narrator to the market?", options: ["Mom", "Dad", "Gogo", "A friend"], correctAnswer: 2, explanation: "Gogo takes them to the market.", type: "literal" },
      { id: "tm-2", question: "What does the lady sell?", options: ["Fruit", "Clothes", "Fish", "Toys"], correctAnswer: 2, explanation: "She calls out 'Fresh fish!'", type: "literal" },
      { id: "tm-3", question: "What is vetkoek?", options: ["A type of fruit", "Fried dough bread", "A cold drink", "A card game"], correctAnswer: 1, explanation: "Vetkoek is a South African fried dough bread.", type: "vocabulary" },
    ],
    illustrationPlaceholder: "🛒",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LEVEL 3: WORD BUILDER (250L–400L)
  // Longer sentences, richer vocabulary, multi-syllable words
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: "the-robot-dog",
    title: "The Robot Dog",
    readingLevelId: "level-3",
    targetSkillId: "skill-vocabulary",
    wordCount: 95,
    estimatedMinutes: 4,
    sections: [],
    pages: [
      { text: "For my birthday, I got a robot dog called Bolt. He has silver fur and blue eyes that glow in the dark." },
      { text: "When I clap my hands, Bolt sits. When I whistle, he rolls over. He even wags his tail when I say his name." },
      { text: "My real dog, Biscuit, was not happy at first. He sniffed Bolt and growled." },
      { text: "But now Biscuit and Bolt sleep next to each other. One snores. The other hums." },
      { text: "I think Biscuit knows that Bolt is not real. But maybe he does not mind having a friend who never steals his food." },
    ],
    vocabularyWords: [
      { word: "robot", definition: "A machine that can move and do tasks, sometimes made to look like a person or animal.", soundHint: "/r/ /oh/ /b/ /o/ /t/ — robot" },
      { word: "silver", definition: "A shiny, light grey colour like metal.", soundHint: "/s/ /i/ /l/ /v/ /er/ — silver" },
      { word: "growled", definition: "Made a low, angry sound.", soundHint: "/g/ /r/ /ow/ /l/ /d/ — growled" },
      { word: "snores", definition: "Makes loud breathing sounds while sleeping.", soundHint: "/s/ /n/ /or/ /z/ — snores" },
    ],
    comprehensionQuestions: [
      { id: "rd-1", question: "What is the robot dog's name?", options: ["Biscuit", "Bolt", "Silver", "Blue"], correctAnswer: 1, explanation: "The robot dog is called Bolt.", type: "literal" },
      { id: "rd-2", question: "How did Biscuit react to Bolt at first?", options: ["He wagged his tail", "He ran away", "He sniffed and growled", "He played with Bolt"], correctAnswer: 2, explanation: "Biscuit sniffed Bolt and growled at first.", type: "literal" },
      { id: "rd-3", question: "Why might Biscuit like having Bolt as a friend?", options: ["Bolt plays fetch", "Bolt never steals his food", "Bolt is warm", "Bolt barks with him"], correctAnswer: 1, explanation: "The narrator jokes that Bolt never steals Biscuit's food.", type: "inference" },
    ],
    illustrationPlaceholder: "🤖",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "table-mountain-hike",
    title: "Table Mountain Hike",
    readingLevelId: "level-3",
    targetSkillId: "skill-sentence-reading",
    wordCount: 100,
    estimatedMinutes: 4,
    sections: [],
    pages: [
      { text: "We drove to Cape Town for the long weekend. Dad said we would climb Table Mountain on Saturday." },
      { text: "The path was steep and rocky. My legs burned after ten minutes. My sister said her calves were on fire." },
      { text: "We stopped to drink water and look at the city below. The buildings looked like toy blocks from up there." },
      { text: "Near the top, we saw a dassie sitting on a rock. It looked at us like it owned the whole mountain." },
      { text: "At the top, the wind was strong and the view was amazing. I could see Robben Island across the water." },
      { text: "Dad took a photo of all of us. 'Best hike ever,' I said." },
    ],
    vocabularyWords: [
      { word: "steep", definition: "Rising or falling sharply — almost straight up or down.", soundHint: "/s/ /t/ /ee/ /p/ — steep" },
      { word: "dassie", definition: "A small, furry animal found on rocky mountains in South Africa. Also called a rock hyrax.", soundHint: "/d/ /a/ /s/ /ee/ — dassie" },
      { word: "view", definition: "What you can see from a particular place.", soundHint: "/v/ /y/ /oo/ — view" },
      { word: "island", definition: "A piece of land completely surrounded by water.", soundHint: "/eye/ /l/ /a/ /n/ /d/ — island" },
    ],
    comprehensionQuestions: [
      { id: "tm-h1", question: "When did the family climb the mountain?", options: ["Monday", "Friday", "Saturday", "Sunday"], correctAnswer: 2, explanation: "Dad said they would climb on Saturday.", type: "literal" },
      { id: "tm-h2", question: "What animal did they see near the top?", options: ["A monkey", "A dassie", "A bird", "A lizard"], correctAnswer: 1, explanation: "They saw a dassie sitting on a rock.", type: "literal" },
      { id: "tm-h3", question: "What could they see from the top?", options: ["Their house", "Robben Island", "A shopping mall", "Another mountain"], correctAnswer: 1, explanation: "The narrator could see Robben Island across the water.", type: "literal" },
    ],
    illustrationPlaceholder: "⛰️",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-science-fair",
    title: "The Science Fair",
    readingLevelId: "level-3",
    targetSkillId: "skill-vocabulary",
    wordCount: 98,
    estimatedMinutes: 4,
    sections: [],
    pages: [
      { text: "Our class had a science fair on Friday. Each group had to build something and explain how it works." },
      { text: "My group made a volcano. We used a plastic bottle, baking soda, and vinegar. When mixed, it fizzed and bubbled over." },
      { text: "Thandi's group made a solar oven from a cardboard box and foil. They actually melted chocolate inside it." },
      { text: "Mr Adams walked around and asked us questions. He wanted to know the science behind each project." },
      { text: "Our volcano won second place. Thandi's solar oven won first. I was not even mad — it was really clever." },
    ],
    vocabularyWords: [
      { word: "volcano", definition: "A mountain that can erupt with lava. In the story, a model that fizzes.", soundHint: "/v/ /ol/ /k/ /ay/ /n/ /oh/ — volcano" },
      { word: "solar", definition: "Using energy from the sun.", soundHint: "/s/ /oh/ /l/ /ar/ — solar" },
      { word: "vinegar", definition: "A sour liquid used in cooking and science experiments.", soundHint: "/v/ /i/ /n/ /e/ /g/ /ar/ — vinegar" },
      { word: "experiment", definition: "A test to find out how something works.", soundHint: "/ex/ /p/ /e/ /r/ /i/ /m/ /e/ /n/ /t/ — experiment" },
    ],
    comprehensionQuestions: [
      { id: "sf-1", question: "What did the narrator's group make?", options: ["A solar oven", "A robot", "A volcano", "A rocket"], correctAnswer: 2, explanation: "They made a volcano.", type: "literal" },
      { id: "sf-2", question: "What did Thandi's group use the solar oven for?", options: ["Boiling water", "Making bread", "Melting chocolate", "Cooking eggs"], correctAnswer: 2, explanation: "They melted chocolate inside the solar oven.", type: "literal" },
      { id: "sf-3", question: "Why was the narrator 'not even mad' about getting second place?", options: ["They did not care", "The prize was bad", "Thandi's project was really clever", "Mr Adams told them not to be"], correctAnswer: 2, explanation: "The narrator thought the solar oven was really clever.", type: "inference" },
    ],
    illustrationPlaceholder: "🌋",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "whale-watching",
    title: "Whale Watching",
    readingLevelId: "level-3",
    targetSkillId: "skill-sentence-reading",
    wordCount: 105,
    estimatedMinutes: 5,
    sections: [],
    pages: [
      { text: "Every year in September, the whales come to Hermanus. Mom booked a boat trip for our family." },
      { text: "The boat rocked from side to side. My stomach felt funny, but I held on." },
      { text: "Then we saw one. A huge southern right whale. Its body was dark and smooth. It blew a spray of water into the air." },
      { text: "A baby whale — called a calf — swam next to its mother. It rolled and splashed like it was playing." },
      { text: "The guide said whales can hold their breath for over an hour. I can only hold mine for thirty seconds." },
      { text: "On the drive home, I could still feel the boat rocking. Best trip of the year." },
    ],
    vocabularyWords: [
      { word: "whale", definition: "A very large sea animal that breathes air.", soundHint: "/w/ /ay/ /l/ — whale" },
      { word: "calf", definition: "A baby whale or cow.", soundHint: "/k/ /ah/ /f/ — calf" },
      { word: "spray", definition: "Water blown into tiny drops in the air.", soundHint: "/s/ /p/ /r/ /ay/ — spray" },
      { word: "guide", definition: "A person who shows you around and tells you facts.", soundHint: "/g/ /eye/ /d/ — guide" },
    ],
    comprehensionQuestions: [
      { id: "ww-1", question: "Where do the whales come?", options: ["Durban", "Cape Town", "Hermanus", "Port Elizabeth"], correctAnswer: 2, explanation: "The whales come to Hermanus.", type: "literal" },
      { id: "ww-2", question: "What is a baby whale called?", options: ["A pup", "A calf", "A chick", "A foal"], correctAnswer: 1, explanation: "A baby whale is called a calf.", type: "vocabulary" },
      { id: "ww-3", question: "How long can whales hold their breath?", options: ["10 minutes", "30 seconds", "Over an hour", "5 minutes"], correctAnswer: 2, explanation: "The guide said whales can hold their breath for over an hour.", type: "literal" },
    ],
    illustrationPlaceholder: "🐋",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LEVEL 4: SENTENCE CITY (400L–550L)
  // Paragraphs, comprehension focus, fluent reading required
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: "power-cut-heroes",
    title: "Power Cut Heroes",
    readingLevelId: "level-4",
    targetSkillId: "skill-fluency",
    wordCount: 140,
    estimatedMinutes: 6,
    sections: [],
    pages: [
      { text: "It started at half past five on a Tuesday. The whole neighbourhood went dark. Not just our house — every house on our street, and the next street too." },
      { text: "This was not normal loadshedding. This was different. Dad checked the Eskom app. It said 'unplanned outage'. No one knew when the power would come back." },
      { text: "By seven o'clock, Mrs Ndaba next door knocked on our gate. She had a gas stove and wanted to know if anyone needed to warm milk for babies." },
      { text: "Mr Johnson across the road brought over a cool box full of ice. 'My freezer stuff will go off,' he said. 'Better share it.'" },
      { text: "Our street set up a table outside. Everyone brought whatever food needed eating. We had the biggest braai I have ever seen — by torchlight." },
      { text: "The power came back at midnight. But honestly, nobody wanted the evening to end." },
    ],
    vocabularyWords: [
      { word: "outage", definition: "A time when the electricity is not working.", soundHint: "/ow/ /t/ /i/ /j/ — outage" },
      { word: "neighbourhood", definition: "The area and people that live near you.", soundHint: "/n/ /ay/ /b/ /er/ /h/ /oo/ /d/ — neighbourhood" },
      { word: "braai", definition: "A South African barbecue where food is cooked over an open fire.", soundHint: "/b/ /r/ /eye/ — braai" },
      { word: "torchlight", definition: "Light from a handheld torch or flashlight.", soundHint: "/t/ /or/ /ch/ /l/ /eye/ /t/ — torchlight" },
    ],
    comprehensionQuestions: [
      { id: "pch-1", question: "Why was this different from normal loadshedding?", options: ["It was planned", "Nobody knew when power would return", "It only affected one house", "It was very short"], correctAnswer: 1, explanation: "The Eskom app said 'unplanned outage' — no one knew when power would return.", type: "literal" },
      { id: "pch-2", question: "What did Mrs Ndaba offer to do?", options: ["Lend candles", "Warm milk for babies", "Call Eskom", "Share her generator"], correctAnswer: 1, explanation: "She had a gas stove and offered to warm milk for babies.", type: "literal" },
      { id: "pch-3", question: "Why did nobody want the evening to end?", options: ["They were scared of the dark", "The food was not finished", "They enjoyed being together", "The power was still off"], correctAnswer: 2, explanation: "The community had such a good time together that they did not want it to end.", type: "inference" },
      { id: "pch-4", question: "What is the main message of this story?", options: ["Loadshedding is dangerous", "Neighbours can become heroes in tough times", "Braais are the best meals", "Eskom should fix the power faster"], correctAnswer: 1, explanation: "The story shows how neighbours helped each other and came together during a crisis.", type: "inference" },
    ],
    illustrationPlaceholder: "💡",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-coding-club",
    title: "The Coding Club",
    readingLevelId: "level-4",
    targetSkillId: "skill-literal-comprehension",
    wordCount: 135,
    estimatedMinutes: 6,
    sections: [],
    pages: [
      { text: "Ms Pillay said something that changed my week: 'We are starting a coding club. Anyone can join. You do not need your own computer.'" },
      { text: "I signed up straight away. So did Riya and Marcus. On Wednesday after school, we walked into the computer lab." },
      { text: "Ms Pillay showed us a program called Scratch. You drag colourful blocks to make a character move, talk, or dance." },
      { text: "I made a cat walk across the screen and say 'Hello, I am Whiskers.' It took me twenty minutes, but it worked." },
      { text: "Marcus made his character spin in circles. Riya made a full mini game by the end of the hour. We were all amazed." },
      { text: "I walked home thinking about what I would code next. A quiz? A story? Maybe a whole app one day." },
    ],
    vocabularyWords: [
      { word: "coding", definition: "Writing instructions that tell a computer what to do.", soundHint: "/k/ /oh/ /d/ /i/ /ng/ — coding" },
      { word: "program", definition: "A set of instructions that makes a computer do something.", soundHint: "/p/ /r/ /oh/ /g/ /r/ /a/ /m/ — program" },
      { word: "character", definition: "A figure or person in a game or story.", soundHint: "/k/ /a/ /r/ /a/ /k/ /t/ /er/ — character" },
      { word: "drag", definition: "To click on something and move it to a new place on screen.", soundHint: "/d/ /r/ /a/ /g/ — drag" },
    ],
    comprehensionQuestions: [
      { id: "cc-1", question: "Who started the coding club?", options: ["Riya", "Marcus", "Ms Pillay", "The narrator"], correctAnswer: 2, explanation: "Ms Pillay announced the coding club.", type: "literal" },
      { id: "cc-2", question: "What program did they use?", options: ["Python", "Scratch", "Minecraft", "Word"], correctAnswer: 1, explanation: "Ms Pillay showed them a program called Scratch.", type: "literal" },
      { id: "cc-3", question: "Who made a mini game?", options: ["The narrator", "Marcus", "Riya", "Ms Pillay"], correctAnswer: 2, explanation: "Riya made a full mini game by the end of the hour.", type: "literal" },
    ],
    illustrationPlaceholder: "💻",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "surfing-at-muizenberg",
    title: "Surfing at Muizenberg",
    readingLevelId: "level-4",
    targetSkillId: "skill-fluency",
    wordCount: 130,
    estimatedMinutes: 5,
    sections: [],
    pages: [
      { text: "The colourful beach huts at Muizenberg are the first thing you notice. Red, blue, yellow, green — lined up like crayons in a box." },
      { text: "My cousin Sipho has been surfing for two years. He made it look easy. I was not so sure." },
      { text: "The instructor, a woman called Zee, gave me a foam board and a wetsuit. 'Start in the white water,' she said. 'Don't try to be a hero.'" },
      { text: "I paddled out and tried to stand. I fell. I tried again. I fell again. The salt water stung my eyes." },
      { text: "On the seventh try, I stood up. For about three seconds. But those three seconds felt like flying." },
      { text: "Sipho high-fived me on the beach. 'Everyone falls,' he said. 'The ones who get up — they're the surfers.'" },
    ],
    vocabularyWords: [
      { word: "instructor", definition: "A person who teaches you how to do something.", soundHint: "/in/ /s/ /t/ /r/ /u/ /k/ /t/ /or/ — instructor" },
      { word: "wetsuit", definition: "A tight rubber suit that keeps you warm in cold water.", soundHint: "/w/ /e/ /t/ /s/ /oo/ /t/ — wetsuit" },
      { word: "paddled", definition: "Moved through water using your hands.", soundHint: "/p/ /a/ /d/ /l/ /d/ — paddled" },
    ],
    comprehensionQuestions: [
      { id: "sm-1", question: "How many times did the narrator fall before standing up?", options: ["Three", "Five", "Six", "Seven"], correctAnswer: 2, explanation: "They stood up on the seventh try, meaning they fell six times.", type: "literal" },
      { id: "sm-2", question: "What did Zee mean by 'Don't try to be a hero'?", options: ["Don't save anyone", "Start simple, don't show off", "Don't go too deep", "Be careful of sharks"], correctAnswer: 1, explanation: "She meant start in the easy water and don't try to do too much.", type: "inference" },
      { id: "sm-3", question: "What does Sipho's quote at the end mean?", options: ["Surfers never fall", "Falling is fun", "Real surfers keep trying after failing", "You should not surf if you fall"], correctAnswer: 2, explanation: "He means that the key to surfing (and anything) is to keep getting up after you fall.", type: "inference" },
    ],
    illustrationPlaceholder: "🏄",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-night-market",
    title: "The Night Market",
    readingLevelId: "level-4",
    targetSkillId: "skill-literal-comprehension",
    wordCount: 128,
    estimatedMinutes: 5,
    sections: [],
    pages: [
      { text: "The night market opens every Friday at six. Fairy lights hang between the stalls, and the air smells like roasting corn and spices." },
      { text: "My job is to help Uncle Tshepo sell his beaded keyrings. He makes them himself — each one takes about an hour." },
      { text: "A tourist stopped at our stall. 'Did you make these?' she asked. Uncle Tshepo nodded. She bought three." },
      { text: "During a quiet moment, I walked around. There was live music, a man doing magic tricks, and a stall that sold nothing but hot chocolate." },
      { text: "I went back to Uncle Tshepo. He handed me a twenty-rand note. 'Your share,' he said. 'Good helpers get paid.'" },
      { text: "I bought a hot chocolate with my money. It was the best one I ever had." },
    ],
    vocabularyWords: [
      { word: "stalls", definition: "Small stands or tables where people sell things at a market.", soundHint: "/s/ /t/ /or/ /l/ /z/ — stalls" },
      { word: "beaded", definition: "Decorated with small, colourful beads.", soundHint: "/b/ /ee/ /d/ /e/ /d/ — beaded" },
      { word: "tourist", definition: "A person who is visiting a place for fun.", soundHint: "/t/ /oo/ /r/ /i/ /s/ /t/ — tourist" },
    ],
    comprehensionQuestions: [
      { id: "nm-1", question: "What does Uncle Tshepo sell?", options: ["Hot chocolate", "Corn", "Beaded keyrings", "Spices"], correctAnswer: 2, explanation: "He sells beaded keyrings that he makes himself.", type: "literal" },
      { id: "nm-2", question: "How does the narrator earn money?", options: ["Selling hot chocolate", "Doing magic tricks", "Helping Uncle Tshepo at his stall", "Playing music"], correctAnswer: 2, explanation: "The narrator helps sell keyrings and gets twenty rand as payment.", type: "literal" },
      { id: "nm-3", question: "Why was the hot chocolate 'the best one'?", options: ["It was free", "It was very hot", "The narrator bought it with their own money", "It had special ingredients"], correctAnswer: 2, explanation: "It tasted special because it was bought with money the narrator had earned.", type: "inference" },
    ],
    illustrationPlaceholder: "🌙",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LEVEL 5: STORY GALAXY (550L–700L)
  // Full stories, inference, expression, deeper vocabulary
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: "the-drone-delivery",
    title: "The Drone Delivery",
    readingLevelId: "level-5",
    targetSkillId: "skill-inferential-comprehension",
    wordCount: 165,
    estimatedMinutes: 7,
    sections: [],
    pages: [
      { text: "It happened on a Wednesday afternoon. I was doing homework at the kitchen table when I heard a buzzing sound outside — like a giant bee." },
      { text: "I ran to the garden. A white drone hovered above our lemon tree. It was carrying a small brown box. Then it lowered the box gently onto our lawn and flew away." },
      { text: "The label said: 'For Mr K. Naidoo, 14 Palm Street.' We live at 14 Pine Street. One word wrong — and a package ends up in the wrong garden." },
      { text: "I brought the box inside. Mom said we should not open it. 'That belongs to someone else,' she said firmly." },
      { text: "We looked up Mr K. Naidoo online and found his number. He came in a bakkie twenty minutes later, laughing. 'My wife's birthday cake is in that box,' he said. 'You just saved my evening.'" },
      { text: "He gave us a box of koeksisters as a thank-you. Mom smiled. 'Honesty always comes back to you,' she said." },
    ],
    vocabularyWords: [
      { word: "drone", definition: "A small flying machine without a pilot, controlled remotely.", soundHint: "/d/ /r/ /oh/ /n/ — drone" },
      { word: "hovered", definition: "Stayed in one place in the air without moving forward.", soundHint: "/h/ /o/ /v/ /er/ /d/ — hovered" },
      { word: "bakkie", definition: "A South African word for a pickup truck.", soundHint: "/b/ /a/ /k/ /ee/ — bakkie" },
      { word: "koeksisters", definition: "A South African sweet treat — braided dough, deep-fried and dipped in syrup.", soundHint: "/k/ /oo/ /k/ /s/ /i/ /s/ /t/ /er/ /z/ — koeksisters" },
    ],
    comprehensionQuestions: [
      { id: "dd-1", question: "Why did the drone deliver to the wrong house?", options: ["It was broken", "The address was similar — Pine instead of Palm", "The narrator stole it", "The wind blew it"], correctAnswer: 1, explanation: "The label said Palm Street but they live on Pine Street.", type: "literal" },
      { id: "dd-2", question: "What was in the box?", options: ["A phone", "A birthday cake", "Koeksisters", "A toy drone"], correctAnswer: 1, explanation: "Mr Naidoo said his wife's birthday cake was inside.", type: "literal" },
      { id: "dd-3", question: "What does Mom's quote at the end mean?", options: ["If you lose money you get it back", "If you return lost things, good things happen to you", "You should always open boxes", "Drones are honest"], correctAnswer: 1, explanation: "Mom means that doing the right thing brings rewards.", type: "inference" },
      { id: "dd-4", question: "How do you think Mr Naidoo felt when they called?", options: ["Angry", "Relieved and grateful", "Confused", "Disappointed"], correctAnswer: 1, explanation: "He came laughing and brought koeksisters as a thank-you — he was relieved.", type: "inference" },
    ],
    illustrationPlaceholder: "🚁",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "shark-spotters",
    title: "Shark Spotters",
    readingLevelId: "level-5",
    targetSkillId: "skill-expression",
    wordCount: 155,
    estimatedMinutes: 7,
    sections: [],
    pages: [
      { text: "In summer, the Shark Spotters sit high on the mountain above Fish Hoek beach. They have binoculars, a radio, and a set of coloured flags." },
      { text: "Green flag means the water is clear — safe to swim. Black means visibility is poor. Red means a shark has been spotted. White means a shark has been seen in the last two hours." },
      { text: "My aunt works as a Shark Spotter. She invited me to spend a morning with her at the lookout post." },
      { text: "Through the binoculars, I could see surfers, swimmers, and kelp forests swaying under the surface. 'You have to stay focused,' my aunt said. 'One moment of looking away could matter.'" },
      { text: "We did not see a shark that day. But my aunt explained that the programme has helped reduce shark incidents by over ninety percent since it started." },
      { text: "It is not a glamorous job, but it keeps people safe. My aunt says that is enough." },
    ],
    vocabularyWords: [
      { word: "binoculars", definition: "A device with two lenses that makes faraway things look closer.", soundHint: "/b/ /i/ /n/ /o/ /k/ /y/ /oo/ /l/ /ar/ /z/ — binoculars" },
      { word: "visibility", definition: "How clearly you can see, especially in water or air.", soundHint: "/v/ /i/ /z/ /i/ /b/ /i/ /l/ /i/ /t/ /ee/ — visibility" },
      { word: "kelp", definition: "A type of large seaweed that grows in the ocean.", soundHint: "/k/ /e/ /l/ /p/ — kelp" },
      { word: "incidents", definition: "Events or things that happen, especially bad or unusual ones.", soundHint: "/i/ /n/ /s/ /i/ /d/ /e/ /n/ /t/ /s/ — incidents" },
    ],
    comprehensionQuestions: [
      { id: "ss-1", question: "What does a red flag mean?", options: ["Safe to swim", "Poor visibility", "Shark spotted", "Beach closed"], correctAnswer: 2, explanation: "Red means a shark has been spotted.", type: "literal" },
      { id: "ss-2", question: "How has the Shark Spotters programme helped?", options: ["More tourists visit", "Shark incidents reduced by over 90%", "All sharks have been caught", "Beaches are always green flagged"], correctAnswer: 1, explanation: "Shark incidents have been reduced by over ninety percent.", type: "literal" },
      { id: "ss-3", question: "Why does the narrator's aunt say 'that is enough'?", options: ["She does not like her job", "She wants more money", "Keeping people safe is reward enough", "She wants to retire"], correctAnswer: 2, explanation: "She values the job because it keeps people safe, even if it is not glamorous.", type: "inference" },
    ],
    illustrationPlaceholder: "🦈",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-township-mural",
    title: "The Township Mural",
    readingLevelId: "level-5",
    targetSkillId: "skill-inferential-comprehension",
    wordCount: 160,
    estimatedMinutes: 7,
    sections: [],
    pages: [
      { text: "The wall at the corner of Sixth Avenue had been grey for as long as anyone could remember. It was cracked and covered in old posters that no one read." },
      { text: "Then Siya arrived. She was an art student from the university, and she had a plan. She knocked on doors, asked the community for ideas, and sketched designs on paper." },
      { text: "People wanted colour. They wanted stories. An old woman asked for sunflowers. The soccer boys wanted a ball flying over a field. Little kids wanted superheroes." },
      { text: "Siya combined it all. For two weeks, she and a group of volunteers painted from morning until sunset. The wall came alive." },
      { text: "Now people stop to take photos. Tour groups walk through. A café opened on the corner. 'That wall woke up the whole street,' said Mrs Dlamini." },
      { text: "The mural does not just decorate — it tells the story of the people who live here. And that story is worth seeing." },
    ],
    vocabularyWords: [
      { word: "mural", definition: "A large painting done directly on a wall.", soundHint: "/m/ /y/ /oo/ /r/ /a/ /l/ — mural" },
      { word: "volunteers", definition: "People who do work without being paid, because they want to help.", soundHint: "/v/ /o/ /l/ /un/ /t/ /ee/ /r/ /z/ — volunteers" },
      { word: "community", definition: "A group of people who live in the same area.", soundHint: "/k/ /o/ /m/ /y/ /oo/ /n/ /i/ /t/ /ee/ — community" },
      { word: "decorate", definition: "To make something look more attractive.", soundHint: "/d/ /e/ /k/ /or/ /ay/ /t/ — decorate" },
    ],
    comprehensionQuestions: [
      { id: "ttm-1", question: "What was the wall like before the mural?", options: ["It had beautiful art", "It was grey and cracked", "It was brand new", "It was a shop wall"], correctAnswer: 1, explanation: "The wall was grey, cracked, and covered in old posters.", type: "literal" },
      { id: "ttm-2", question: "How did Siya get ideas for the mural?", options: ["She copied a famous painting", "She asked the community", "She used a computer", "Her teacher told her"], correctAnswer: 1, explanation: "Siya knocked on doors and asked the community for ideas.", type: "literal" },
      { id: "ttm-3", question: "What does Mrs Dlamini mean by 'That wall woke up the whole street'?", options: ["The paint smell woke people up", "The mural brought energy and life to the area", "People could not sleep because of the bright colours", "The wall fell down"], correctAnswer: 1, explanation: "She means the mural transformed the area — bringing tourism, business, and pride.", type: "inference" },
    ],
    illustrationPlaceholder: "🎨",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "cross-country",
    title: "Cross-Country",
    readingLevelId: "level-5",
    targetSkillId: "skill-expression",
    wordCount: 150,
    estimatedMinutes: 6,
    sections: [],
    pages: [
      { text: "I never wanted to run cross-country. I am not the fastest. I am not the tallest. When Mr Moyo put my name on the list, I thought it was a mistake." },
      { text: "'No mistake,' he said. 'I have seen you in the playground. You do not stop. Speed is not everything — endurance is.'" },
      { text: "Training started at 6 AM. Running through the veld before school, breath clouding in the cold morning air. My lungs burned, but I kept going." },
      { text: "Race day came. The route wound through grassland, over a hill, and along a dam wall. I passed two runners on the hill. My legs screamed, but I pushed." },
      { text: "I finished seventh out of forty. Not first. But Mr Moyo was grinning. 'I told you,' he said." },
      { text: "I learned something that day. You do not have to be the best to do something worth doing. You just have to keep going." },
    ],
    vocabularyWords: [
      { word: "endurance", definition: "The ability to keep going for a long time, even when it is hard.", soundHint: "/en/ /d/ /y/ /oo/ /r/ /a/ /n/ /s/ — endurance" },
      { word: "veld", definition: "Open grassland in South Africa.", soundHint: "/f/ /e/ /l/ /t/ — veld" },
      { word: "route", definition: "The path or way you follow to get somewhere.", soundHint: "/r/ /oo/ /t/ — route" },
    ],
    comprehensionQuestions: [
      { id: "cc-r1", question: "Why did the narrator not want to run cross-country?", options: ["They were injured", "They did not think they were fast enough", "They did not like Mr Moyo", "They preferred soccer"], correctAnswer: 1, explanation: "They said they were 'not the fastest' and thought their name on the list was a mistake.", type: "literal" },
      { id: "cc-r2", question: "What did Mr Moyo mean by 'Speed is not everything — endurance is'?", options: ["Only slow people can run", "Running far matters more than running fast", "You should never sprint", "Cross-country is easy"], correctAnswer: 1, explanation: "He meant that in cross-country, the ability to keep going is more important than being the fastest.", type: "inference" },
      { id: "cc-r3", question: "What lesson does the narrator learn?", options: ["Always finish first", "You do not have to be the best to do something worthwhile", "Running is easy", "Never listen to teachers"], correctAnswer: 1, explanation: "The narrator learns that you just need to keep going — you don't need to be the best.", type: "inference" },
    ],
    illustrationPlaceholder: "🏃",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LEVEL 6: INDEPENDENCE ORBIT (700L–800L+)
  // Independent reading, critical thinking, richer themes
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: "digital-detox",
    title: "Digital Detox",
    readingLevelId: "level-6",
    targetSkillId: "skill-critical-thinking",
    wordCount: 185,
    estimatedMinutes: 8,
    sections: [],
    pages: [
      { text: "Ms Jacobs gave our class a challenge: one full week without screens outside of school. No phones, no tablets, no gaming, no social media. 'Let's see what happens,' she said with a smile that made me nervous." },
      { text: "Day one was the hardest. I reached for my phone eleven times before lunch. My thumb kept moving to where TikTok used to be, even though I had hidden the app." },
      { text: "By day three, something shifted. I finished a book I had been meaning to read for months. I drew a map of my neighbourhood from memory. I sat on the stoep and actually listened to the birds." },
      { text: "My friend Naledi said she started baking. Kwame fixed his bicycle. Thandi learned three new songs on the guitar." },
      { text: "On the last day, Ms Jacobs asked us to write one sentence about what we had learned. I wrote: 'I discovered that boredom is not empty — it is the space where ideas begin.'" },
      { text: "I still use my phone. But now I sometimes choose to put it down. And that feels like a kind of freedom." },
    ],
    vocabularyWords: [
      { word: "detox", definition: "A period of time when you stop doing something to feel better.", soundHint: "/d/ /ee/ /t/ /o/ /k/ /s/ — detox" },
      { word: "social media", definition: "Apps and websites where people share posts, photos, and messages.", soundHint: "social media" },
      { word: "stoep", definition: "A South African word for a porch or veranda at the front of a house.", soundHint: "/s/ /t/ /oo/ /p/ — stoep" },
      { word: "boredom", definition: "The feeling of having nothing interesting to do.", soundHint: "/b/ /or/ /d/ /u/ /m/ — boredom" },
    ],
    comprehensionQuestions: [
      { id: "dd-r1", question: "How long was the digital detox challenge?", options: ["One day", "Three days", "One week", "One month"], correctAnswer: 2, explanation: "It was a one full week challenge.", type: "literal" },
      { id: "dd-r2", question: "What does the narrator mean by 'boredom is the space where ideas begin'?", options: ["Being bored makes you stupid", "When you are bored you break things", "Without distractions, your brain starts creating", "Boredom means you have no friends"], correctAnswer: 2, explanation: "The narrator realised that without screens, they had space to think, read, draw, and create.", type: "inference" },
      { id: "dd-r3", question: "Did the narrator stop using their phone completely after the challenge?", options: ["Yes, forever", "No, but they choose to put it down sometimes", "Yes, they threw it away", "No, they went back to using it all day"], correctAnswer: 1, explanation: "They still use it, but now they sometimes choose to put it down.", type: "literal" },
      { id: "dd-r4", question: "What is the author's purpose in this story?", options: ["To say all technology is bad", "To show that taking breaks from screens can be valuable", "To make fun of teachers", "To explain how phones work"], correctAnswer: 1, explanation: "The story shows the positive things that happened when the class took a break from screens.", type: "inference" },
    ],
    illustrationPlaceholder: "📵",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-karoo-road-trip",
    title: "The Karoo Road Trip",
    readingLevelId: "level-6",
    targetSkillId: "skill-retelling",
    wordCount: 180,
    estimatedMinutes: 8,
    sections: [],
    pages: [
      { text: "Dad's car smelled like petrol station pies and sunscreen. We had been driving for four hours. The N1 stretched ahead — flat, straight, and endless." },
      { text: "The Karoo does not look like much at first. Red-brown earth. Dry scrub. A windmill turning slowly. But the longer you look, the more you see." },
      { text: "We stopped in a tiny town called Three Sisters. It had one shop, one petrol station, and the brightest sky I have ever seen. That night, the stars were so thick I could not find spaces between them." },
      { text: "Dad pointed out the Southern Cross. My sister found Orion's Belt. I just lay on the car bonnet and stared until my eyes watered." },
      { text: "In the morning, we visited a fossil site. A guide showed us seashell fossils in the rock — proof that millions of years ago, the Karoo was under the ocean." },
      { text: "I looked across the dry, empty land and tried to imagine it as a seabed. The world is stranger and older than I ever thought." },
    ],
    vocabularyWords: [
      { word: "Karoo", definition: "A large, dry, semi-desert area in central South Africa.", soundHint: "/k/ /a/ /r/ /oo/ — Karoo" },
      { word: "fossil", definition: "The remains or print of a plant or animal from millions of years ago, found in rock.", soundHint: "/f/ /o/ /s/ /i/ /l/ — fossil" },
      { word: "seabed", definition: "The bottom of the sea or ocean.", soundHint: "/s/ /ee/ /b/ /e/ /d/ — seabed" },
      { word: "Southern Cross", definition: "A group of stars in the southern sky, shaped like a cross. It is on the South African flag.", soundHint: "Southern Cross" },
    ],
    comprehensionQuestions: [
      { id: "kr-1", question: "How does the narrator describe the Karoo at first?", options: ["Beautiful and green", "Flat, brown, and not much to see", "Full of animals", "Cold and wet"], correctAnswer: 1, explanation: "At first it is described as red-brown earth, dry scrub — 'does not look like much'.", type: "literal" },
      { id: "kr-2", question: "What surprised the narrator about the fossils?", options: ["They were valuable", "They showed the Karoo was once under the ocean", "They were fake", "They were very small"], correctAnswer: 1, explanation: "Seashell fossils proved the Karoo was once under the ocean.", type: "literal" },
      { id: "kr-3", question: "What does the narrator mean by 'The world is stranger and older than I ever thought'?", options: ["The world is scary", "Learning about the Karoo's history changed how they see the world", "They want to be a scientist", "The trip was boring"], correctAnswer: 1, explanation: "The fossils made them realise the world has a deep, surprising history.", type: "inference" },
    ],
    illustrationPlaceholder: "🏜️",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "captain-of-the-team",
    title: "Captain of the Team",
    readingLevelId: "level-6",
    targetSkillId: "skill-critical-thinking",
    wordCount: 175,
    estimatedMinutes: 7,
    sections: [],
    pages: [
      { text: "Coach Botha called me aside after practice. 'I want you to captain the team this season,' she said. My first reaction was pride. My second was panic." },
      { text: "Being captain is not just about skill. You have to make decisions that not everyone likes. In the second game, I benched my friend Reece because he kept arriving late. He did not speak to me for three days." },
      { text: "I asked Coach Botha if I had done the right thing. She said, 'A captain does not make popular decisions. A captain makes fair ones.'" },
      { text: "Slowly, things changed. Reece started arriving on time. Other players worked harder. We won four of our last six games." },
      { text: "At the end-of-season dinner, Reece came up to me. 'I was angry at first,' he said. 'But you made me better. That's what a captain does.'" },
      { text: "I learned that leadership is not about being liked. It is about doing what is right, even when it is uncomfortable." },
    ],
    vocabularyWords: [
      { word: "captain", definition: "The leader of a team.", soundHint: "/k/ /a/ /p/ /t/ /i/ /n/ — captain" },
      { word: "benched", definition: "Made a player sit out of a game as a consequence.", soundHint: "/b/ /e/ /n/ /ch/ /t/ — benched" },
      { word: "leadership", definition: "The ability to guide, inspire, or manage others.", soundHint: "/l/ /ee/ /d/ /er/ /sh/ /i/ /p/ — leadership" },
    ],
    comprehensionQuestions: [
      { id: "ct-1", question: "Why did the narrator bench Reece?", options: ["Reece was injured", "Reece was not good enough", "Reece kept arriving late", "Reece was rude to Coach Botha"], correctAnswer: 2, explanation: "Reece kept arriving late to practice.", type: "literal" },
      { id: "ct-2", question: "What does Coach Botha mean by 'A captain makes fair ones'?", options: ["Captains should be strict", "Decisions should be equal for everyone, even friends", "Captains should bench everyone", "Being fair means being mean"], correctAnswer: 1, explanation: "She means fair decisions apply the same rules to everyone, even your friends.", type: "inference" },
      { id: "ct-3", question: "How did the situation with Reece resolve?", options: ["They stopped being friends", "Reece quit the team", "Reece understood and improved", "The coach reversed the decision"], correctAnswer: 2, explanation: "Reece started arriving on time and later thanked the narrator for making him better.", type: "literal" },
      { id: "ct-4", question: "What is the main theme of this story?", options: ["Sport is unfair", "True leadership means making difficult but fair choices", "Friends should not play on the same team", "Winning is everything"], correctAnswer: 1, explanation: "The story explores how leadership requires doing what is right, even when it is hard.", type: "inference" },
    ],
    illustrationPlaceholder: "🏆",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
  {
    id: "the-time-capsule",
    title: "The Time Capsule",
    readingLevelId: "level-6",
    targetSkillId: "skill-retelling",
    wordCount: 170,
    estimatedMinutes: 7,
    sections: [],
    pages: [
      { text: "When the school dug up the foundation for the new hall, they found a metal box buried in the concrete. It was a time capsule from 2006 — exactly twenty years ago." },
      { text: "Ms Jacobs brought it to assembly. The whole school watched as she opened it. Inside was a photograph of twenty-three Grade 5 learners in the same uniform we wear today." },
      { text: "There was a handwritten letter from a boy named Sifiso. He wrote: 'I hope the future has flying cars and no homework. I want to be a pilot when I grow up.'" },
      { text: "There were drawings, a newspaper clipping about load shedding (yes, even back then), a R5 coin, and a Nokia phone that looked like a brick." },
      { text: "Our class decided to make our own time capsule. We wrote letters to the learners of 2046. I wrote about drones, AI, and what it feels like to read a really good book." },
      { text: "I wonder what they will think when they open it. I hope they are curious about us. I hope they still read." },
    ],
    vocabularyWords: [
      { word: "capsule", definition: "A container that holds things and is sealed to keep them safe.", soundHint: "/k/ /a/ /p/ /s/ /y/ /oo/ /l/ — capsule" },
      { word: "foundation", definition: "The base or bottom part of a building, built in the ground.", soundHint: "/f/ /ow/ /n/ /d/ /ay/ /sh/ /u/ /n/ — foundation" },
      { word: "assembly", definition: "A gathering of the whole school in one place.", soundHint: "/a/ /s/ /e/ /m/ /b/ /l/ /ee/ — assembly" },
      { word: "clipping", definition: "A piece cut from a newspaper or magazine.", soundHint: "/k/ /l/ /i/ /p/ /i/ /ng/ — clipping" },
    ],
    comprehensionQuestions: [
      { id: "tc-1", question: "When was the time capsule buried?", options: ["1986", "1996", "2006", "2016"], correctAnswer: 2, explanation: "The time capsule was from 2006 — twenty years ago.", type: "literal" },
      { id: "tc-2", question: "What did Sifiso hope for in the future?", options: ["Bigger schools", "Flying cars and no homework", "More books", "Better phones"], correctAnswer: 1, explanation: "Sifiso wrote that he hoped for flying cars and no homework.", type: "literal" },
      { id: "tc-3", question: "Why is the newspaper clipping about loadshedding significant?", options: ["It was a different country", "It shows loadshedding has been a problem for a long time", "It was about a different topic", "It was written by a student"], correctAnswer: 1, explanation: "It shows that loadshedding was already happening twenty years ago — it is a long-standing issue.", type: "inference" },
      { id: "tc-4", question: "What does the narrator hope about the future readers?", options: ["That they will be smarter", "That they will have flying cars", "That they will be curious and still read", "That they will find treasure"], correctAnswer: 2, explanation: "The narrator hopes the future learners 'are curious about us' and 'still read'.", type: "literal" },
    ],
    illustrationPlaceholder: "📦",
    status: "approved",
    createdByAi: false,
    safetyStatus: "approved",
  },
];

// Populate static cover image URLs for all mock stories.
// Files are generated by: node scripts/generate-covers.mjs
// Next.js serves them from public/covers/{id}.png → /covers/{id}.png
for (const story of stories) {
  if (!story.coverImageUrl) {
    story.coverImageUrl = `/covers/${story.id}.png`;
  }
}

// ─── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Returns the story with the given id, or undefined if not found.
 *
 * TODO: Replace with Supabase `.select().eq('id', id).single()` query.
 */
export function getStoryById(id: string): Story | undefined {
  return stories.find((s) => s.id === id);
}

/**
 * Returns all stories for a given reading level.
 *
 * TODO: Replace with Supabase `.select().eq('reading_level_id', levelId)` query.
 */
export function getStoriesByLevel(levelId: string): Story[] {
  return stories.filter((s) => s.readingLevelId === levelId);
}
