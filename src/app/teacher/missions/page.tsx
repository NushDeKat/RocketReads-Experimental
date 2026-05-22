"use client";

import { useState, useMemo } from "react";
import {
  BookText, Filter, Clock, CheckCircle2,
  Zap, Star, ChevronRight, Target, Users,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { missions, type MissionCategory } from "@/lib/mock-data/missions";
import { learners } from "@/lib/mock-data/learners";
import { getReadingLevelById } from "@/lib/mock-data/reading-levels";
import Link from "next/link";

/* ─── Intervention groups ──────────────────────────────────────── */

interface Group {
  id: string;
  name: string;
  accent: string;
  focusSkillIds: string[];
  recommendedMissionId: string;
  description: string;
}

const GROUPS: Group[] = [
  {
    id: "letter-sound",
    name: "Letter-Sound Support",
    accent: "#FF6B6B",
    focusSkillIds: [
      "skill-letter-sound-knowledge",
      "skill-phonemic-awareness",
      "skill-letter-recognition",
    ],
    recommendedMissionId: "mission-sound-letter-sounds",
    description: "Learners needing support with letter-sound connections",
  },
  {
    id: "blending",
    name: "Blending Builders",
    accent: "#FFC800",
    focusSkillIds: ["skill-blending", "skill-cvc-decoding", "skill-segmenting"],
    recommendedMissionId: "mission-sound-blend-words",
    description: "Learners who need to practise blending sounds into words",
  },
  {
    id: "fluency",
    name: "Fluency Flyers",
    accent: "#1CB0F6",
    focusSkillIds: ["skill-fluency", "skill-expression", "skill-sentence-reading"],
    recommendedMissionId: "mission-fluency-echo-read",
    description: "Learners who need support with reading pace and expression",
  },
  {
    id: "comprehension",
    name: "Comprehension Explorers",
    accent: "#7C5CFF",
    focusSkillIds: [
      "skill-inferential-comprehension",
      "skill-literal-comprehension",
      "skill-retelling",
      "skill-sequencing",
    ],
    recommendedMissionId: "mission-comp-literal-pip",
    description: "Learners who struggle to recall and interpret stories",
  },
];

function getGroupLearners(group: Group) {
  return learners.filter((l) =>
    l.skillGaps.some((gap) => group.focusSkillIds.includes(gap))
  );
}

/* ─── Skill → category map for filter tabs ─────────────────────── */

const CATEGORIES: ("all" | MissionCategory)[] = [
  "all",
  "Story Missions",
  "Sound Missions",
  "Word Missions",
  "Fluency Missions",
  "Comprehension Missions",
  "Bonus Challenges",
];

const LEVELS = [
  { value: "all",     label: "All Levels" },
  { value: "level-1", label: "Launchpad" },
  { value: "level-2", label: "Sound Station" },
  { value: "level-3", label: "Word Builder" },
  { value: "level-4", label: "Sentence City" },
  { value: "level-5", label: "Story Galaxy" },
  { value: "level-6", label: "Independence Orbit" },
];

const CATEGORY_COLOR: Record<string, string> = {
  "Story Missions":         "#1CB0F6",
  "Sound Missions":         "#FF6B6B",
  "Word Missions":          "#FFC800",
  "Fluency Missions":       "#7C5CFF",
  "Comprehension Missions": "#58CC02",
  "Bonus Challenges":       "#FF9F43",
};

/* ─── FilterTab ────────────────────────────────────────────────── */

function FilterTab({
  label,
  active,
  color,
  onClick,
}: {
  label: string;
  active: boolean;
  color?: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all hover:brightness-110"
      style={
        active
          ? {
              background: `${color ?? "#58CC02"}22`,
              color: color ?? "#58CC02",
              borderColor: color ?? "#58CC02",
            }
          : {
              background: "rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.45)",
              borderColor: "rgba(255,255,255,0.09)",
            }
      }
      aria-pressed={active}
    >
      {label}
    </button>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function TeacherMissionsPage() {
  const [categoryFilter, setCategoryFilter] = useState<"all" | MissionCategory>("all");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [justAssigned, setJustAssigned] = useState<string | null>(null);

  const selectedGroup = GROUPS.find((g) => g.id === selectedGroupId) ?? null;
  const selectedMission = missions.find((m) => m.id === selectedMissionId) ?? null;

  const filteredMissions = useMemo(() => {
    return missions.filter((m) => {
      const catMatch = categoryFilter === "all" || m.category === categoryFilter;
      const lvlMatch = levelFilter === "all" || m.readingLevelId === levelFilter;
      return catMatch && lvlMatch;
    });
  }, [categoryFilter, levelFilter]);

  const recommendedMissions = useMemo(() => {
    if (!selectedGroup) return [];
    return missions.filter((m) =>
      selectedGroup.focusSkillIds.includes(m.targetSkillId)
    );
  }, [selectedGroup]);

  function handleAssign() {
    if (!selectedGroupId || !selectedMissionId) return;
    setAssignments((prev) => ({ ...prev, [selectedGroupId]: selectedMissionId }));
    setJustAssigned(selectedGroupId);
    setTimeout(() => setJustAssigned(null), 2500);
  }

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="flex items-center gap-3 mb-2">
            <BookText size={26} strokeWidth={1.6} className="text-[#1CB0F6]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold text-white">Mission Assignment</h1>
              <p className="text-white/50 text-sm mt-0.5">
                Assign reading missions to intervention groups
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-3">
            <Link
              href="/teacher"
              className="text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              ← Overview
            </Link>
            <span className="text-white/20">|</span>
            <Link
              href="/teacher/groups"
              className="text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              View Groups →
            </Link>
          </div>
        </div>

        {/* ── How-to hint ─────────────────────────────────────── */}
        <div
          className="rounded-xl px-4 py-3 mb-6 flex items-center gap-3"
          style={{ background: "rgba(28,176,246,0.08)", border: "1px solid rgba(28,176,246,0.15)" }}
        >
          <Target size={14} className="text-[#1CB0F6] shrink-0" strokeWidth={2} aria-hidden="true" />
          <p className="text-white/55 text-xs leading-relaxed">
            <span className="text-white/75 font-semibold">How to assign:</span>
            {" "}Select a group on the right, then select a mission from the library, then click{" "}
            <span className="text-[#58CC02] font-semibold">Assign Mission</span>.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_320px] gap-6">

          {/* ── Left: Mission library ──────────────────────────── */}
          <div>
            {/* Category filter */}
            <div className="flex items-center gap-2 mb-3">
              <Filter size={13} className="text-white/30 shrink-0" strokeWidth={2} aria-hidden="true" />
              <p className="text-white/35 text-[11px] font-semibold uppercase tracking-wider">
                Filter by category
              </p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 mb-3" role="group" aria-label="Filter by category">
              {CATEGORIES.map((cat) => (
                <FilterTab
                  key={cat}
                  label={cat === "all" ? "All Missions" : cat}
                  active={categoryFilter === cat}
                  color={cat === "all" ? "#58CC02" : CATEGORY_COLOR[cat]}
                  onClick={() => setCategoryFilter(cat)}
                />
              ))}
            </div>

            {/* Level filter */}
            <div className="flex items-center gap-2 mb-3">
              <Filter size={13} className="text-white/30 shrink-0" strokeWidth={2} aria-hidden="true" />
              <p className="text-white/35 text-[11px] font-semibold uppercase tracking-wider">
                Filter by reading level
              </p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 mb-5" role="group" aria-label="Filter by reading level">
              {LEVELS.map((lvl) => (
                <FilterTab
                  key={lvl.value}
                  label={lvl.label}
                  active={levelFilter === lvl.value}
                  color="#7C5CFF"
                  onClick={() => setLevelFilter(lvl.value)}
                />
              ))}
            </div>

            {/* Recommended banner when group is selected */}
            {selectedGroup && recommendedMissions.length > 0 && (
              <div
                className="rounded-xl px-4 py-3 mb-4 flex items-center gap-2"
                style={{
                  background: `${selectedGroup.accent}12`,
                  border: `1px solid ${selectedGroup.accent}30`,
                  borderLeft: `3px solid ${selectedGroup.accent}`,
                }}
              >
                <Star size={13} style={{ color: selectedGroup.accent }} strokeWidth={2} aria-hidden="true" />
                <p className="text-xs" style={{ color: selectedGroup.accent }}>
                  <span className="font-semibold">{recommendedMissions.length} mission{recommendedMissions.length !== 1 ? "s" : ""}</span>{" "}
                  are recommended for{" "}
                  <span className="font-semibold">{selectedGroup.name}</span>
                  {" "}based on their skill gaps
                </p>
              </div>
            )}

            {/* Result count */}
            <p className="text-white/30 text-xs mb-3">
              {filteredMissions.length} mission{filteredMissions.length !== 1 ? "s" : ""} shown
            </p>

            {/* Mission cards */}
            <div className="space-y-2.5">
              {filteredMissions.map((mission) => {
                const isSelected = selectedMissionId === mission.id;
                const catColor = CATEGORY_COLOR[mission.category] ?? "#1CB0F6";
                const level = getReadingLevelById(mission.readingLevelId);
                const isRecommended =
                  selectedGroup?.focusSkillIds.includes(mission.targetSkillId) ?? false;

                return (
                  <GlassCard
                    key={mission.id}
                    selected={isSelected}
                    accent={isSelected ? catColor : undefined}
                    onClick={() =>
                      setSelectedMissionId((prev) =>
                        prev === mission.id ? null : mission.id
                      )
                    }
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <p className="text-white font-semibold text-sm">{mission.title}</p>
                          {isRecommended && (
                            <span
                              className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                              style={{
                                background: `${selectedGroup!.accent}22`,
                                color: selectedGroup!.accent,
                              }}
                            >
                              Recommended
                            </span>
                          )}
                        </div>
                        <p className="text-white/45 text-xs leading-relaxed line-clamp-2 mb-2">
                          {mission.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: `${catColor}18`, color: catColor }}
                          >
                            {mission.category}
                          </span>
                          {level && (
                            <span
                              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                              style={{
                                background: "rgba(255,255,255,0.06)",
                                color: "rgba(255,255,255,0.45)",
                              }}
                            >
                              {level.planetName}
                            </span>
                          )}
                          <span
                            className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full"
                            style={{
                              background: "rgba(255,255,255,0.06)",
                              color: "rgba(255,255,255,0.45)",
                            }}
                          >
                            <Clock size={9} strokeWidth={2} aria-hidden="true" />
                            {mission.estimatedMinutes} min
                          </span>
                        </div>
                      </div>
                      <div className="shrink-0 mt-0.5">
                        {isSelected ? (
                          <CheckCircle2
                            size={18}
                            style={{ color: catColor }}
                            strokeWidth={2}
                            aria-label="Selected"
                          />
                        ) : (
                          <ChevronRight
                            size={16}
                            className="text-white/20"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                  </GlassCard>
                );
              })}

              {filteredMissions.length === 0 && (
                <div
                  className="rounded-2xl p-8 text-center"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <p className="text-white/40 text-sm">No missions match these filters.</p>
                  <button
                    onClick={() => {
                      setCategoryFilter("all");
                      setLevelFilter("all");
                    }}
                    className="mt-3 text-[#1CB0F6] text-xs font-semibold hover:brightness-125"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ── Right: Groups + assign panel ──────────────────── */}
          <div className="flex flex-col gap-4">

            {/* Group selector */}
            <div>
              <p className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3">
                Select a group to assign
              </p>
              <div className="space-y-2.5">
                {GROUPS.map((group) => {
                  const gl = getGroupLearners(group);
                  const isSelected = selectedGroupId === group.id;
                  const assignedId = assignments[group.id];
                  const assignedMission = assignedId
                    ? missions.find((m) => m.id === assignedId)
                    : null;

                  return (
                    <GlassCard
                      key={group.id}
                      selected={isSelected}
                      accent={group.accent}
                      onClick={() =>
                        setSelectedGroupId((prev) =>
                          prev === group.id ? null : group.id
                        )
                      }
                    >
                      <div className="flex items-start gap-2">
                        <div
                          className="w-2.5 h-2.5 rounded-full shrink-0 mt-1"
                          style={{ background: group.accent }}
                          aria-hidden="true"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <p className="text-white text-sm font-semibold leading-tight">
                              {group.name}
                            </p>
                            {isSelected && (
                              <CheckCircle2
                                size={14}
                                style={{ color: group.accent }}
                                strokeWidth={2}
                                aria-label="Selected group"
                              />
                            )}
                          </div>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Users size={11} className="text-white/35" strokeWidth={2} aria-hidden="true" />
                            <p className="text-white/40 text-[11px]">
                              {gl.length} learner{gl.length !== 1 ? "s" : ""}
                            </p>
                          </div>
                          {assignedMission && (
                            <p
                              className="text-[10px] font-medium mt-1 truncate"
                              style={{ color: group.accent }}
                            >
                              Assigned: {assignedMission.title}
                            </p>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            </div>

            {/* Assign panel */}
            <div
              className="rounded-2xl p-4 sticky top-4"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.10)",
                backdropFilter: "blur(12px)",
              }}
            >
              <p className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3">
                Assignment
              </p>

              {/* Selected group summary */}
              <div
                className="rounded-xl p-3 mb-2"
                style={{
                  background: selectedGroup
                    ? `${selectedGroup.accent}12`
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${selectedGroup ? `${selectedGroup.accent}25` : "rgba(255,255,255,0.07)"}`,
                  minHeight: 50,
                }}
              >
                {selectedGroup ? (
                  <div>
                    <p className="text-[10px] text-white/35 uppercase tracking-wider">Group</p>
                    <p className="text-white text-sm font-semibold mt-0.5">{selectedGroup.name}</p>
                    <p className="text-white/40 text-[10px] mt-0.5">{selectedGroup.description}</p>
                  </div>
                ) : (
                  <p className="text-white/30 text-xs italic">No group selected</p>
                )}
              </div>

              {/* Arrow */}
              <div className="flex justify-center my-1">
                <ChevronRight
                  size={14}
                  className="text-white/20 rotate-90"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              {/* Selected mission summary */}
              <div
                className="rounded-xl p-3 mb-4"
                style={{
                  background: selectedMission
                    ? `${CATEGORY_COLOR[selectedMission.category] ?? "#1CB0F6"}12`
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${selectedMission ? `${CATEGORY_COLOR[selectedMission.category] ?? "#1CB0F6"}25` : "rgba(255,255,255,0.07)"}`,
                  minHeight: 50,
                }}
              >
                {selectedMission ? (
                  <div>
                    <p className="text-[10px] text-white/35 uppercase tracking-wider">Mission</p>
                    <p className="text-white text-sm font-semibold mt-0.5">{selectedMission.title}</p>
                    <p className="text-white/40 text-[10px] mt-0.5">
                      {selectedMission.estimatedMinutes} min · {selectedMission.category}
                    </p>
                  </div>
                ) : (
                  <p className="text-white/30 text-xs italic">No mission selected</p>
                )}
              </div>

              {/* Assign button */}
              <button
                onClick={handleAssign}
                disabled={!selectedGroupId || !selectedMissionId}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all"
                style={
                  selectedGroupId && selectedMissionId
                    ? justAssigned === selectedGroupId
                      ? { background: "rgba(88,204,2,0.2)", color: "#58CC02", border: "1px solid #58CC02" }
                      : { background: "rgba(28,176,246,0.2)", color: "#1CB0F6", border: "1px solid rgba(28,176,246,0.5)", cursor: "pointer" }
                    : { background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.08)", cursor: "not-allowed" }
                }
                aria-disabled={!selectedGroupId || !selectedMissionId}
              >
                {justAssigned === selectedGroupId ? (
                  <>
                    <CheckCircle2 size={14} strokeWidth={2.5} aria-hidden="true" />
                    Mission Assigned
                  </>
                ) : (
                  <>
                    <Zap size={14} strokeWidth={2} aria-hidden="true" />
                    Assign Mission
                  </>
                )}
              </button>

              {(!selectedGroupId || !selectedMissionId) && (
                <p className="text-white/25 text-[10px] text-center mt-2">
                  {!selectedGroupId && !selectedMissionId
                    ? "Select a group and a mission above"
                    : !selectedGroupId
                    ? "Select a group to continue"
                    : "Select a mission from the library"}
                </p>
              )}
            </div>

            {/* Recommended missions for selected group */}
            {selectedGroup && recommendedMissions.length > 0 && (
              <div>
                <p className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-2">
                  Recommended for {selectedGroup.name}
                </p>
                <div className="space-y-2">
                  {recommendedMissions.slice(0, 4).map((m) => {
                    const catColor = CATEGORY_COLOR[m.category] ?? "#1CB0F6";
                    return (
                      <button
                        key={m.id}
                        onClick={() => setSelectedMissionId(m.id)}
                        className="w-full text-left rounded-xl px-3 py-2.5 transition-all hover:brightness-110"
                        style={{
                          background:
                            selectedMissionId === m.id
                              ? `${catColor}20`
                              : "rgba(255,255,255,0.04)",
                          border: `1px solid ${selectedMissionId === m.id ? catColor : "rgba(255,255,255,0.08)"}`,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-white/80 text-xs font-medium truncate">{m.title}</p>
                          <span className="text-[10px] shrink-0" style={{ color: catColor }}>
                            {m.estimatedMinutes}m
                          </span>
                        </div>
                        <p className="text-white/35 text-[10px] mt-0.5">{m.category}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Assignments summary */}
            {Object.keys(assignments).length > 0 && (
              <div
                className="rounded-xl p-4"
                style={{ background: "rgba(88,204,2,0.07)", border: "1px solid rgba(88,204,2,0.15)" }}
              >
                <p className="text-[#58CC02] text-[11px] font-semibold uppercase tracking-wider mb-2">
                  Assigned this session
                </p>
                <div className="space-y-1.5">
                  {Object.entries(assignments).map(([groupId, missionId]) => {
                    const grp = GROUPS.find((g) => g.id === groupId);
                    const msn = missions.find((m) => m.id === missionId);
                    if (!grp || !msn) return null;
                    return (
                      <div key={groupId} className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ background: grp.accent }}
                          aria-hidden="true"
                        />
                        <p className="text-white/60 text-[11px] truncate">
                          <span className="text-white/80 font-medium">{grp.name}</span>
                          {" → "}
                          {msn.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
                <p className="text-white/25 text-[10px] mt-2 italic">
                  Real persistence — coming in a later build
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
