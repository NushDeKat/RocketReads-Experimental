/**
 * API Route: /api/ai/saved-stories
 *
 * GET — Returns all saved AI-generated stories from disk.
 *       Optional query param: ?id=xyz to fetch a single story.
 * Used by the library page and reader to display previously generated stories.
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAiSession } from "@/lib/ai/guard";
import { isSafeStoryId, loadSavedStories, loadSavedStory } from "@/lib/story-storage";

const PRIVATE_CACHE = { "Cache-Control": "private, no-store" };

export async function GET(request: NextRequest) {
  const denied = await requireAiSession(request);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      if (!isSafeStoryId(id)) {
        return NextResponse.json(
          { success: false, error: "Invalid story id." },
          { status: 400, headers: PRIVATE_CACHE }
        );
      }
      const story = await loadSavedStory(id);
      if (!story) {
        return NextResponse.json(
          { success: false, error: "Story not found" },
          { status: 404, headers: PRIVATE_CACHE }
        );
      }
      return NextResponse.json({ success: true, data: story }, { headers: PRIVATE_CACHE });
    }

    const stories = await loadSavedStories();
    return NextResponse.json({ success: true, data: stories }, { headers: PRIVATE_CACHE });
  } catch (err) {
    console.error("[saved-stories] error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to load saved stories." },
      { status: 500, headers: PRIVATE_CACHE }
    );
  }
}
