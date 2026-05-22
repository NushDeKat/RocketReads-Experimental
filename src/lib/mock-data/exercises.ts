/**
 * Exercise content data for interactive missions.
 *
 * Each mission has a set of exercise items appropriate to its skill type.
 * These are rendered by the corresponding game component.
 */

// ─── Letter Sound Blast ───────────────────────────────────────────────────────
// Show a letter, hear its sound, pick the word that starts with that sound.

export interface LetterSoundItem {
  letter: string;
  sound: string; // phoneme representation for TTS (e.g., "/s/" → "sss")
  correctWord: string;
  distractors: string[];
}

export const LETTER_SOUND_ITEMS: LetterSoundItem[] = [
  { letter: "s", sound: "sss", correctWord: "sun", distractors: ["cat", "dog", "map"] },
  { letter: "a", sound: "aah", correctWord: "ant", distractors: ["bus", "pen", "fox"] },
  { letter: "t", sound: "tuh", correctWord: "top", distractors: ["bed", "cup", "log"] },
  { letter: "p", sound: "puh", correctWord: "pig", distractors: ["net", "van", "hat"] },
  { letter: "i", sound: "ih", correctWord: "igloo", distractors: ["egg", "owl", "rug"] },
  { letter: "n", sound: "nnn", correctWord: "nest", distractors: ["lip", "jar", "gum"] },
  { letter: "m", sound: "mmm", correctWord: "moon", distractors: ["bat", "web", "fin"] },
  { letter: "d", sound: "duh", correctWord: "drum", distractors: ["bin", "cat", "log"] },
  { letter: "g", sound: "guh", correctWord: "goat", distractors: ["hen", "pot", "rug"] },
  { letter: "o", sound: "oh", correctWord: "octopus", distractors: ["sun", "bed", "fig"] },
];

// ─── Rhyme Rocket ─────────────────────────────────────────────────────────────
// Hear a word, pick which of 4 options rhymes with it.

export interface RhymeItem {
  targetWord: string;
  correctRhyme: string;
  distractors: string[];
}

export const RHYME_ITEMS: RhymeItem[] = [
  { targetWord: "cat", correctRhyme: "hat", distractors: ["dog", "cup", "big"] },
  { targetWord: "dog", correctRhyme: "log", distractors: ["cat", "pin", "red"] },
  { targetWord: "sun", correctRhyme: "fun", distractors: ["bed", "map", "pig"] },
  { targetWord: "bed", correctRhyme: "red", distractors: ["hat", "fox", "cup"] },
  { targetWord: "ring", correctRhyme: "king", distractors: ["dog", "sun", "hat"] },
  { targetWord: "boat", correctRhyme: "coat", distractors: ["fish", "lamp", "tree"] },
  { targetWord: "cake", correctRhyme: "lake", distractors: ["moon", "frog", "nest"] },
  { targetWord: "moon", correctRhyme: "spoon", distractors: ["star", "bat", "rug"] },
];

// ─── Sound Tapping ────────────────────────────────────────────────────────────
// Hear a word, tap to count the number of phonemes.

export interface SoundTapItem {
  word: string;
  phonemes: string[]; // individual sounds for TTS playback
  phonemeCount: number;
}

export const SOUND_TAP_ITEMS: SoundTapItem[] = [
  // 3-phoneme words (CVC)
  { word: "cat", phonemes: ["k", "a", "t"], phonemeCount: 3 },
  { word: "sun", phonemes: ["s", "u", "n"], phonemeCount: 3 },
  { word: "dog", phonemes: ["d", "o", "g"], phonemeCount: 3 },
  { word: "fish", phonemes: ["f", "i", "sh"], phonemeCount: 3 },
  { word: "map", phonemes: ["m", "a", "p"], phonemeCount: 3 },
  { word: "bed", phonemes: ["b", "e", "d"], phonemeCount: 3 },
  { word: "hop", phonemes: ["h", "o", "p"], phonemeCount: 3 },
  { word: "nut", phonemes: ["n", "u", "t"], phonemeCount: 3 },
  // 4-phoneme words (CCVC / CVCC)
  { word: "lamp", phonemes: ["l", "a", "m", "p"], phonemeCount: 4 },
  { word: "frog", phonemes: ["f", "r", "o", "g"], phonemeCount: 4 },
  { word: "bench", phonemes: ["b", "e", "n", "ch"], phonemeCount: 4 },
  { word: "flag", phonemes: ["f", "l", "a", "g"], phonemeCount: 4 },
  { word: "ship", phonemes: ["sh", "i", "p"], phonemeCount: 3 },
  { word: "jump", phonemes: ["j", "u", "m", "p"], phonemeCount: 4 },
  { word: "thin", phonemes: ["th", "i", "n"], phonemeCount: 3 },
  // 5-phoneme words (CCCVC / CCVCC)
  { word: "stamp", phonemes: ["s", "t", "a", "m", "p"], phonemeCount: 5 },
  { word: "trunk", phonemes: ["t", "r", "u", "n", "k"], phonemeCount: 5 },
  { word: "blast", phonemes: ["b", "l", "a", "s", "t"], phonemeCount: 5 },
];

// ─── Blend It ─────────────────────────────────────────────────────────────────
// Hear individual phonemes, pick the blended word from options.

export interface BlendItem {
  phonemes: string[]; // sounds read one by one
  correctWord: string;
  distractors: string[];
}

export const BLEND_ITEMS: BlendItem[] = [
  { phonemes: ["s", "u", "n"], correctWord: "sun", distractors: ["sit", "ran", "mop"] },
  { phonemes: ["c", "a", "t"], correctWord: "cat", distractors: ["cut", "hat", "dog"] },
  { phonemes: ["d", "o", "g"], correctWord: "dog", distractors: ["dig", "log", "bag"] },
  { phonemes: ["b", "e", "d"], correctWord: "bed", distractors: ["bad", "bid", "bud"] },
  { phonemes: ["p", "i", "n"], correctWord: "pin", distractors: ["pen", "pan", "pun"] },
  { phonemes: ["h", "o", "p"], correctWord: "hop", distractors: ["hip", "hap", "cup"] },
  { phonemes: ["r", "u", "n"], correctWord: "run", distractors: ["ran", "fun", "bun"] },
  { phonemes: ["f", "i", "sh"], correctWord: "fish", distractors: ["dish", "fist", "fig"] },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Shuffles an array in place and returns it (Fisher-Yates). */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Gets shuffled options for a multi-choice item. Returns { options, correctIndex }. */
export function buildOptions(correct: string, distractors: string[]): { options: string[]; correctIndex: number } {
  const all = shuffle([correct, ...distractors]);
  return { options: all, correctIndex: all.indexOf(correct) };
}

// ─── Mission → Exercise Mapping ───────────────────────────────────────────────

export type ExerciseType = "letter-sound-blast" | "rhyme-rocket" | "sound-tapping" | "blend-it" | "sight-word-flash" | "word-builder" | "vocab-explorer";

/** Maps mission IDs to their exercise type. */
export const MISSION_EXERCISE_MAP: Record<string, ExerciseType> = {
  "mission-sound-letter-sounds": "letter-sound-blast",
  "mission-sound-rhyme-match": "rhyme-rocket",
  "mission-sound-phonemic-tap": "sound-tapping",
  "mission-sound-blend-words": "blend-it",
  "mission-word-sight-words": "sight-word-flash",
  "mission-word-cvc-builder": "word-builder",
  "mission-word-vocabulary-snail": "vocab-explorer",
};

// ─── Sight Word Flash ─────────────────────────────────────────────────────────
// Word flashes on screen briefly, learner identifies it from options.

export interface SightWordItem {
  word: string;
  sentence: string;
  distractors: string[];
}

export const SIGHT_WORD_ITEMS: SightWordItem[] = [
  { word: "the", sentence: "The cat sat on the mat.", distractors: ["he", "she", "then"] },
  { word: "is", sentence: "This is my red ball.", distractors: ["it", "in", "as"] },
  { word: "and", sentence: "I like cats and dogs.", distractors: ["an", "end", "add"] },
  { word: "to", sentence: "We went to the park.", distractors: ["do", "too", "no"] },
  { word: "a", sentence: "I saw a big bird.", distractors: ["at", "an", "as"] },
  { word: "in", sentence: "The frog is in the pond.", distractors: ["it", "is", "on"] },
  { word: "he", sentence: "He can run very fast.", distractors: ["me", "we", "be"] },
  { word: "she", sentence: "She likes to read books.", distractors: ["the", "he", "see"] },
  { word: "was", sentence: "It was a sunny day.", distractors: ["saw", "has", "as"] },
  { word: "you", sentence: "Can you see the moon?", distractors: ["your", "yes", "yet"] },
  { word: "they", sentence: "They played in the rain.", distractors: ["the", "them", "then"] },
  { word: "are", sentence: "We are going home.", distractors: ["our", "art", "ear"] },
  { word: "for", sentence: "This gift is for you.", distractors: ["four", "from", "far"] },
  { word: "on", sentence: "The cup is on the table.", distractors: ["no", "of", "or"] },
  { word: "we", sentence: "We love to play outside.", distractors: ["me", "be", "he"] },
  { word: "my", sentence: "This is my favourite toy.", distractors: ["me", "by", "may"] },
  { word: "can", sentence: "I can jump very high.", distractors: ["cat", "car", "cup"] },
  { word: "not", sentence: "I am not afraid.", distractors: ["no", "got", "hot"] },
  { word: "all", sentence: "We all sang together.", distractors: ["at", "as", "also"] },
  { word: "see", sentence: "I can see the stars.", distractors: ["she", "sea", "set"] },
  { word: "go", sentence: "Let us go outside.", distractors: ["do", "no", "so"] },
  { word: "big", sentence: "That is a big elephant.", distractors: ["bag", "dig", "bit"] },
  { word: "up", sentence: "The balloon went up.", distractors: ["us", "cup", "but"] },
  { word: "but", sentence: "I tried, but it was hard.", distractors: ["bug", "bus", "bud"] },
  { word: "do", sentence: "What do you want?", distractors: ["to", "no", "go"] },
  { word: "it", sentence: "I like it very much.", distractors: ["is", "in", "if"] },
  { word: "of", sentence: "A cup of water, please.", distractors: ["off", "on", "or"] },
  { word: "at", sentence: "Look at the rainbow!", distractors: ["an", "as", "am"] },
  { word: "no", sentence: "No, thank you.", distractors: ["go", "so", "on"] },
  { word: "so", sentence: "I am so happy today.", distractors: ["no", "go", "do"] },
];

// ─── Word Builder (CVC) ──────────────────────────────────────────────────────
// Hear a CVC word, build it from letter tiles.

export interface WordBuilderItem {
  word: string;
  onset: string;
  vowel: string;
  coda: string;
  distractorLetters: string[];
  hint: string;
}

export const WORD_BUILDER_ITEMS: WordBuilderItem[] = [
  { word: "cat", onset: "c", vowel: "a", coda: "t", distractorLetters: ["d", "o", "m", "s", "e", "p"], hint: "🐱" },
  { word: "dog", onset: "d", vowel: "o", coda: "g", distractorLetters: ["b", "a", "t", "n", "i", "p"], hint: "🐶" },
  { word: "sun", onset: "s", vowel: "u", coda: "n", distractorLetters: ["b", "a", "t", "i", "g", "m"], hint: "☀️" },
  { word: "pin", onset: "p", vowel: "i", coda: "n", distractorLetters: ["b", "a", "d", "o", "t", "g"], hint: "📌" },
  { word: "hop", onset: "h", vowel: "o", coda: "p", distractorLetters: ["b", "a", "t", "n", "e", "s"], hint: "🐰" },
  { word: "bed", onset: "b", vowel: "e", coda: "d", distractorLetters: ["c", "a", "t", "o", "p", "n"], hint: "🛏️" },
  { word: "rug", onset: "r", vowel: "u", coda: "g", distractorLetters: ["b", "a", "t", "n", "i", "d"], hint: "🟫" },
  { word: "wet", onset: "w", vowel: "e", coda: "t", distractorLetters: ["b", "a", "d", "o", "n", "s"], hint: "💧" },
  { word: "fox", onset: "f", vowel: "o", coda: "x", distractorLetters: ["b", "a", "t", "n", "e", "g"], hint: "🦊" },
  { word: "jam", onset: "j", vowel: "a", coda: "m", distractorLetters: ["b", "o", "t", "n", "e", "d"], hint: "🍓" },
  { word: "cup", onset: "c", vowel: "u", coda: "p", distractorLetters: ["b", "a", "t", "n", "e", "g"], hint: "☕" },
  { word: "net", onset: "n", vowel: "e", coda: "t", distractorLetters: ["b", "a", "d", "o", "p", "s"], hint: "🥅" },
  { word: "pig", onset: "p", vowel: "i", coda: "g", distractorLetters: ["b", "a", "t", "n", "o", "d"], hint: "🐷" },
  { word: "log", onset: "l", vowel: "o", coda: "g", distractorLetters: ["b", "a", "t", "n", "e", "d"], hint: "🪵" },
  { word: "hen", onset: "h", vowel: "e", coda: "n", distractorLetters: ["b", "a", "t", "o", "d", "s"], hint: "🐔" },
  { word: "bus", onset: "b", vowel: "u", coda: "s", distractorLetters: ["c", "a", "t", "n", "e", "g"], hint: "🚌" },
  { word: "map", onset: "m", vowel: "a", coda: "p", distractorLetters: ["b", "o", "t", "n", "e", "d"], hint: "🗺️" },
  { word: "dig", onset: "d", vowel: "i", coda: "g", distractorLetters: ["b", "a", "t", "n", "o", "s"], hint: "⛏️" },
  { word: "pot", onset: "p", vowel: "o", coda: "t", distractorLetters: ["b", "a", "d", "n", "e", "g"], hint: "🍲" },
  { word: "zip", onset: "z", vowel: "i", coda: "p", distractorLetters: ["b", "a", "t", "n", "o", "d"], hint: "🤐" },
];

// ─── Vocab Explorer ───────────────────────────────────────────────────────────
// Learn vocabulary from a story: hear word, match definition, see in sentence.

export interface VocabItem {
  word: string;
  definition: string;
  soundHint: string;
  sentence: string;
  distractorDefinitions: string[];
}

export const VOCAB_EXPLORER_ITEMS: VocabItem[] = [
  {
    word: "trail",
    definition: "A thin line left behind as something moves.",
    soundHint: "/tr/ /ail/ — trail",
    sentence: "The snail left a shiny trail on the leaf.",
    distractorDefinitions: ["A loud noise in the sky.", "A very tall building.", "A kind of boat with sails."],
  },
  {
    word: "crept",
    definition: "Moved slowly and quietly.",
    soundHint: "/k/ /r/ /e/ /p/ /t/ — crept",
    sentence: "The little snail crept along the garden wall.",
    distractorDefinitions: ["Ran very fast in a race.", "Jumped high into the air.", "Shouted loudly at someone."],
  },
  {
    word: "nibbled",
    definition: "Ate something by taking tiny little bites.",
    soundHint: "/n/ /ib/ /eld/ — nibbled",
    sentence: "The snail nibbled on a fresh green leaf.",
    distractorDefinitions: ["Slept for a very long time.", "Threw something far away.", "Sang a beautiful song."],
  },
  {
    word: "swooped",
    definition: "Moved quickly downward through the air.",
    soundHint: "/sw/ /oo/ /p/ /t/ — swooped",
    sentence: "A big bird swooped down over the garden.",
    distractorDefinitions: ["Sat very still on a rock.", "Grew taller and taller.", "Floated gently on the water."],
  },
  {
    word: "dew",
    definition: "Tiny water drops that appear on plants in the morning.",
    soundHint: "/d/ /ew/ — dew",
    sentence: "The grass sparkled with dew in the morning sun.",
    distractorDefinitions: ["A hot wind from the desert.", "A type of colourful flower.", "A very dark night sky."],
  },
  {
    word: "shelter",
    definition: "A safe place that protects you from bad weather.",
    soundHint: "/sh/ /el/ /ter/ — shelter",
    sentence: "The snail found shelter under a big mushroom.",
    distractorDefinitions: ["A loud noise that scares you.", "A game you play with friends.", "Something you wear on your feet."],
  },
  {
    word: "petals",
    definition: "The colourful parts of a flower.",
    soundHint: "/p/ /e/ /t/ /als/ — petals",
    sentence: "Pink petals fell softly from the rose bush.",
    distractorDefinitions: ["The wheels on a bicycle.", "The pages in a book.", "The legs of a spider."],
  },
  {
    word: "glistened",
    definition: "Sparkled or shone brightly in the light.",
    soundHint: "/g/ /l/ /is/ /end/ — glistened",
    sentence: "The snail's shell glistened in the sunlight.",
    distractorDefinitions: ["Broke into many pieces.", "Made a loud banging sound.", "Disappeared into thin air."],
  },
];
