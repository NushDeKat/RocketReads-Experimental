"use client";

import { useState, useMemo } from "react";
import {
  GraduationCap, BookOpen, Plus, Edit2,
  Link2, ClipboardList, ChevronRight, CheckCircle2,
  Info, X, Layers,
} from "lucide-react";
import { DynamicIcon } from "@/components/icons";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { readingLevels } from "@/lib/mock-data/reading-levels";
import { readingSkills, getSkillsByLevel } from "@/lib/mock-data/skills";
import { stories } from "@/lib/mock-data/stories";
import NextLink from "next/link";

/* ─── Derived data ─────────────────────────────────────────────── */

// Stories per reading level
const storiesPerLevel: Record<string, number> = {};
stories.forEach((s) => {
  storiesPerLevel[s.readingLevelId] = (storiesPerLevel[s.readingLevelId] ?? 0) + 1;
});

// Stories per skill
const storiesPerSkill: Record<string, number> = {};
stories.forEach((s) => {
  storiesPerSkill[s.targetSkillId] = (storiesPerSkill[s.targetSkillId] ?? 0) + 1;
});

/* ─── Types ────────────────────────────────────────────────────── */

type SelectionKind = "level" | "skill";
interface Selection { kind: SelectionKind; id: string }

/* ─── ActionButton ─────────────────────────────────────────────── */

function ActionButton({
  Icon,
  label,
  color,
  onClick,
  fired,
}: {
  Icon: React.ElementType;
  label: string;
  color: string;
  onClick: () => void;
  fired: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all hover:brightness-110 active:scale-[0.97]"
      style={
        fired
          ? { background: `${color}22`, color, borderColor: color }
          : {
              background: "rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.55)",
              borderColor: "rgba(255,255,255,0.10)",
            }
      }
      aria-label={label}
    >
      {fired ? (
        <CheckCircle2 size={13} strokeWidth={2.5} aria-hidden="true" style={{ color }} />
      ) : (
        <Icon size={13} strokeWidth={2} aria-hidden="true" />
      )}
      {fired ? "Done" : label}
    </button>
  );
}

/* ─── Detail panel ─────────────────────────────────────────────── */

function DetailPanel({
  selection,
  onClose,
  firedActions,
  fireAction,
}: {
  selection: Selection;
  onClose: () => void;
  firedActions: Record<string, boolean>;
  fireAction: (key: string) => void;
}) {
  if (selection.kind === "level") {
    const level = readingLevels.find((l) => l.id === selection.id);
    if (!level) return null;
    const skills = getSkillsByLevel(level.id);
    const storyCount = storiesPerLevel[level.id] ?? 0;

    return (
      <div
        className="rounded-2xl border border-white/10 p-5 h-fit sticky top-4"
        style={{
          background: `linear-gradient(160deg, ${level.colourTheme}18 0%, rgba(255,255,255,0.05) 100%)`,
          backdropFilter: "blur(14px)",
        }}
      >
        {/* Panel header */}
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <DynamicIcon name={level.icon} size={22} strokeWidth={1.5} className="text-white/80 shrink-0" />
            <div>
              <p className="text-white font-bold text-sm leading-tight">{level.name}</p>
              <p className="text-white/40 text-[11px]">Reading Level</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/30 hover:text-white/60 transition-colors"
            aria-label="Close panel"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        {/* Description */}
        <p className="text-white/65 text-xs leading-relaxed mb-4">{level.description}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: "Skills", value: skills.length, color: level.colourTheme },
            { label: "Stories", value: storyCount, color: level.colourTheme },
            { label: "Order", value: `#${level.order}`, color: level.colourTheme },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="rounded-xl p-2.5 text-center"
              style={{ background: `${color}12`, border: `1px solid ${color}22` }}
            >
              <p className="text-sm font-bold" style={{ color }}>{value}</p>
              <p className="text-white/35 text-[10px]">{label}</p>
            </div>
          ))}
        </div>

        {/* Focus area */}
        <div
          className="rounded-xl p-3 mb-4"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="text-white/35 text-[10px] uppercase tracking-wider mb-1">Focus Area</p>
          <p className="text-white/75 text-xs">{level.focusArea}</p>
        </div>

        {/* Sample skills */}
        {level.sampleSkills.length > 0 && (
          <div className="mb-4">
            <p className="text-white/35 text-[10px] uppercase tracking-wider mb-2">Sample Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {level.sampleSkills.map((s) => (
                <span
                  key={s}
                  className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{
                    background: `${level.colourTheme}18`,
                    color: level.colourTheme,
                    border: `1px solid ${level.colourTheme}30`,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div
          className="pt-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="text-white/30 text-[10px] uppercase tracking-wider mb-2">Actions</p>
          <div className="flex flex-wrap gap-2">
            <ActionButton
              Icon={Edit2}
              label="Edit Level"
              color={level.colourTheme}
              onClick={() => fireAction(`edit-${level.id}`)}
              fired={!!firedActions[`edit-${level.id}`]}
            />
            <ActionButton
              Icon={Plus}
              label="Add Skill"
              color={level.colourTheme}
              onClick={() => fireAction(`add-skill-${level.id}`)}
              fired={!!firedActions[`add-skill-${level.id}`]}
            />
            <ActionButton
              Icon={Link2}
              label="Link Story"
              color={level.colourTheme}
              onClick={() => fireAction(`link-${level.id}`)}
              fired={!!firedActions[`link-${level.id}`]}
            />
            <ActionButton
              Icon={ClipboardList}
              label="Create Assessment"
              color={level.colourTheme}
              onClick={() => fireAction(`assess-${level.id}`)}
              fired={!!firedActions[`assess-${level.id}`]}
            />
          </div>
        </div>
      </div>
    );
  }

  // Skill detail
  const skill = readingSkills.find((s) => s.id === selection.id);
  if (!skill) return null;
  const level = readingLevels.find((l) => l.id === skill.readingLevelId);
  const accent = level?.colourTheme ?? "#1CB0F6";
  const storyCount = storiesPerSkill[skill.id] ?? 0;

  return (
    <div
      className="rounded-2xl border border-white/10 p-5 h-fit sticky top-4"
      style={{
        background: `linear-gradient(160deg, ${accent}18 0%, rgba(255,255,255,0.05) 100%)`,
        backdropFilter: "blur(14px)",
      }}
    >
      {/* Panel header */}
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="min-w-0">
          <p className="text-white font-bold text-sm leading-tight">{skill.name}</p>
          <p className="text-white/40 text-[11px] mt-0.5">
            {level?.name ?? skill.readingLevelId}
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-white/30 hover:text-white/60 transition-colors shrink-0"
          aria-label="Close panel"
        >
          <X size={16} strokeWidth={2} />
        </button>
      </div>

      {/* Description */}
      <p className="text-white/65 text-xs leading-relaxed mb-4">{skill.description}</p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {[
          { label: "Linked Stories", value: storyCount, color: accent },
          { label: "Level Order", value: `#${level?.order ?? "—"}`, color: accent },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="rounded-xl p-2.5 text-center"
            style={{ background: `${color}12`, border: `1px solid ${color}22` }}
          >
            <p className="text-sm font-bold" style={{ color }}>{value}</p>
            <p className="text-white/35 text-[10px]">{label}</p>
          </div>
        ))}
      </div>

      {/* Mastery indicator */}
      <div
        className="rounded-xl p-3 mb-3"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <p className="text-white/35 text-[10px] uppercase tracking-wider mb-1">Mastery Indicator</p>
        <p className="text-white/75 text-xs leading-relaxed">{skill.masteryIndicator}</p>
      </div>

      {/* Sample activity */}
      <div
        className="rounded-xl p-3 mb-4"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <p className="text-white/35 text-[10px] uppercase tracking-wider mb-1">Sample Activity</p>
        <p className="text-white/75 text-xs leading-relaxed">{skill.sampleActivity}</p>
      </div>

      {/* Learner label */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-[10px] font-medium text-white/35 uppercase tracking-wider">
          Learner label:
        </span>
        <span
          className="text-[11px] font-medium px-2 py-0.5 rounded-full"
          style={{ background: `${accent}18`, color: accent }}
        >
          {skill.learnerFriendlyLabel}
        </span>
      </div>

      {/* Actions */}
      <div
        className="pt-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
      >
        <p className="text-white/30 text-[10px] uppercase tracking-wider mb-2">Actions</p>
        <div className="flex flex-wrap gap-2">
          <ActionButton
            Icon={Edit2}
            label="Edit Skill"
            color={accent}
            onClick={() => fireAction(`edit-skill-${skill.id}`)}
            fired={!!firedActions[`edit-skill-${skill.id}`]}
          />
          <ActionButton
            Icon={Link2}
            label="Link Story"
            color={accent}
            onClick={() => fireAction(`link-skill-${skill.id}`)}
            fired={!!firedActions[`link-skill-${skill.id}`]}
          />
          <ActionButton
            Icon={ClipboardList}
            label="Create Assessment"
            color={accent}
            onClick={() => fireAction(`assess-skill-${skill.id}`)}
            fired={!!firedActions[`assess-skill-${skill.id}`]}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function AdminCurriculumPage() {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [expandedLevelId, setExpandedLevelId] = useState<string | null>("level-3");
  const [firedActions, setFiredActions] = useState<Record<string, boolean>>({});

  function fireAction(key: string) {
    setFiredActions((prev) => ({ ...prev, [key]: true }));
    setTimeout(
      () => setFiredActions((prev) => ({ ...prev, [key]: false })),
      2000
    );
  }

  function select(kind: SelectionKind, id: string) {
    setSelection((prev) =>
      prev?.kind === kind && prev.id === id ? null : { kind, id }
    );
  }

  const expandedSkills = useMemo(
    () => (expandedLevelId ? getSkillsByLevel(expandedLevelId) : []),
    [expandedLevelId]
  );

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap size={26} strokeWidth={1.6} className="text-[#7C5CFF]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold text-white">Curriculum Map</h1>
              <p className="text-white/50 text-sm mt-0.5">
                Reading levels · Skills taxonomy · Story alignment
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-3">
            <NextLink href="/admin" className="text-sm text-white/40 hover:text-white/70 transition-colors">← Admin</NextLink>
            <span className="text-white/20">|</span>
            <NextLink href="/admin/stories" className="text-sm text-white/40 hover:text-white/70 transition-colors">Stories →</NextLink>
          </div>
        </div>

        {/* ── Summary KPIs ────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7">
          {[
            { label: "Reading Levels", value: readingLevels.length, color: "#1CB0F6", Icon: Layers },
            { label: "Total Skills", value: readingSkills.length, color: "#7C5CFF", Icon: GraduationCap },
            { label: "Published Stories", value: stories.length, color: "#58CC02", Icon: BookOpen },
            { label: "Skills with Stories", value: Object.keys(storiesPerSkill).length, color: "#FFC800", Icon: Link2 },
          ].map(({ label, value, color, Icon }) => (
            <div
              key={label}
              className="rounded-2xl p-4 border"
              style={{
                background: `${color}12`,
                borderColor: `${color}28`,
                borderLeft: `3px solid ${color}`,
                backdropFilter: "blur(12px)",
              }}
            >
              <Icon size={14} style={{ color }} strokeWidth={1.8} className="mb-1.5" aria-hidden="true" />
              <p className="text-xl font-bold" style={{ color }}>{value}</p>
              <p className="text-white/45 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div className={`grid gap-6 ${selection ? "md:grid-cols-[1fr_340px]" : "grid-cols-1"}`}>

          {/* ── Left: level map + skills ─────────────────────── */}
          <div>

            {/* ── 1. Reading level map ────────────────────────── */}
            <section aria-labelledby="levels-heading" className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p
                  id="levels-heading"
                  className="text-white/35 text-[11px] font-semibold uppercase tracking-wider"
                >
                  Reading Level Map — Launchpad 0 to Planet 8
                </p>
                <button
                  className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7C5CFF] hover:brightness-125 transition-all"
                  onClick={() => fireAction("add-level")}
                  aria-label="Add reading level"
                >
                  {firedActions["add-level"] ? (
                    <CheckCircle2 size={12} strokeWidth={2.5} aria-hidden="true" />
                  ) : (
                    <Plus size={12} strokeWidth={2.5} aria-hidden="true" />
                  )}
                  Add Level
                </button>
              </div>

              <div className="space-y-2">
                {readingLevels.map((level) => {
                  const skillCount = getSkillsByLevel(level.id).length;
                  const storyCount = storiesPerLevel[level.id] ?? 0;
                  const isSelected = selection?.kind === "level" && selection.id === level.id;
                  const isExpanded = expandedLevelId === level.id;

                  return (
                    <div key={level.id}>
                      <GlassCard
                        accent={level.colourTheme}
                        selected={isSelected}
                        onClick={() => {
                          select("level", level.id);
                          setExpandedLevelId(isExpanded ? null : level.id);
                        }}
                        className="py-3"
                      >
                        <div className="flex items-center gap-3">
                          {/* Icon + name */}
                          <DynamicIcon name={level.icon} size={18} strokeWidth={1.5} className="text-white/70 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="text-white font-semibold text-sm">{level.name}</p>
                              <span
                                className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                                style={{
                                  background: level.unlocked
                                    ? "rgba(88,204,2,0.15)"
                                    : "rgba(255,255,255,0.08)",
                                  color: level.unlocked ? "#58CC02" : "rgba(255,255,255,0.35)",
                                }}
                              >
                                {level.unlocked ? "Active" : "Locked"}
                              </span>
                            </div>
                            <p className="text-white/45 text-xs mt-0.5 truncate">{level.focusArea}</p>
                          </div>

                          {/* Counts */}
                          <div className="shrink-0 flex items-center gap-3 text-right">
                            <div>
                              <p className="text-sm font-bold" style={{ color: level.colourTheme }}>
                                {skillCount}
                              </p>
                              <p className="text-white/30 text-[9px]">skills</p>
                            </div>
                            <div>
                              <p className="text-sm font-bold" style={{ color: level.colourTheme }}>
                                {storyCount}
                              </p>
                              <p className="text-white/30 text-[9px]">stories</p>
                            </div>
                            <ChevronRight
                              size={14}
                              className="text-white/20 transition-transform"
                              style={{ transform: isExpanded ? "rotate(90deg)" : "none" }}
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </GlassCard>

                      {/* ── 2. Skills for this level (inline expand) ── */}
                      {isExpanded && (
                        <div
                          className="ml-4 mt-1 mb-1 space-y-1.5 pl-3"
                          style={{ borderLeft: `2px solid ${level.colourTheme}40` }}
                        >
                          {getSkillsByLevel(level.id).map((skill) => {
                            const isSkillSelected =
                              selection?.kind === "skill" && selection.id === skill.id;
                            const skillStories = storiesPerSkill[skill.id] ?? 0;
                            return (
                              <GlassCard
                                key={skill.id}
                                accent={level.colourTheme}
                                selected={isSkillSelected}
                                onClick={() => select("skill", skill.id)}
                                className="py-2.5"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="flex-1 min-w-0">
                                    <p className="text-white/85 font-semibold text-xs">{skill.name}</p>
                                    <p className="text-white/40 text-[11px] mt-0.5 leading-relaxed line-clamp-2">
                                      {skill.description}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                                      <span
                                        className="text-[10px] px-1.5 py-0.5 rounded-full"
                                        style={{
                                          background: `${level.colourTheme}15`,
                                          color: level.colourTheme,
                                        }}
                                      >
                                        {skill.learnerFriendlyLabel}
                                      </span>
                                      {skillStories > 0 && (
                                        <span
                                          className="text-[10px] px-1.5 py-0.5 rounded-full flex items-center gap-1"
                                          style={{
                                            background: "rgba(88,204,2,0.12)",
                                            color: "#58CC02",
                                          }}
                                        >
                                          <BookOpen size={8} strokeWidth={2.5} aria-hidden="true" />
                                          {skillStories} {skillStories === 1 ? "story" : "stories"}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <div className="shrink-0 text-right">
                                    <Info
                                      size={13}
                                      className="text-white/20"
                                      strokeWidth={1.5}
                                      aria-hidden="true"
                                    />
                                  </div>
                                </div>
                              </GlassCard>
                            );
                          })}

                          {getSkillsByLevel(level.id).length === 0 && (
                            <div
                              className="rounded-xl px-3 py-2.5 text-center"
                              style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px dashed rgba(255,255,255,0.10)",
                              }}
                            >
                              <p className="text-white/30 text-xs">No skills linked to this level yet</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ── All skills reference table ───────────────────── */}
            {!selection && (
              <section aria-labelledby="all-skills-heading">
                <div className="flex items-center justify-between mb-3">
                  <p
                    id="all-skills-heading"
                    className="text-white/35 text-[11px] font-semibold uppercase tracking-wider"
                  >
                    All Skills — Full Taxonomy ({readingSkills.length})
                  </p>
                </div>
                <div
                  className="rounded-2xl border border-white/09 overflow-hidden"
                  style={{ backdropFilter: "blur(12px)" }}
                >
                  {readingSkills.map((skill, idx) => {
                    const level = readingLevels.find((l) => l.id === skill.readingLevelId);
                    return (
                      <button
                        key={skill.id}
                        onClick={() => select("skill", skill.id)}
                        className="w-full text-left px-4 py-3 flex items-center gap-3 transition-all hover:bg-white/[0.04]"
                        style={{
                          borderTop: idx === 0 ? "none" : "1px solid rgba(255,255,255,0.06)",
                          background: "rgba(255,255,255,0.04)",
                        }}
                      >
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ background: level?.colourTheme ?? "#888" }}
                          aria-hidden="true"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-white/80 text-xs font-medium">{skill.name}</p>
                          <p className="text-white/35 text-[10px] truncate">{skill.masteryIndicator}</p>
                        </div>
                        <div className="shrink-0 flex items-center gap-2">
                          <span
                            className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                            style={{
                              background: `${level?.colourTheme ?? "#888"}18`,
                              color: level?.colourTheme ?? "#888",
                            }}
                          >
                            {level?.planetName ?? level?.name ?? "—"}
                          </span>
                          <ChevronRight
                            size={12}
                            className="text-white/20"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* ── Right: detail panel ──────────────────────────── */}
          {selection && (
            <DetailPanel
              selection={selection}
              onClose={() => setSelection(null)}
              firedActions={firedActions}
              fireAction={fireAction}
            />
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
