/**
 * API Route: /api/stories
 *
 * GET — Returns mock stories with optional filters.
 *
 * Query params:
 *   id             — Return a single story by ID
 *   readingLevelId — Filter by reading level
 *   targetSkillId  — Filter by target skill
 *   status         — Filter by status (approved, draft, in-review, needs-changes)
 *
 * TODO: Replace mock data with Supabase queries
 * TODO: Add authentication and permission checks (admin vs public)
 * TODO: Add content moderation flags to response
 * TODO: Add pagination (limit, offset, cursor)
 */

import { NextRequest, NextResponse } from "next/server";
import { stories, getStoryById } from "@/lib/mock-data/stories";

export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // ── Single story by ID ──────────────────────────────────────
  const id = searchParams.get("id");
  if (id) {
    const story = getStoryById(id);
    if (!story) {
      return NextResponse.json(
        { success: false, error: `Story with id "${id}" not found.` },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: story });
  }

  // ── Filtered list ───────────────────────────────────────────
  let filtered = [...stories];

  const readingLevelId = searchParams.get("readingLevelId");
  if (readingLevelId) {
    filtered = filtered.filter((s) => s.readingLevelId === readingLevelId);
  }

  const targetSkillId = searchParams.get("targetSkillId");
  if (targetSkillId) {
    filtered = filtered.filter((s) => s.targetSkillId === targetSkillId);
  }

  const status = searchParams.get("status");
  if (status) {
    filtered = filtered.filter((s) => s.status === status);
  }

  // TODO: Add pagination here (page, limit, offset)

  return NextResponse.json({
    success: true,
    data: filtered,
    meta: {
      total: filtered.length,
      filters: {
        readingLevelId: readingLevelId ?? undefined,
        targetSkillId: targetSkillId ?? undefined,
        status: status ?? undefined,
      },
    },
  });
}
