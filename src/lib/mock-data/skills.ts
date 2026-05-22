// ─── Skill Type ───────────────────────────────────────────────────────────────

export interface ReadingSkill {
  /** Unique string id, e.g. "skill-blending" */
  id: string;
  /** Full skill name used in teacher/admin UI */
  name: string;
  /** One-sentence description of what this skill is */
  description: string;
  /** ID of the reading level where this skill is primarily taught */
  readingLevelId: string;
  /** Observable behaviour that shows the skill has been mastered */
  masteryIndicator: string;
  /** A concrete classroom or home activity that practises this skill */
  sampleActivity: string;
  /** Short, child-friendly label shown in the learner UI */
  learnerFriendlyLabel: string;
  /** Explanation written for teachers and parents */
  teacherExplanation: string;
}

// ─── Skills Data ──────────────────────────────────────────────────────────────

/**
 * Full RocketReads skill taxonomy — 18 skills mapped across reading levels 0–8.
 *
 * Skills are ordered from foundational (print awareness) to advanced (written response).
 *
 * TODO: Replace with Supabase query when database is connected.
 */
export const readingSkills: ReadingSkill[] = [
  // ── Level 1: Launchpad (BR–100L) ────────────────────────────────────────────
  {
    id: "skill-letter-sound-knowledge",
    name: "Letter-Sound Knowledge",
    description:
      "Knowing the primary sound that each letter or letter combination makes.",
    readingLevelId: "level-1",
    masteryIndicator:
      "Learner can produce the correct sound for each letter of the alphabet and common digraphs (sh, ch, th) with 90% accuracy.",
    sampleActivity:
      "Sound card flash — hold up a letter card and ask the learner to say its sound (not its name). Play \"I spy something that starts with /s/\" to apply sounds in context.",
    learnerFriendlyLabel: "What sounds letters make",
    teacherExplanation:
      "Letter-sound knowledge (phonics) is the relationship between graphemes (written letters) and phonemes (sounds). It is the core mechanism for decoding.",
  },
  {
    id: "skill-cvc-decoding",
    name: "CVC Decoding",
    description:
      "Reading short consonant-vowel-consonant words by applying letter-sound knowledge and blending.",
    readingLevelId: "level-1",
    masteryIndicator:
      "Learner reads at least 20 CVC words accurately in a timed 1-minute reading — applying each sound and blending without support.",
    sampleActivity:
      "CVC word flip book — each page has a CVC word with the vowel as a flip tab. Change the vowel and ask the learner to read the new word: cat → cot → cut.",
    learnerFriendlyLabel: "Reading short words",
    teacherExplanation:
      "CVC decoding is the application of letter-sound knowledge and blending to read short three-letter words. It is the first real decoding milestone.",
  },
  {
    id: "skill-sight-words",
    name: "Sight Words",
    description:
      "Instantly recognising high-frequency words that appear regularly in texts and cannot always be decoded phonetically.",
    readingLevelId: "level-1",
    masteryIndicator:
      "Learner reads the target sight word list (set 1: 30 words) at 95% accuracy with automatic recognition.",
    sampleActivity:
      "Sight word speed round — flash cards on a timer. The learner reads as many as they can in 30 seconds. Track personal bests across the week.",
    learnerFriendlyLabel: "Words we just know",
    teacherExplanation:
      "Sight words are high-frequency words that learners need to recognise automatically to support reading fluency. Some are phonetically irregular (the, said, was) and must be memorised.",
  },

  // ── Level 2: Sound Station (100L–250L) ──────────────────────────────────────
  {
    id: "skill-blending",
    name: "Blending",
    description:
      "Joining individual phonemes together to pronounce a whole word.",
    readingLevelId: "level-2",
    masteryIndicator:
      "Learner can blend 3- to 5-phoneme words when given the individual sounds, at 85% accuracy or above.",
    sampleActivity:
      "Sound buttons — write a simple word on a card and place a dot under each letter. The learner touches each dot while saying the sound, then slides their finger under the whole word to blend it.",
    learnerFriendlyLabel: "Putting sounds together",
    teacherExplanation:
      "Blending is the ability to merge phonemes to produce a recognisable word. It is central to decoding.",
  },
  {
    id: "skill-segmenting",
    name: "Segmenting",
    description:
      "Breaking a spoken word into its individual sounds by saying each phoneme separately.",
    readingLevelId: "level-2",
    masteryIndicator:
      "Learner can segment 3- and 4-phoneme words into individual sounds with 85% accuracy.",
    sampleActivity:
      "Robot talk — pretend to be a robot that says words one sound at a time. The learner hears /d/ /o/ /g/ and says \"dog\". Then swap roles.",
    learnerFriendlyLabel: "Breaking words into sounds",
    teacherExplanation:
      "Segmenting is the reverse of blending. Learners need to segment spoken words into phonemes before they can spell.",
  },
  {
    id: "skill-rhyming",
    name: "Rhyming",
    description:
      "Recognising and producing words that share the same ending sound (rime).",
    readingLevelId: "level-2",
    masteryIndicator:
      "Learner can identify whether two words rhyme and can generate at least two rhyming words for a given word.",
    sampleActivity:
      "Rhyme challenge — say a word and see how many rhyming words the learner can list in 30 seconds. Try word families: -at, -ig, -op, -un.",
    learnerFriendlyLabel: "Words that sound the same at the end",
    teacherExplanation:
      "Rhyme awareness develops sensitivity to sound patterns and supports the ability to recognise word families when reading.",
  },

  // ── Level 3: Word Builder (250L–400L) ───────────────────────────────────────
  {
    id: "skill-vocabulary",
    name: "Vocabulary",
    description:
      "Knowing the meaning of words encountered in reading and being able to use them in context.",
    readingLevelId: "level-3",
    masteryIndicator:
      "Learner can explain the meaning of target vocabulary words in their own words and use them in a sentence.",
    sampleActivity:
      "Word of the day — introduce one new word from a shared text. Discuss its meaning, find examples, draw a picture, and use it in a sentence.",
    learnerFriendlyLabel: "Knowing what words mean",
    teacherExplanation:
      "Vocabulary breadth and depth is one of the strongest predictors of reading comprehension.",
  },
  {
    id: "skill-sentence-reading",
    name: "Sentence Reading",
    description:
      "Reading complete sentences accurately, using punctuation to guide phrasing and meaning.",
    readingLevelId: "level-3",
    masteryIndicator:
      "Learner reads simple sentences aloud with accurate word recognition and pauses at full stops, without word-by-word pointing.",
    sampleActivity:
      "Sentence sort — provide sentence strips cut into words. The learner reassembles each sentence, reads it aloud, and acts it out.",
    learnerFriendlyLabel: "Reading a whole sentence",
    teacherExplanation:
      "Sentence reading extends single-word decoding to connected text. Learners must hold words in working memory and use punctuation cues.",
  },

  // ── Level 4: Sentence City (400L–550L) ──────────────────────────────────────
  {
    id: "skill-fluency",
    name: "Fluency",
    description:
      "Reading text accurately, at an appropriate rate, and with natural-sounding expression.",
    readingLevelId: "level-4",
    masteryIndicator:
      "Learner reads a level-appropriate passage at 60+ words per minute with 95% accuracy and natural phrasing.",
    sampleActivity:
      "Partner reading — learner and teacher read a short passage aloud together (choral reading), then the learner reads it independently.",
    learnerFriendlyLabel: "Reading smoothly",
    teacherExplanation:
      "Fluency is the bridge between decoding and comprehension. When reading is not fluent, cognitive resources are used for decoding and less is available for meaning-making.",
  },
  {
    id: "skill-literal-comprehension",
    name: "Literal Comprehension",
    description:
      "Understanding what is directly stated in a text — finding and recalling explicitly mentioned information.",
    readingLevelId: "level-4",
    masteryIndicator:
      "Learner accurately answers who, what, where, and when questions about a text using information stated directly in the passage.",
    sampleActivity:
      "Fact hunt — after reading, give the learner question cards. They re-read to find the exact answers and highlight the evidence.",
    learnerFriendlyLabel: "Finding what the text says",
    teacherExplanation:
      "Literal comprehension is the foundation of all comprehension — if a learner cannot retrieve what is explicitly stated, higher-order skills are inaccessible.",
  },

  // ── Level 5: Story Galaxy (550L–700L) ───────────────────────────────────────
  {
    id: "skill-inferential-comprehension",
    name: "Inferential Comprehension",
    description:
      "Reading between the lines — understanding ideas and meaning that are implied but not directly stated.",
    readingLevelId: "level-5",
    masteryIndicator:
      "Learner can explain why a character acted a certain way or predict what might happen next, using evidence from the text.",
    sampleActivity:
      "Think aloud — while reading, pause at key points and say \"I wonder why…\" or \"What do you think will happen next?\" Model using text clues to make inferences.",
    learnerFriendlyLabel: "Reading between the lines",
    teacherExplanation:
      "Inferential comprehension requires integrating text information with background knowledge to draw conclusions not explicitly stated.",
  },
  {
    id: "skill-expression",
    name: "Expression",
    description:
      "Reading aloud with appropriate tone, pace, and emotion that reflects the meaning of the text.",
    readingLevelId: "level-5",
    masteryIndicator:
      "Learner reads dialogue and narrative passages with appropriate character voices, emotional tone, and pace variation.",
    sampleActivity:
      "Reader's theatre — assign roles from a simple script. Learners practise reading their lines with feeling and perform for the class.",
    learnerFriendlyLabel: "Reading with feeling",
    teacherExplanation:
      "Expressive reading indicates that a learner is processing meaning at the text level, not just decoding words.",
  },

  // ── Level 6: Independence Orbit (700L–800L+) ───────────────────────────────
  {
    id: "skill-retelling",
    name: "Retelling",
    description:
      "Summarising a text in the learner's own words, covering the key characters, events, and conclusion.",
    readingLevelId: "level-6",
    masteryIndicator:
      "Learner retells a story including the main character, setting, key problem, 3+ events, and resolution — without looking back at the text.",
    sampleActivity:
      "Story map retell — complete a simple story map together (character, setting, problem, events, solution). The learner uses the map to retell the story to a partner.",
    learnerFriendlyLabel: "Telling the story back",
    teacherExplanation:
      "Retelling is a powerful comprehension strategy that requires integration, synthesis, and recall.",
  },
  {
    id: "skill-critical-thinking",
    name: "Critical Thinking",
    description:
      "Evaluating a text — forming opinions, identifying the author's purpose, and supporting ideas with evidence.",
    readingLevelId: "level-6",
    masteryIndicator:
      "Learner can state their opinion about a text and support it with at least two pieces of evidence from the text.",
    sampleActivity:
      "Reading debate — after reading, the learner argues for or against a character's decision, using evidence from the text to back up their view.",
    learnerFriendlyLabel: "Thinking deeper about what I read",
    teacherExplanation:
      "Critical thinking about text requires learners to move beyond comprehension to evaluation, synthesis, and judgement. It is a core skill for independent reading.",
  },
];

// ─── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Returns all skills assigned to a given reading level.
 *
 * TODO: Replace with Supabase `.select().eq('reading_level_id', levelId)` query.
 */
export function getSkillsByLevel(levelId: string): ReadingSkill[] {
  return readingSkills.filter((skill) => skill.readingLevelId === levelId);
}

/**
 * Returns the skill with the given id, or undefined if not found.
 *
 * TODO: Replace with Supabase `.select().eq('id', id).single()` query.
 */
export function getSkillById(id: string): ReadingSkill | undefined {
  return readingSkills.find((skill) => skill.id === id);
}
