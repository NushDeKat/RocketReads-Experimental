/**
 * Story persistence — saves AI-generated stories to the local filesystem.
 *
 * Stories are stored as JSON in `data/stories/{id}.json`.
 * Page images are saved as PNG files in `public/ai-stories/{id}/page-{n}.png`.
 *
 * This is a development-only solution. In production, stories and images
 * would be stored in Supabase (database + storage bucket).
 */

import fs from "fs/promises";
import path from "path";

export interface SavedStoryPage {
  text: string;
  imageUrl?: string;
  imagePrompt?: string;
  imageAlt?: string;
}

export interface SavedStory {
  id: string;
  title: string;
  readingLevelId: string;
  targetSkillId: string;
  wordCount: number;
  estimatedMinutes: number;
  pages: SavedStoryPage[];
  sections: string[];
  vocabularyWords: { word: string; definition: string; soundHint?: string }[];
  comprehensionQuestions: {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    type: string;
  }[];
  illustrationPlaceholder: string;
  status: string;
  createdByAi: boolean;
  safetyStatus: string;
  createdByLearnerId?: string;
  coverImageUrl?: string;
  createdAt: string;
}

const PROJECT_ROOT = process.cwd();
const STORIES_DIR = path.join(PROJECT_ROOT, "data", "stories");
const PUBLIC_AI_DIR = path.join(PROJECT_ROOT, "public", "ai-stories");

const STORY_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/;

export function isSafeStoryId(id: string): boolean {
  return STORY_ID_PATTERN.test(id);
}

/** Absolute JSON path for a story id, or null when the id could leave the stories directory. */
export function storyJsonPath(id: string): string | null {
  if (!isSafeStoryId(id)) return null;
  const root = path.resolve(STORIES_DIR);
  const jsonPath = path.resolve(root, `${id}.json`);
  if (!jsonPath.startsWith(root + path.sep)) return null;
  return jsonPath;
}

function storyImageDir(id: string): string | null {
  if (!isSafeStoryId(id)) return null;
  const root = path.resolve(PUBLIC_AI_DIR);
  const imageDir = path.resolve(root, id);
  if (!imageDir.startsWith(root + path.sep)) return null;
  return imageDir;
}

/**
 * Saves a generated story to disk.
 * - Extracts base64 images from pages and writes them as PNG files
 * - Saves story JSON with file-based image URLs
 */
export async function saveStory(story: SavedStory): Promise<SavedStory> {
  const jsonPath = storyJsonPath(story.id);
  const storyImgDir = storyImageDir(story.id);
  if (!jsonPath || !storyImgDir) {
    throw new Error("Invalid story id");
  }

  await fs.mkdir(STORIES_DIR, { recursive: true });
  await fs.mkdir(storyImgDir, { recursive: true });

  // Process pages: extract base64 images → save as files
  const processedPages: SavedStoryPage[] = [];
  for (let i = 0; i < story.pages.length; i++) {
    const page = story.pages[i];
    let imageUrl = page.imageUrl;

    if (imageUrl && imageUrl.startsWith("data:image/png;base64,")) {
      const base64Data = imageUrl.replace("data:image/png;base64,", "");
      const imgPath = path.join(storyImgDir, `page-${i + 1}.png`);
      await fs.writeFile(imgPath, Buffer.from(base64Data, "base64"));
      imageUrl = `/ai-stories/${story.id}/page-${i + 1}.png`;
    }

    processedPages.push({
      text: page.text,
      imageUrl,
      imagePrompt: page.imagePrompt,
      imageAlt: page.imageAlt,
    });
  }

  // Use first page image as cover if available
  const coverImageUrl = processedPages[0]?.imageUrl ?? story.coverImageUrl;

  const savedStory: SavedStory = {
    ...story,
    pages: processedPages,
    coverImageUrl,
    createdAt: story.createdAt || new Date().toISOString(),
  };

  await fs.writeFile(jsonPath, JSON.stringify(savedStory, null, 2), "utf-8");

  return savedStory;
}

/**
 * Loads all saved stories from disk.
 */
export async function loadSavedStories(): Promise<SavedStory[]> {
  try {
    await fs.mkdir(STORIES_DIR, { recursive: true });
    const files = await fs.readdir(STORIES_DIR);
    const jsonFiles = files.filter((f) => f.endsWith(".json"));

    const stories: SavedStory[] = [];
    for (const file of jsonFiles) {
      try {
        const raw = await fs.readFile(path.join(STORIES_DIR, file), "utf-8");
        stories.push(JSON.parse(raw) as SavedStory);
      } catch {
        // Skip corrupted files
      }
    }

    // Sort newest first
    stories.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
    return stories;
  } catch {
    return [];
  }
}

/**
 * Loads a single saved story by ID.
 */
export async function loadSavedStory(id: string): Promise<SavedStory | null> {
  const jsonPath = storyJsonPath(id);
  if (!jsonPath) return null;
  try {
    const raw = await fs.readFile(jsonPath, "utf-8");
    return JSON.parse(raw) as SavedStory;
  } catch {
    return null;
  }
}
