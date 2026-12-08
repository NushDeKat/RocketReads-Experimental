/**
 * API Route: /api/ai/generate-story
 *
 * POST — Generates a complete illustrated children's story using OpenAI.
 *
 * Flow:
 *   1. GPT-4o writes the story JSON (title, pages, vocab, comprehension questions)
 *   2. gpt-image-1 generates one illustration per page (returned as base64 data URL)
 *   3. Response includes images ready for immediate display in the story reader
 *
 * Input body:
 *   topic          — What the story is about (e.g. "a brave rabbit")  [required]
 *   readingLevelId — Target reading level ID                          [required]
 *   targetSkillId  — Target reading skill ID                          [required]
 *   learnerId      — Learner's user ID (for attribution)              [optional]
 *   learnerAge     — Age of the learner, default 6                    [optional]
 *   pageCount      — Number of story pages, default 5                 [optional]
 *   language       — Language code, default "en"                      [optional]
 *
 * TODO: Save generated story + images to Supabase Storage when auth is live
 * TODO: Run content safety review (content-safety.md prompt) before returning
 * TODO: Add human approval workflow — stories start in "in-review" status for curated library
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAiSession } from "@/lib/ai/guard";
import { getOpenAI } from "@/lib/openai";
import { getDemoStory, resolveDemoTopicId } from "@/lib/mock-data/demo-stories";
import { saveStory } from "@/lib/story-storage";

// Allow up to 5 minutes for image generation (8 images × ~20s each)
export const maxDuration = 300;

// ── Demo mode detection ───────────────────────────────────────────────────────
const PLACEHOLDER_KEY = "your-openai-api-key-here";

function isDemoMode(): boolean {
  const key = process.env.OPENAI_API_KEY;
  return !key || key === PLACEHOLDER_KEY || process.env.DEMO_MODE === "true";
}

// ── Main character injected into every story ────────────────────────────────
const MAIN_CHARACTER =
  "Rikus, a cheerful young boy with bright blonde hair and curious blue eyes";

// ── Image prompt suffix appended to every gpt-image-1 call ──────────────────
const IMAGE_STYLE_SUFFIX =
  "Modern 3D animated movie style, Pixar and Illumination inspired, vibrant saturated colours, " +
  "smooth cel-shaded characters with expressive big eyes, cinematic lighting with soft rim light and ambient occlusion, " +
  "rich environment details, bold colour palette, dynamic and energetic composition, " +
  "safe for ages 5–8, absolutely no text or letters anywhere in the image. " +
  "Main character when present: " + MAIN_CHARACTER + ", wearing colourful adventure clothes.";

const MAX_STORY_PAGES = 8;

function badRequest(error: string) {
  return NextResponse.json({ success: false, error }, { status: 400 });
}

function requiredString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

export async function POST(request: NextRequest) {
  const denied = await requireAiSession(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return badRequest("Invalid JSON body.");
    }
    const topic = requiredString(body.topic, 300);
    const readingLevelId = requiredString(body.readingLevelId, 64);
    const targetSkillId = requiredString(body.targetSkillId, 64);
    const learnerId = body.learnerId == null || body.learnerId === ""
      ? undefined
      : requiredString(body.learnerId, 64);

    if (!topic) {
      return badRequest("topic is required and must be 300 characters or fewer.");
    }
    if (!readingLevelId) {
      return badRequest("readingLevelId is required.");
    }
    if (!targetSkillId) {
      return badRequest("targetSkillId is required.");
    }
    if (body.learnerId != null && body.learnerId !== "" && !learnerId) {
      return badRequest("learnerId is invalid.");
    }

    const learnerAge = body.learnerAge === undefined ? 6 : body.learnerAge;
    if (typeof learnerAge !== "number" || !Number.isInteger(learnerAge) || learnerAge < 4 || learnerAge > 12) {
      return badRequest("learnerAge must be an integer from 4 to 12.");
    }

    const pageCount = body.pageCount === undefined ? 5 : body.pageCount;
    if (typeof pageCount !== "number" || !Number.isInteger(pageCount) || pageCount < 1 || pageCount > MAX_STORY_PAGES) {
      return badRequest(`pageCount must be an integer from 1 to ${MAX_STORY_PAGES}.`);
    }

    const language = body.language === undefined ? "en" : body.language;
    if (typeof language !== "string" || !/^[a-zA-Z]{2,8}(-[a-zA-Z0-9]{2,8})?$/.test(language)) {
      return badRequest("language must be a short language code.");
    }

    // ── Demo mode: return pre-written story after a fake delay ──
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 7000));
      const topicId = resolveDemoTopicId(topic);
      const demo = getDemoStory(topicId);
      const story = {
        id: `ai-${Date.now()}`,
        title: demo.title,
        readingLevelId: demo.readingLevelId,
        targetSkillId: demo.targetSkillId,
        wordCount: demo.pages.reduce((n, p) => n + p.text.split(" ").length, 0),
        estimatedMinutes: Math.ceil(demo.pages.length * 0.8),
        pages: demo.pages,
        sections: demo.pages.map((p) => p.text),
        vocabularyWords: demo.vocabularyWords,
        comprehensionQuestions: demo.comprehensionQuestions.map((q, i) => ({
          ...q,
          id: `ai-q${i + 1}`,
        })),
        illustrationPlaceholder: demo.illustrationPlaceholder,
        status: "in-review" as const,
        createdByAi: true,
        safetyStatus: "pending" as const,
        createdByLearnerId: learnerId ?? undefined,
        coverImageUrl: undefined,
      };
      return NextResponse.json({ success: true, data: story });
    }

    // ── Step 1: Generate story text with GPT-4o ───────────────
    const systemPrompt = buildStorySystemPrompt(learnerAge, readingLevelId, targetSkillId, language);

    const textResponse = await getOpenAI().chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `Write a children's story about: "${topic}". The story must have exactly ${pageCount} pages.`,
        },
      ],
      temperature: 0.8,
    });

    const storyData = JSON.parse(
      textResponse.choices[0].message.content ?? "{}"
    ) as GeneratedStoryText;

    const generatedPages = Array.isArray(storyData.pages)
      ? storyData.pages.slice(0, pageCount)
      : [];

    if (!generatedPages.length) {
      return NextResponse.json(
        { success: false, error: "Story generation failed — no pages returned." },
        { status: 500 }
      );
    }

    // ── Step 2: Generate one illustration per page with gpt-image-1 ──────
    const pagesWithImages = await Promise.all(
      generatedPages.map(async (page) => {
        const text = String(page.text ?? "").slice(0, 2000);
        const imagePromptSource = String(page.imagePrompt ?? "").slice(0, 1000);
        const imageAlt = String(page.imageAlt ?? text).slice(0, 300);
        if (!imagePromptSource.trim()) {
          return { text, imageUrl: undefined, imagePrompt: imagePromptSource, imageAlt };
        }
        try {
          const imagePrompt = `${imagePromptSource}. ${IMAGE_STYLE_SUFFIX}`;
          const imgResponse = await getOpenAI().images.generate({
            model: "gpt-image-1",
            prompt: imagePrompt,
            n: 1,
            size: "1024x1024",
            quality: "medium",
          });

          const base64 = imgResponse.data?.[0]?.b64_json ?? null;
          const imageUrl = base64 ? `data:image/png;base64,${base64}` : undefined;

          return {
            text,
            imageUrl,
            imagePrompt,
            imageAlt,
          };
        } catch {
          // If a single image fails, continue with text-only for that page
          return {
            text,
            imageUrl: undefined,
            imagePrompt: imagePromptSource,
            imageAlt,
          };
        }
      })
    );

    // ── Build final story object ──────────────────────────────
    const story = {
      id: `ai-${Date.now()}`,
      title: storyData.title,
      readingLevelId,
      targetSkillId,
      wordCount: pagesWithImages.reduce((n, p) => n + p.text.split(" ").length, 0),
      estimatedMinutes: Math.ceil(pagesWithImages.length * 0.8),
      pages: pagesWithImages,
      sections: pagesWithImages.map((p) => p.text),
      vocabularyWords: (storyData.vocabularyWords ?? []).slice(0, 8),
      comprehensionQuestions: (storyData.comprehensionQuestions ?? []).slice(0, 8).map((q, i) => ({
        ...q,
        id: `ai-q${i + 1}`,
      })),
      illustrationPlaceholder: "Star",
      status: "in-review" as const,
      createdByAi: true,
      safetyStatus: "pending" as const,
      createdByLearnerId: learnerId ?? undefined,
      coverImageUrl: pagesWithImages[0]?.imageUrl,
    };

    // ── Save to disk (images become file URLs) ────────────────
    const savedStory = await saveStory({
      ...story,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, data: savedStory });
  } catch (err) {
    console.error("[generate-story] error:", err);
    return NextResponse.json(
      { success: false, error: "Story generation failed. Please try again." },
      { status: 500 }
    );
  }
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface GeneratedPageText {
  text: string;
  imagePrompt: string;
  imageAlt?: string;
}

interface GeneratedStoryText {
  title: string;
  pages: GeneratedPageText[];
  vocabularyWords: Array<{ word: string; definition: string; soundHint: string }>;
  comprehensionQuestions: Array<{
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    type: string;
  }>;
}

// ── System prompt ─────────────────────────────────────────────────────────────

function buildStorySystemPrompt(
  age: number,
  readingLevelId: string,
  targetSkillId: string,
  language: string
): string {
  const levelLabel = readingLevelId.replace("level-", "Level ");
  const skillLabel = targetSkillId.replace("skill-", "").replace(/-/g, " ");

  return `You are a children's book author writing for learners aged ${age}.
Reading level: ${levelLabel}. Target reading skill: ${skillLabel}. Language: ${language}.

MAIN CHARACTER: ${MAIN_CHARACTER}. He is the hero of every story. Use his name (Rikus) throughout.

RULES:
- Each page must have 2–3 sentences with 40–65 words total — enough for a satisfying read, not a single line.
- Early reading levels: use simple vocabulary and short sentences, but still write 2–3 sentences per page.
- Higher reading levels: richer vocabulary and longer sentences, 55–80 words per page.
- Use repetition, rhythm, and warmth. This is a storybook, not a worksheet.
- Every page must describe a single clear visual scene suitable for illustration.
- Stories must be completely safe for children. No violence, fear, darkness, adult themes, or complex morals.
- Vocabulary must match the reading level. Introduce 2–4 interesting target words naturally.
- For imagePrompt fields, write vivid scenes in a modern 3D animated movie style (think Pixar/Illumination) — describe expressive characters with Rikus as the hero, cinematic lighting, vibrant environments, no text in the image.

OUTPUT: Respond with a single JSON object:
{
  "title": "string — short memorable book title",
  "pages": [
    {
      "text": "string — story text for this page (2–3 sentences, 40–70 words)",
      "imagePrompt": "string — vivid concrete scene description for the illustration (no text/words allowed in image)",
      "imageAlt": "string — short accessible description"
    }
  ],
  "vocabularyWords": [
    { "word": "string", "definition": "string — child-friendly one sentence", "soundHint": "string — phonics breakdown e.g. /m/ /oo/ /n/ — moon" }
  ],
  "comprehensionQuestions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": 0,
      "explanation": "string — warm friendly explanation",
      "type": "literal | inference | vocabulary | sequencing | retelling"
    }
  ]
}
Return ONLY the JSON object. No markdown fences, no preamble, no trailing text.`;
}

