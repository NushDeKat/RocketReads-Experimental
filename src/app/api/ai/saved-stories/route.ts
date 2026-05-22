/**
 * API Route: /api/ai/saved-stories
 *
 * GET — Returns all saved AI-generated stories from disk.
 *       Optional query param: ?id=xyz to fetch a single story.
 * Used by the library page and reader to display previously generated stories.
 */

import { NextRequest, NextResponse } from "next/server";
import { loadSavedStories, loadSavedStory } from "@/lib/story-storage";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const story = await loadSavedStory(id);
      if (!story) {
        return NextResponse.json({ success: false, error: "Story not found" }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: story });
    }

    const stories = await loadSavedStories();
    return NextResponse.json({ success: true, data: stories });
  } catch (err) {
    console.error("[saved-stories] error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to load saved stories." },
      { status: 500 }
    );
  }
}
