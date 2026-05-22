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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      topic,
      readingLevelId,
      targetSkillId,
      learnerId,
      learnerAge = 6,
      pageCount = 5,
      language = "en",
    } = body;

    // ── Validation ────────────────────────────────────────────
    if (!topic) {
      return NextResponse.json({ success: false, error: "topic is required." }, { status: 400 });
    }
    if (!readingLevelId) {
      return NextResponse.json({ success: false, error: "readingLevelId is required." }, { status: 400 });
    }
    if (!targetSkillId) {
      return NextResponse.json({ success: false, error: "targetSkillId is required." }, { status: 400 });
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

    if (!storyData.pages?.length) {
      return NextResponse.json(
        { success: false, error: "Story generation failed — no pages returned." },
        { status: 500 }
      );
    }

    // ── Step 2: Generate one illustration per page with gpt-image-1 ──────
    const pagesWithImages = await Promise.all(
      storyData.pages.map(async (page) => {
        try {
          const imagePrompt = `${page.imagePrompt}. ${IMAGE_STYLE_SUFFIX}`;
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
            text: page.text,
            imageUrl,
            imagePrompt,
            imageAlt: page.imageAlt ?? page.text,
          };
        } catch {
          // If a single image fails, continue with text-only for that page
          return {
            text: page.text,
            imageUrl: undefined,
            imagePrompt: page.imagePrompt,
            imageAlt: page.imageAlt ?? page.text,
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
      vocabularyWords: storyData.vocabularyWords ?? [],
      comprehensionQuestions: (storyData.comprehensionQuestions ?? []).map((q, i) => ({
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

