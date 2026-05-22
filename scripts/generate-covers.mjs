/**
 * scripts/generate-covers.mjs
 *
 * One-time script — generates book cover images for all 24 mock stories using
 * gpt-image-1 and saves them to public/covers/{storyId}.png
 *
 * Usage:
 *   node scripts/generate-covers.mjs
 *
 * Requires OPENAI_API_KEY to be set in .env.local (loaded via dotenv).
 * After running, covers appear at /covers/{storyId}.png in the Next.js app.
 */

import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// ── Load .env.local ───────────────────────────────────────────────────────────
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const envPath = path.join(rootDir, ".env.local");

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey || apiKey === "your-openai-api-key-here") {
  console.error("❌  OPENAI_API_KEY not set — add a real key to .env.local");
  process.exit(1);
}

const openai = new OpenAI({ apiKey });

const STYLE =
  "Modern 3D animated movie book cover, Pixar and Illumination inspired, " +
  "vibrant saturated colours, smooth cel-shaded art, cinematic lighting, " +
  "bold typography space at top for title, eye-catching and colourful, " +
  "safe for ages 10–12, South African setting, absolutely no text or letters anywhere in the image, " +
  "portrait 2:3 composition with a clear focal character or scene.";

// ── Cover prompts — one per story ─────────────────────────────────────────────
const COVERS = [
  // ── Level 1: Launchpad (BR–100L) ─────────────────────────────────────────
  {
    id: "the-match-day",
    prompt:
      "A joyful South African boy in a red soccer kit celebrating a goal on a dusty township soccer field, " +
      "ball hitting the back of a makeshift net, teammates cheering, bright blue sky and hot sun overhead, " +
      "dynamic action pose with arms raised in triumph. " + STYLE,
  },
  {
    id: "my-street",
    prompt:
      "A colourful South African township street seen through a child's eyes — a corner shop with bread in the window, " +
      "a big friendly dog sitting at a garden gate, a fruit seller with mangoes and bananas, " +
      "warm golden afternoon light, vibrant homes with corrugated roofs, sense of community. " + STYLE,
  },
  {
    id: "the-phone",
    prompt:
      "A curious South African child looking at a glowing black smartphone screen with wonder, " +
      "colourful app icons and musical notes floating out of the screen, " +
      "warm living room setting, mom smiling in the background, modern and cosy. " + STYLE,
  },
  {
    id: "lunchtime",
    prompt:
      "Two South African school children sitting on a wooden bench in a sunny school yard eating lunch, " +
      "one holding a jam sandwich, the other sharing chips, laughing together, " +
      "school buildings in background, warm midday sun. " + STYLE,
  },
  // ── Level 2: Sound Station (100L–250L) ───────────────────────────────────
  {
    id: "loadshedding",
    prompt:
      "A South African family gathered around a kitchen table lit by candles during loadshedding, " +
      "playing cards by warm candlelight, smiling and laughing, the house dark but cosy, " +
      "a torch on the counter, warm orange and amber glow, intimate family moment. " + STYLE,
  },
  {
    id: "the-skateboard",
    prompt:
      "A determined South African kid pushing off on a blue skateboard with flame decals in a concrete park, " +
      "mid-push with one foot on the board, scraped knees but a big grin, " +
      "warm afternoon light, trees and a path in the background. " + STYLE,
  },
  {
    id: "game-night",
    prompt:
      "Three South African kids sitting on a living room floor holding game controllers, " +
      "a TV screen glowing with a colourful racing game, a bowl of popcorn between them, " +
      "Friday night energy, warm living room with cushions and blankets. " + STYLE,
  },
  {
    id: "the-market",
    prompt:
      "A South African grandmother (gogo) and grandchild walking through a vibrant open-air market, " +
      "stalls piled with mangoes, bananas, tomatoes, and onions, a fish seller calling out, " +
      "the child carrying a shopping bag, warm Saturday morning light, bustling atmosphere. " + STYLE,
  },
  // ── Level 3: Word Builder (250L–400L) ────────────────────────────────────
  {
    id: "the-robot-dog",
    prompt:
      "A silver robot dog with glowing blue eyes standing next to a real fluffy brown dog on a living room carpet, " +
      "the real dog sniffing the robot suspiciously, a South African child laughing in the background, " +
      "warm home interior, funny and heartwarming. " + STYLE,
  },
  {
    id: "table-mountain-hike",
    prompt:
      "A South African family at the top of Table Mountain looking out over Cape Town and the ocean, " +
      "dramatic flat-topped mountain summit, a dassie (rock hyrax) sitting on a rock nearby, " +
      "Robben Island visible across the water, epic panoramic vista, bright sunny day. " + STYLE,
  },
  {
    id: "the-science-fair",
    prompt:
      "A South African school science fair — a group of kids around a model volcano erupting with fizzy foam, " +
      "another group with a cardboard solar oven, a teacher walking between the tables, " +
      "excited faces, colourful posters on the walls, bright school hall. " + STYLE,
  },
  {
    id: "whale-watching",
    prompt:
      "A massive southern right whale breaching out of turquoise ocean water near Hermanus, South Africa, " +
      "a baby whale (calf) swimming alongside, a boat of excited spectators in the foreground, " +
      "dramatic water spray, mountains in the background, awe-inspiring scale. " + STYLE,
  },
  // ── Level 4: Sentence City (400L–550L) ───────────────────────────────────
  {
    id: "power-cut-heroes",
    prompt:
      "A South African neighbourhood street scene at night lit by torches and braai fires during a power outage, " +
      "neighbours gathered around a long table sharing food, a braai smoking in the background, " +
      "fairy lights powered by a car battery, warm community spirit, night sky full of stars. " + STYLE,
  },
  {
    id: "the-coding-club",
    prompt:
      "Three excited South African kids in a school computer lab, one pointing at a screen showing colourful " +
      "Scratch coding blocks, a cat character on screen, a teacher standing nearby smiling, " +
      "bright modern classroom, after-school energy. " + STYLE,
  },
  {
    id: "surfing-at-muizenberg",
    prompt:
      "A South African kid standing on a surfboard in white water at Muizenberg Beach for the first time, " +
      "arms out for balance, huge excited grin, the iconic colourful beach huts in the background, " +
      "cousin high-fiving from the shore, golden hour light. " + STYLE,
  },
  {
    id: "the-night-market",
    prompt:
      "A colourful South African night market with fairy lights strung between stalls, " +
      "a child helping their uncle sell beaded keyrings at a stall, a steaming cup of hot chocolate nearby, " +
      "live musician playing guitar, warm evening glow, vibrant atmosphere. " + STYLE,
  },
  // ── Level 5: Story Galaxy (550L–700L) ────────────────────────────────────
  {
    id: "the-drone-delivery",
    prompt:
      "A white delivery drone hovering above a South African suburban garden, lowering a small brown package, " +
      "a surprised child looking up from the lawn, a lemon tree in the background, " +
      "blue sky, modern and exciting, sense of wonder and technology. " + STYLE,
  },
  {
    id: "shark-spotters",
    prompt:
      "A Shark Spotter sitting at a lookout post high on a mountain above Fish Hoek beach, Cape Town, " +
      "holding binoculars and looking out over the turquoise ocean, coloured flags visible, " +
      "surfers and swimmers tiny below, dramatic coastal landscape, sense of vigilance. " + STYLE,
  },
  {
    id: "the-township-mural",
    prompt:
      "A large colourful mural being painted on a grey wall in a South African township, " +
      "an art student and volunteers with paint rollers and brushes, the mural showing sunflowers, " +
      "a soccer ball, and superheroes, bright vibrant colours transforming the dull wall, " +
      "community gathering to watch, inspiring atmosphere. " + STYLE,
  },
  {
    id: "cross-country",
    prompt:
      "A South African kid running through open veld grassland in a cross-country race, " +
      "breath clouding in cold morning air, a hill and farm dam visible ahead, " +
      "other runners behind, determined expression, early morning golden light, sense of endurance. " + STYLE,
  },
  // ── Level 6: Independence Orbit (700L–800L+) ────────────────────────────
  {
    id: "digital-detox",
    prompt:
      "A South African teenager sitting on a stoep (porch) reading a book, their phone turned off on the table beside them, " +
      "birds in a garden tree, warm afternoon light, a sense of peace and calm, " +
      "contrast between the dark phone screen and the vibrant real world around them. " + STYLE,
  },
  {
    id: "the-karoo-road-trip",
    prompt:
      "A car parked on the side of a straight empty N1 road stretching into the Karoo, South Africa, " +
      "red-brown earth, a windmill turning, a family lying on the car bonnet stargazing at a brilliantly " +
      "star-filled night sky, the Milky Way visible, vast open landscape, sense of wonder. " + STYLE,
  },
  {
    id: "captain-of-the-team",
    prompt:
      "A young South African girl in a netball or soccer captain's armband standing in front of her team, " +
      "hands on hips with a determined expression, the team behind her looking up to her, " +
      "sports field with goalposts, late afternoon light, inspiring leadership moment. " + STYLE,
  },
  {
    id: "the-time-capsule",
    prompt:
      "A group of South African school children gathered around a dusty metal box being opened on a school stage, " +
      "old photographs, drawings, and a Nokia phone spilling out, expressions of amazement and curiosity, " +
      "a school hall with wooden floors, morning assembly light streaming through windows. " + STYLE,
  },
];

// ── Generate ──────────────────────────────────────────────────────────────────
const outDir = path.join(rootDir, "public", "covers");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const CONCURRENCY = 3; // gpt-image-1 handles 3 parallel calls comfortably

async function generateCover(story, index) {
  const outFile = path.join(outDir, `${story.id}.png`);

  if (fs.existsSync(outFile)) {
    console.log(`⏭  [${index + 1}/${COVERS.length}] ${story.id} — already exists, skipping`);
    return;
  }

  console.log(`🎨 [${index + 1}/${COVERS.length}] Generating cover for "${story.id}"…`);

  try {
    const response = await openai.images.generate({
      model: "gpt-image-1",
      prompt: story.prompt,
      n: 1,
      size: "1024x1024",
      quality: "high",
    });

    const b64 = response.data?.[0]?.b64_json;
    if (!b64) throw new Error("No image data returned");

    fs.writeFileSync(outFile, Buffer.from(b64, "base64"));
    console.log(`✅ [${index + 1}/${COVERS.length}] Saved → public/covers/${story.id}.png`);
  } catch (err) {
    console.error(`❌ [${index + 1}/${COVERS.length}] Failed for "${story.id}":`, err.message);
  }
}

// Process in batches of CONCURRENCY
for (let i = 0; i < COVERS.length; i += CONCURRENCY) {
  const batch = COVERS.slice(i, i + CONCURRENCY);
  await Promise.all(batch.map((story, j) => generateCover(story, i + j)));
}

console.log("\n🚀 All done! Cover images saved to public/covers/");
console.log("   Next.js will serve them at /covers/{storyId}.png");
