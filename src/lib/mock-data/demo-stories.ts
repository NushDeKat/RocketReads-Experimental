/**
 * Pre-written demo stories — one per topic tile in the Create wizard.
 * Returned by /api/ai/generate-story when OPENAI_API_KEY is missing or the
 * placeholder string, or when DEMO_MODE=true is set in .env.local.
 * The wizard, generating animation, and reader behave identically in demo mode.
 */

import type { StoryPage, VocabularyWord, ComprehensionQuestion } from "./stories";

export interface DemoStoryData {
  title: string;
  pages: StoryPage[];
  vocabularyWords: VocabularyWord[];
  comprehensionQuestions: Array<Omit<ComprehensionQuestion, "id">>;
  illustrationPlaceholder: string;
  readingLevelId: string;
  targetSkillId: string;
}

// ─── Space Adventure ──────────────────────────────────────────────────────────

const space: DemoStoryData = {
  title: "Zip and the Star Map",
  illustrationPlaceholder: "🚀",
  readingLevelId: "level-3",
  targetSkillId: "skill-reading-comprehension",
  pages: [
    {
      text: "Zip the robot lived alone on a small silver rocket, drifting quietly through the stars. Every night he pressed his round metal nose against the porthole and gazed out at the glittering sky, wondering if there was somewhere wonderful waiting for him out there.",
      imagePrompt: "A cheerful small silver rocket floating in a deep purple night sky filled with soft glowing stars, a friendly robot with big round eyes peering out of a porthole window, watercolour illustration",
      imageAlt: "A silver rocket in a starry sky with a robot looking out the window",
    },
    {
      text: "One morning, Zip found a mysterious glowing star map tucked under his door. It showed a winding dotted path through seven planets, leading all the way to a place called Planet Bloom. Zip's eyes lit up with excitement — he had never had a destination before.",
      imagePrompt: "A friendly small robot holding a glowing star map with a dotted path through colourful planets, warm golden light, soft watercolour style",
      imageAlt: "A robot holding a glowing star map",
    },
    {
      text: "Zip set off with a cheerful beep and a burst of rocket flames. He zoomed past dusty red Planet Rust, where everything was the colour of old pennies, and icy blue Planet Frost, where snowflakes swirled in giant slow spirals. Each planet was amazing, but none of them felt like home.",
      imagePrompt: "A small silver rocket flying past two contrasting planets — one dusty red, one icy blue — against a soft pastel space background",
      imageAlt: "A rocket flying past a red planet and a blue planet",
    },
    {
      text: "At last, Zip's rocket broke through the clouds and he gasped. Planet Bloom was covered from pole to pole in enormous rainbow flowers — pink, gold, violet, and every colour in between. Soft music seemed to drift up from the petals, as though the whole planet was singing just for him.",
      imagePrompt: "A lush alien planet blanketed in enormous rainbow-coloured flowers under a soft golden sun, a tiny silver rocket landing on the surface",
      imageAlt: "Planet Bloom covered in rainbow flowers with a rocket landing",
    },
    {
      text: "Zip climbed out of his rocket and danced through the flowers, spinning and laughing and waving his little metal arms at the sky. The flowers bobbed their heads as if they were waving back. He had crossed the whole galaxy to find this place, and it was even more beautiful than the map had promised.",
      imagePrompt: "A joyful small robot dancing among giant colourful alien flowers, waving both arms at a bright starry sky, warm and cheerful scene",
      imageAlt: "A robot dancing happily among giant flowers",
    },
  ],
  vocabularyWords: [
    { word: "map", definition: "A picture that shows you where things are and how to get there.", soundHint: "/m/ /a/ /p/ — map" },
    { word: "path", definition: "A route you follow to get from one place to another.", soundHint: "/p/ /a/ /th/ — path" },
    { word: "planet", definition: "A very large round object that travels around a star.", soundHint: "/p/ /l/ /a/ /n/ /e/ /t/ — plan-et" },
  ],
  comprehensionQuestions: [
    { question: "Where did Zip live?", options: ["On Planet Bloom", "On a small silver rocket", "Under the sea", "In a tall tree"], correctAnswer: 1, explanation: "The story says Zip the robot lived on a small silver rocket.", type: "literal" },
    { question: "What did Zip find on his door?", options: ["A flower", "A letter", "A star map", "A new friend"], correctAnswer: 2, explanation: "Zip found a star map that showed the path to Planet Bloom.", type: "literal" },
    { question: "How do you think Zip felt when he found Planet Bloom?", options: ["Scared", "Bored", "Happy and excited", "Tired and cold"], correctAnswer: 2, explanation: "Zip danced and waved — those are things we do when we feel very happy!", type: "inference" },
  ],
};

// ─── Brave Animal ─────────────────────────────────────────────────────────────

const animal: DemoStoryData = {
  title: "Benny the Brave Bear",
  illustrationPlaceholder: "🐾",
  readingLevelId: "level-3",
  targetSkillId: "skill-reading-comprehension",
  pages: [
    {
      text: "Benny the bear was the smallest animal in the whole forest, barely bigger than a rabbit. But what Benny lacked in size, he more than made up for in heart — he was always the first to share his berries and the last to go to sleep when a friend needed company.",
      imagePrompt: "A small fluffy brown bear cub standing proudly in a sunny forest clearing, chest puffed out with confidence, warm watercolour illustration",
      imageAlt: "A small brave bear standing in a sunny forest",
    },
    {
      text: "One afternoon, thick black clouds rolled in over the treetops and the wind began to howl. Lightning cracked across the sky and the rain fell in heavy silver sheets. All the animals — rabbits, deer, foxes, and birds — huddled together under the oak trees, trembling with fear.",
      imagePrompt: "Dark storm clouds gathering over a forest, frightened rabbits, deer, and birds huddling under trees, gentle soft children's book style",
      imageAlt: "Animals sheltering from a storm in the forest",
    },
    {
      text: "Benny's heart hammered in his little chest and his paws felt like jelly. But he looked at all the frightened faces around him, took the deepest breath he had ever taken, and stepped out from behind the tree into the rain. Someone had to do something, and Benny decided that someone would be him.",
      imagePrompt: "A small bear cub taking a deep breath and stepping bravely forward through wind and light rain while other animals watch from behind trees",
      imageAlt: "A small bear stepping forward bravely in a storm",
    },
    {
      text: "Benny remembered the big dry cave at the bottom of the hill, and he led the whole procession of animals there through the driving rain. One by one they filed inside, shaking the water from their fur and feathers. Soon the cave was full of warm breath and soft snoring, and everyone was safe.",
      imagePrompt: "A cosy cave interior glowing with warm firelight, woodland animals snuggled together safely, a small proud bear at the entrance",
      imageAlt: "Animals safe and warm inside a cosy cave",
    },
    {
      text: "When the storm passed and golden sunlight filled the forest again, every animal turned to Benny and cheered until the treetops shook. The old badger knelt down and said quietly, \"You were the bravest one of all, little bear.\" Benny smiled and shook his head. \"Brave hearts come in all sizes,\" he said.",
      imagePrompt: "A small bear surrounded by cheerful grateful woodland animals in a sunny forest clearing after the storm, everyone smiling and celebrating",
      imageAlt: "Animals thanking Benny the brave bear",
    },
  ],
  vocabularyWords: [
    { word: "brave", definition: "Ready to do something even when it feels scary.", soundHint: "/b/ /r/ /ay/ /v/ — brave" },
    { word: "storm", definition: "Strong wind and heavy rain that come together.", soundHint: "/s/ /t/ /or/ /m/ — storm" },
    { word: "safe", definition: "Not in danger — protected from harm.", soundHint: "/s/ /ay/ /f/ — safe" },
  ],
  comprehensionQuestions: [
    { question: "What happened to the forest?", options: ["A fire started", "A storm came", "A river flooded", "Snow fell"], correctAnswer: 1, explanation: "A storm came to the forest and all the animals were scared.", type: "literal" },
    { question: "What did Benny do to help?", options: ["He climbed a tree", "He ran away", "He led everyone to a cave", "He called for help"], correctAnswer: 2, explanation: "Benny led all the animals to a big dry cave where they were safe and warm.", type: "literal" },
    { question: "What is the lesson of this story?", options: ["Big animals are always the bravest", "Caves are always safe", "Brave hearts come in all sizes", "Storms are fun"], correctAnswer: 2, explanation: "Even though Benny was small, he was brave. Brave hearts come in all sizes.", type: "inference" },
  ],
};

// ─── Rainy Day ────────────────────────────────────────────────────────────────

const rain: DemoStoryData = {
  title: "The Biggest Puddle",
  illustrationPlaceholder: "☔",
  readingLevelId: "level-2",
  targetSkillId: "skill-reading-comprehension",
  pages: [
    {
      text: "It had rained all morning long, and Lily stood at the kitchen window watching the drops race each other down the glass. The garden looked like a soggy sponge, the lawn was a muddy sea, and the streets outside were completely empty. Lily pressed her nose to the window and sighed a very large sigh.",
      imagePrompt: "A child with big brown eyes pressing her nose against a rain-streaked window, grey rainy street outside, warm golden light inside, cosy scene",
      imageAlt: "A child looking out of a rainy window",
    },
    {
      text: "Then, quite suddenly, the rain stopped. A pale watery sun appeared behind the clouds, and thin golden light crept across the wet pavement. Lily was already halfway to the door — she grabbed her yellow raincoat from the hook, tugged on her bright red boots, and stepped outside into the dripping, sparkling world.",
      imagePrompt: "A cheerful girl putting on bright red wellington boots at a front door, sunlight streaming through the doorway, yellow raincoat hanging ready",
      imageAlt: "A child putting on red boots ready for puddles",
    },
    {
      text: "At the bottom of the street, where the drain always got blocked, there was the most spectacular puddle Lily had ever seen in her entire life. It stretched from one side of the pavement to the other and gleamed like a mirror, reflecting the cloudy sky above. It was practically a lake. A beautiful, perfect, freezing cold lake.",
      imagePrompt: "An enormous shimmering puddle on a sunny quiet street reflecting the blue sky and clouds, a small girl in red boots standing at the edge gazing in amazement",
      imageAlt: "A child standing next to a huge puddle",
    },
    {
      text: "Lily did not hesitate for a single second. She took three running steps and leapt with both feet straight into the very middle of the puddle. SPLASH! Cold water exploded into the air in a beautiful arc, soaking her coat, her hair, and a very surprised pigeon on a nearby wall. Lily laughed so hard her tummy hurt.",
      imagePrompt: "A girl in a yellow raincoat and red boots leaping into a huge puddle, an explosion of water droplets catching the sunlight, huge joyful smile",
      imageAlt: "A child splashing joyfully in a big puddle",
    },
    {
      text: "Lily squelched home with water in her boots and mud on her nose, grinning from ear to ear. Mum took one look at her and burst out laughing too. They stood in the doorway together, dripping on the mat, and Lily decided that a rainy morning followed by the world's greatest puddle was just about the best kind of day there was.",
      imagePrompt: "A thoroughly soaked but beaming girl standing at a front door, water dripping everywhere, muddy red boots in hand, warm cosy home behind her",
      imageAlt: "A soaking wet but happy child back home after puddle jumping",
    },
  ],
  vocabularyWords: [
    { word: "puddle", definition: "A small shallow pool of water on the ground, usually after rain.", soundHint: "/p/ /u/ /d/ /l/ — pud-dle" },
    { word: "splash", definition: "The noise and spray of water when something lands in it.", soundHint: "/s/ /p/ /l/ /a/ /sh/ — splash" },
    { word: "soaking", definition: "Very, very wet all the way through.", soundHint: "/s/ /oh/ /k/ /ing/ — soak-ing" },
  ],
  comprehensionQuestions: [
    { question: "What did Lily put on before going outside?", options: ["Blue shoes", "Red boots", "Green gloves", "Yellow hat"], correctAnswer: 1, explanation: "Lily put on her red boots before going out to jump in puddles.", type: "literal" },
    { question: "What did the big puddle look like?", options: ["A river", "A bathtub", "A lake", "A swimming pool"], correctAnswer: 2, explanation: "The story says the puddle was so big it looked like a lake!", type: "literal" },
    { question: "How did Lily feel at the end of the story?", options: ["Cold and sad", "Wet and angry", "Very happy", "Tired and bored"], correctAnswer: 2, explanation: "Lily went inside soaking wet but very happy — she laughed and laughed!", type: "inference" },
  ],
};

// ─── Football Hero ────────────────────────────────────────────────────────────

const football: DemoStoryData = {
  title: "Kai's Winning Kick",
  illustrationPlaceholder: "⚽",
  readingLevelId: "level-3",
  targetSkillId: "skill-reading-comprehension",
  pages: [
    {
      text: "Kai loved football more than anything else in the world, more than ice cream, more than holidays, more than Saturday mornings. Every afternoon after school he went to the park alone and practised until the light faded, kicking the ball against the wall over and over until his aim was perfect.",
      imagePrompt: "A boy in a blue and white football kit practising kicks in a sunny park, a football at his feet, focused determined expression, warm golden afternoon light",
      imageAlt: "A boy practising football in a sunny park",
    },
    {
      text: "Today was the day Kai had been waiting for all season — the final match between his team, the Blue Stars, and their biggest rivals, the Red Rockets. The whole school had come to watch, and the noise from the sidelines was so loud that Kai could feel it vibrating in his chest.",
      imagePrompt: "Two teams of young children in blue and red football kits lined up on a bright green pitch, colourful banners, excited parents cheering on the sidelines",
      imageAlt: "Two football teams lining up for a match",
    },
    {
      text: "With only one minute left on the clock, the score was locked at one goal each. The crowd fell into a tense, breathless silence. Then a teammate won the ball near the halfway line and played a perfect pass — and suddenly it was rolling right across the grass, straight towards Kai.",
      imagePrompt: "A football rolling across green grass towards a boy in a blue kit, close-up of his determined focused face, other players blurred in the background",
      imageAlt: "A football rolling to Kai during a tense match",
    },
    {
      text: "Kai felt the whole world slow down around him. He took one long slow breath, like he always did in the park alone, and he ran at the ball with everything he had. His boot connected with a solid satisfying thwack, and the ball flew in a perfect rising arc towards the top corner of the goal.",
      imagePrompt: "A boy in mid-kick, striking a football with full power, ball spinning toward the goal, dynamic action-packed watercolour children's book illustration",
      imageAlt: "A boy kicking the football towards the goal",
    },
    {
      text: "GOAL! The net bulged and the crowd erupted into the loudest roar Kai had ever heard. His teammates came running from every direction, laughing and shouting his name, and three of them lifted him straight off the ground. Kai looked up at the sky and laughed — all those afternoons in the park had been worth every single kick.",
      imagePrompt: "A jubilant celebration on a football pitch, children in blue kits cheering, one boy lifted high on teammates shoulders, bright and joyful scene",
      imageAlt: "Teammates celebrating and lifting Kai after the winning goal",
    },
  ],
  vocabularyWords: [
    { word: "practise", definition: "To do something over and over so you get better at it.", soundHint: "/p/ /r/ /a/ /k/ /t/ /i/ /s/ — prac-tise" },
    { word: "determined", definition: "Having completely made up your mind to do something.", soundHint: "/d/ /e/ /t/ /er/ /m/ /i/ /n/ /d/ — de-ter-mined" },
    { word: "teammates", definition: "The other people on your team who play and work with you.", soundHint: "/t/ /ee/ /m/ /m/ /ay/ /t/ /z/ — team-mates" },
  ],
  comprehensionQuestions: [
    { question: "What was the score before Kai's kick?", options: ["2-0 to Blue Stars", "0-0", "1-1", "3-2 to Red Rockets"], correctAnswer: 2, explanation: "The score was one all — both teams had scored one goal each.", type: "literal" },
    { question: "What did Kai do just before he kicked?", options: ["He looked at the crowd", "He took a deep breath", "He passed to a teammate", "He sat down"], correctAnswer: 1, explanation: "Kai took a deep breath before running and kicking the ball.", type: "literal" },
    { question: "Why did Kai's team win?", options: ["The other team gave up", "The referee stopped the game", "Kai scored the winning goal", "It started to rain"], correctAnswer: 2, explanation: "Kai kicked the ball into the goal and the Blue Stars won the match!", type: "inference" },
  ],
};

// ─── Under the Sea ────────────────────────────────────────────────────────────

const ocean: DemoStoryData = {
  title: "Pearl and the Lost Shell",
  illustrationPlaceholder: "🐠",
  readingLevelId: "level-2",
  targetSkillId: "skill-reading-comprehension",
  pages: [
    {
      text: "Pearl was a tiny clownfish who lived in a crack in the coral reef, and she owned exactly one treasure: a small pink shell with silver spirals that caught the light like a tiny star. She had found it the day she was born, and she carried it with her everywhere she went.",
      imagePrompt: "A small bright orange clownfish with big expressive eyes gently holding a glowing pink sparkly shell near a colourful coral reef, warm dappled underwater light",
      imageAlt: "A little fish with a special pink shell in a colourful coral reef",
    },
    {
      text: "One afternoon a great current swept through the reef like a rushing river, and before Pearl could close her fins around it, her precious shell was gone — tumbling away into the dark green water below. Pearl watched it disappear and felt as though something had been scooped right out of her heart.",
      imagePrompt: "A small orange fish looking sadly upward as her pink shell spirals away in a swirl of bubbles into darker water, gentle melancholy scene",
      imageAlt: "A sad fish watching her shell drift away",
    },
    {
      text: "Pearl swam down into the deep water, past the place where the sunlight faded and the sea turned from blue to grey to black. Strange softly glowing creatures drifted past her in the silence, but Pearl kept swimming. She was small, and she was frightened, and she was not going home without her shell.",
      imagePrompt: "A small fish swimming bravely through deep dark ocean water, soft bioluminescent jellyfish and tiny glowing creatures floating around her, quiet mysterious scene",
      imageAlt: "A small fish swimming in the deep dark ocean",
    },
    {
      text: "At last, the sandy floor came into view, and there — half-buried in pale soft sand — was the pink shell, glinting faintly in the dark. A large friendly starfish was resting right beside it, and he lifted one of his orange arms in a slow cheerful wave, as if he had been expecting her.",
      imagePrompt: "A little fish discovering her pink sparkly shell resting on pale sandy ocean floor, next to a cheerful smiling orange starfish waving a friendly arm",
      imageAlt: "A fish finding her shell next to a friendly starfish",
    },
    {
      text: "Pearl tucked the shell safely under her fin and began the long swim back up toward the light, and the warmth, and home. The coral reef sparkled above her like a stained glass window as she pushed through the final stretch. She had swum to the bottom of the ocean and back — and she was never letting go of that shell again.",
      imagePrompt: "A happy little orange fish swimming upward through sunlit shallow water, clutching her pink shell tightly, colourful coral and waving seaweed all around",
      imageAlt: "A happy fish swimming home with her found shell",
    },
  ],
  vocabularyWords: [
    { word: "sparkly", definition: "Shining and glittering with lots of little flashes of light.", soundHint: "/s/ /p/ /ar/ /k/ /l/ /ee/ — spark-ly" },
    { word: "swept", definition: "Carried away quickly by moving water or wind.", soundHint: "/s/ /w/ /e/ /p/ /t/ — swept" },
    { word: "tightly", definition: "Holding something very firmly so it cannot fall or escape.", soundHint: "/t/ /igh/ /t/ /l/ /ee/ — tight-ly" },
  ],
  comprehensionQuestions: [
    { question: "What happened to Pearl's shell?", options: ["She gave it away", "A crab took it", "A big wave swept it away", "She dropped it on purpose"], correctAnswer: 2, explanation: "A big wave swept Pearl's special pink shell away into the deep water.", type: "literal" },
    { question: "Where did Pearl find her shell?", options: ["In a cave", "On a sandy patch next to a starfish", "Near some seaweed", "At the surface"], correctAnswer: 1, explanation: "Pearl found her shell on a sandy patch right next to a friendly starfish.", type: "literal" },
    { question: "Why do you think Pearl held her shell tightly on the way home?", options: ["It was heavy", "She did not want to lose it again", "The starfish wanted it back", "The water was cold"], correctAnswer: 1, explanation: "Pearl had already lost her shell once — she held it tightly so that would never happen again.", type: "inference" },
  ],
};

// ─── Magic Garden ─────────────────────────────────────────────────────────────

const magic: DemoStoryData = {
  title: "The Garden That Listened",
  illustrationPlaceholder: "🌱",
  readingLevelId: "level-3",
  targetSkillId: "skill-reading-comprehension",
  pages: [
    {
      text: "At the back of Maya's garden, tucked between the fence and the rose bush, grew a plant unlike any other. Its leaves were a deeper green than any Maya had ever seen, and whenever someone nearby said or did something kind, it would unfurl a new leaf, almost as if it was listening.",
      imagePrompt: "A magical softly glowing plant in a lush colourful garden, surrounded by warm golden light, a small girl with wide curious eyes kneeling beside it",
      imageAlt: "A magical glowing plant in a garden with a girl watching it",
    },
    {
      text: "Every morning before school, Maya filled her green watering can and carried it carefully to the plant, humming to herself as she went. Every single time, without fail, two new leaves would unfurl by the time she finished — bright and glossy and reaching toward the light like tiny open hands.",
      imagePrompt: "A girl watering a magical plant in soft morning sunlight, the plant visibly sprouting two new bright green leaves while the girl smiles with delight",
      imageAlt: "A girl watering a magical plant that grows new leaves",
    },
    {
      text: "One Saturday, Maya brought her friend Sam to see it. Sam stared at the plant and said something careless and cruel — that it was ugly, that it looked like a weed, that Maya was silly for caring about it. And as the words landed, every leaf on the plant drooped slowly toward the ground, like a small creature trying to hide.",
      imagePrompt: "A magical plant wilting and drooping sadly in a garden, two children standing nearby, one with a regretful expression, gentle sad scene",
      imageAlt: "A magical plant drooping after hearing something unkind",
    },
    {
      text: "Sam looked at the drooping plant and then at Maya's face, and felt a hot rush of shame. \"I'm sorry,\" he said quietly. \"I didn't mean it. It's actually really amazing.\" They filled the watering can together and poured it gently over the roots, and by the time the water soaked in, the plant had lifted every leaf back toward the sky.",
      imagePrompt: "Two children watering a magical plant together side by side, the plant slowly lifting its stem and unfurling its leaves, warm afternoon sunlight",
      imageAlt: "Two children watering the plant together as it recovers",
    },
    {
      text: "By the end of summer, the plant had grown taller than the fence and was covered in flowers of every colour imaginable. Neighbours stopped on the pavement to stare, and bees came from three gardens away to visit. Maya and Sam sat beside it on the warm grass, and Maya said softly, \"I think kindness is the best kind of growing there is.\"",
      imagePrompt: "A magnificent tall flowering magical plant rising above a garden wall, covered in glowing colourful flowers, two beaming children standing proudly beside it",
      imageAlt: "A huge magical plant in full bloom with two happy children",
    },
  ],
  vocabularyWords: [
    { word: "kind", definition: "Being friendly, caring, and gentle toward others.", soundHint: "/k/ /igh/ /n/ /d/ — kind" },
    { word: "drooped", definition: "Hung or bent downward because of sadness or weakness.", soundHint: "/d/ /r/ /oo/ /p/ /t/ — drooped" },
    { word: "magnificent", definition: "Very grand, impressive, and beautiful.", soundHint: "/m/ /a/ /g/ /n/ /i/ /f/ /i/ /s/ /e/ /n/ /t/ — mag-nif-i-cent" },
  ],
  comprehensionQuestions: [
    { question: "What made the special plant grow bigger?", options: ["Lots of sunlight", "Kindness", "Heavy rain", "Extra water"], correctAnswer: 1, explanation: "The story says the plant grew bigger when someone was kind.", type: "literal" },
    { question: "What happened when Sam said something mean?", options: ["The plant grew faster", "The plant caught fire", "The plant drooped", "Nothing happened"], correctAnswer: 2, explanation: "When Sam said something mean, the plant drooped — it became sad.", type: "literal" },
    { question: "What is the lesson of this story?", options: ["Plants need lots of water", "Magic is everywhere", "Kindness makes things grow", "Gardens are hard work"], correctAnswer: 2, explanation: "The story ends with Kindness makes things grow — being kind helps everyone flourish.", type: "inference" },
  ],
};

// ─── Lookup map ───────────────────────────────────────────────────────────────

const DEMO_STORIES: Record<string, DemoStoryData> = {
  space, animal, rain, football, ocean, magic,
};

/** Returns the pre-written demo story for a topic id. Falls back to space. */
export function getDemoStory(topicId: string): DemoStoryData {
  return DEMO_STORIES[topicId] ?? space;
}

/**
 * Resolves a free-text topic label to the closest demo story id.
 * Works for both preset tile labels ("Space Adventure") and custom freeform text.
 */
export function resolveDemoTopicId(topicOrLabel: string): string {
  const lower = topicOrLabel.toLowerCase();
  if (DEMO_STORIES[lower]) return lower;
  if (lower.includes("space") || lower.includes("rocket") || lower.includes("star")) return "space";
  if (lower.includes("animal") || lower.includes("bear") || lower.includes("lion") || lower.includes("brave")) return "animal";
  if (lower.includes("rain") || lower.includes("puddle") || lower.includes("storm")) return "rain";
  if (lower.includes("football") || lower.includes("soccer") || lower.includes("kick")) return "football";
  if (lower.includes("ocean") || lower.includes("sea") || lower.includes("fish")) return "ocean";
  if (lower.includes("magic") || lower.includes("garden") || lower.includes("flower")) return "magic";
  return "space";
}
