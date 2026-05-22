/**
 * API Route: /api/missions
 *
 * GET — Returns mock missions with optional filters.
 *
 * Query params:
 *   id             — Return a single mission by ID
 *   daily          — If "true", return the daily mission only
 *   category       — Filter by mission category
 *   status         — Filter by status (locked, available, in-progress, completed)
 *   readingLevelId — Filter by reading level
 *   targetSkillId  — Filter by target skill
 *
 * TODO: Replace mock data with Supabase queries
 * TODO: Add assignment logic (assign mission to learner/group)
 * TODO: Add learner-specific recommendations (personalised mission feed)
 * TODO: Add pagination
 */

import { NextRequest, NextResponse } from "next/server";
import {
  missions,
  dailyMission,
  getMissionById,
  type MissionCategory,
  type MissionStatus,
} from "@/lib/mock-data/missions";

export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // ── Daily mission shortcut ──────────────────────────────────
  if (searchParams.get("daily") === "true") {
    return NextResponse.json({ success: true, data: dailyMission });
  }

  // ── Single mission by ID ────────────────────────────────────
  const id = searchParams.get("id");
  if (id) {
    const mission = getMissionById(id);
    if (!mission) {
      return NextResponse.json(
        { success: false, error: `Mission with id "${id}" not found.` },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: mission });
  }

  // ── Filtered list ───────────────────────────────────────────
  let filtered = [...missions];

  const category = searchParams.get("category");
  if (category) {
    filtered = filtered.filter((m) => m.category === (category as MissionCategory));
  }

  const status = searchParams.get("status");
  if (status) {
    filtered = filtered.filter((m) => m.status === (status as MissionStatus));
  }

  const readingLevelId = searchParams.get("readingLevelId");
  if (readingLevelId) {
    filtered = filtered.filter((m) => m.readingLevelId === readingLevelId);
  }

  const targetSkillId = searchParams.get("targetSkillId");
  if (targetSkillId) {
    filtered = filtered.filter((m) => m.targetSkillId === targetSkillId);
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    meta: {
      total: filtered.length,
      filters: {
        category: category ?? undefined,
        status: status ?? undefined,
        readingLevelId: readingLevelId ?? undefined,
        targetSkillId: targetSkillId ?? undefined,
      },
    },
  });
}
