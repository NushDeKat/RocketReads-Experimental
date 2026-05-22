"use client";

import { useState, useMemo } from "react";
import {
  BookOpen, Bot, User, ShieldCheck, ShieldAlert, ShieldOff,
  CheckCircle2, AlertCircle, Clock, FileText, X, Edit2,
  ThumbsUp, MessageSquare, ChevronRight, Search, Filter,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  stories,
  type Story,
  type StoryStatus,
  type SafetyStatus,
} from "@/lib/mock-data/stories";
import { readingLevels } from "@/lib/mock-data/reading-levels";
import { readingSkills } from "@/lib/mock-data/skills";
import NextLink from "next/link";

/* ─── Static mock review notes per story ──────────────────────── */

const reviewNotes: Record<string, string> = {
  "the-match-day":
    "Clean level-1 entry. CVC words are well-reinforced. Comprehension questions verified. Approved by content lead.",
  "my-street":
    "Sight word coverage is strong. SA context is age-appropriate. No changes required.",
  "the-phone":
    "Letter-sound focus is consistent. Modern context engages learners. Approved.",
  "lunchtime":
    "CVC pattern is well-structured. School setting is relatable for Grade 5. Approved.",
  "loadshedding":
    "Blending focus is well-paced. SA-specific theme is authentic. Comprehension Q3 checks inference — good.",
  "the-skateboard":
    "Segmenting cues embedded naturally. Persistence theme is positive. Approved.",
  "game-night":
    "Sight word density is appropriate for level 2. Vocabulary words are well-chosen. Approved.",
  "the-market":
    "Lovely SA cultural references (Gogo, vetkoek). Rhyming skill focus is clear. Approved.",
  "the-robot-dog":
    "Vocabulary complexity matches level 3. Humour is age-appropriate. No issues found.",
  "table-mountain-hike":
    "SA geography embedded well. Sentence reading flow is natural. Approved.",
  "the-science-fair":
    "STEM theme is engaging. Vocabulary words are level-appropriate. Approved.",
  "whale-watching":
    "Hermanus whale context is authentic. Comprehension questions cover literal and vocabulary types. Approved.",
  "power-cut-heroes":
    "Community theme is powerful. Fluency-level text with good paragraph structure. Approved.",
  "the-coding-club":
    "STEM focus aligns with curriculum interests. Literal comprehension questions are clear. Approved.",
  "surfing-at-muizenberg":
    "SA beach culture well-represented. Inference questions are thoughtful. Approved.",
  "the-night-market":
    "Cultural context (beaded keyrings, fairy lights) is rich. Literal comprehension is solid. Approved.",
  "the-drone-delivery":
    "Modern SA setting with strong inference questions. Vocabulary (bakkie, koeksisters) is authentic. Approved.",
  "shark-spotters":
    "Real SA programme referenced accurately. Expression skill focus is clear. Approved.",
  "the-township-mural":
    "Community arts theme is inspiring. Inference about impact is well-scaffolded. Approved.",
  "cross-country":
    "Growth mindset message is strong. Veld/dam SA references are natural. Approved.",
  "digital-detox":
    "Critical thinking theme is age-appropriate. Deeper vocabulary (detox, stoep). Approved.",
  "the-karoo-road-trip":
    "SA geography and fossils — excellent cross-curricular content. Retelling skill focus is clear. Approved.",
  "captain-of-the-team":
    "Leadership theme is mature but accessible. Critical thinking questions are well-pitched. Approved.",
  "the-time-capsule":
    "Time and history theme ties beautifully to SA context (loadshedding mention). Retelling skill focus confirmed. Approved.",
};

/* ─── Status config ────────────────────────────────────────────── */

const STATUS_CONFIG: Record<
  StoryStatus,
  { label: string; color: string; Icon: React.ElementType }
> = {
  approved: { label: "Approved", color: "#58CC02", Icon: CheckCircle2 },
  "in-review": { label: "In Review", color: "#FFC800", Icon: Clock },
  draft: { label: "Draft", color: "#667085", Icon: FileText },
  "needs-changes": { label: "Needs Changes", color: "#FF6B6B", Icon: AlertCircle },
};

const SAFETY_CONFIG: Record<
  SafetyStatus,
  { label: string; color: string; Icon: React.ElementType }
> = {
  approved: { label: "Safe", color: "#58CC02", Icon: ShieldCheck },
  pending: { label: "Pending", color: "#FFC800", Icon: ShieldAlert },
  flagged: { label: "Flagged", color: "#FF6B6B", Icon: ShieldOff },
};

type FilterKey = "all" | StoryStatus;

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "draft", label: "Draft" },
  { key: "in-review", label: "In Review" },
  { key: "approved", label: "Approved" },
  { key: "needs-changes", label: "Needs Changes" },
];

/* ─── ActionButton ─────────────────────────────────────────────── */

function ActionButton({
  Icon,
  label,
  color,
  onClick,
  fired,
  disabled,
}: {
  Icon: React.ElementType;
  label: string;
  color: string;
  onClick: () => void;
  fired: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all hover:brightness-110 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed"
      style={
        fired
          ? { background: `${color}22`, color, borderColor: color }
          : {
              background: "rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.55)",
              borderColor: "rgba(255,255,255,0.10)",
            }
      }
    >
      {fired ? (
        <CheckCircle2 size={12} strokeWidth={2.5} aria-hidden="true" style={{ color }} />
      ) : (
        <Icon size={12} strokeWidth={2} aria-hidden="true" />
      )}
      {fired ? "Done" : label}
    </button>
  );
}

/* ─── Detail panel ─────────────────────────────────────────────── */

function StoryDetailPanel({
  story,
  onClose,
  firedActions,
  fireAction,
}: {
  story: Story;
  onClose: () => void;
  firedActions: Record<string, boolean>;
  fireAction: (key: string) => void;
}) {
  const level = readingLevels.find((l) => l.id === story.readingLevelId);
  const skill = readingSkills.find((s) => s.id === story.targetSkillId);
  const accent = level?.colourTheme ?? "#1CB0F6";
  const statusCfg = STATUS_CONFIG[story.status];
  const safetyCfg = SAFETY_CONFIG[story.safetyStatus];
  const notes = reviewNotes[story.id] ?? "No review notes yet.";

  const [activeTab, setActiveTab] = useState<"text" | "vocab" | "questions" | "review">(
    "text"
  );

  const tabs: { key: typeof activeTab; label: string }[] = [
    { key: "text", label: "Story Text" },
    { key: "vocab", label: `Vocab (${story.vocabularyWords.length})` },
    { key: "questions", label: `Questions (${story.comprehensionQuestions.length})` },
    { key: "review", label: "Review" },
  ];

  return (
    <div
      className="rounded-2xl border border-white/10 flex flex-col"
      style={{
        background: `linear-gradient(160deg, ${accent}12 0%, rgba(255,255,255,0.04) 100%)`,
        backdropFilter: "blur(14px)",
        minHeight: 0,
      }}
    >
      {/* Panel header */}
      <div
        className="flex items-start justify-between gap-3 p-5"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <p className="text-white font-bold text-base leading-tight">{story.title}</p>
            <span className="text-xl">{story.illustrationPlaceholder}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {/* Reading level */}
            <span
              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{ background: `${accent}18`, color: accent }}
            >
              {level?.name ?? story.readingLevelId}
            </span>
            {/* Status */}
            <span
              className="flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{
                background: `${statusCfg.color}15`,
                color: statusCfg.color,
              }}
            >
              <statusCfg.Icon size={9} strokeWidth={2.5} aria-hidden="true" />
              {statusCfg.label}
            </span>
            {/* Safety */}
            <span
              className="flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{
                background: `${safetyCfg.color}15`,
                color: safetyCfg.color,
              }}
            >
              <safetyCfg.Icon size={9} strokeWidth={2.5} aria-hidden="true" />
              {safetyCfg.label}
            </span>
            {/* Creator */}
            <span
              className="flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{
                background: story.createdByAi ? "rgba(124,92,255,0.15)" : "rgba(255,255,255,0.08)",
                color: story.createdByAi ? "#7C5CFF" : "rgba(255,255,255,0.45)",
              }}
            >
              {story.createdByAi ? (
                <Bot size={9} strokeWidth={2.5} aria-hidden="true" />
              ) : (
                <User size={9} strokeWidth={2.5} aria-hidden="true" />
              )}
              {story.createdByAi ? "AI" : "Human"}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-white/30 hover:text-white/60 transition-colors shrink-0"
          aria-label="Close panel"
        >
          <X size={16} strokeWidth={2} />
        </button>
      </div>

      {/* Tab bar */}
      <div
        className="flex gap-0 px-5 pt-3 pb-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        {tabs.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className="px-3 pb-2.5 text-xs font-semibold transition-all whitespace-nowrap"
            style={{
              color: activeTab === key ? accent : "rgba(255,255,255,0.35)",
              borderBottom: activeTab === key ? `2px solid ${accent}` : "2px solid transparent",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-3">

        {/* Story text */}
        {activeTab === "text" && (
          <>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={13} className="text-white/30" strokeWidth={1.8} aria-hidden="true" />
              <p className="text-white/30 text-[10px] uppercase tracking-wider">
                {story.sections.length} sections · {story.wordCount} words · ~{story.estimatedMinutes} min
              </p>
            </div>
            {story.sections.map((section, i) => (
              <div
                key={i}
                className="rounded-xl px-4 py-3 text-white/75 text-sm leading-relaxed"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <span className="text-white/20 text-[10px] font-mono mr-2">{i + 1}</span>
                {section}
              </div>
            ))}
          </>
        )}

        {/* Vocabulary */}
        {activeTab === "vocab" && (
          <>
            {story.vocabularyWords.length === 0 ? (
              <p className="text-white/30 text-xs text-center py-6">No vocabulary words.</p>
            ) : (
              story.vocabularyWords.map((v, i) => (
                <div
                  key={i}
                  className="rounded-xl p-3"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <p className="text-white font-bold text-sm">{v.word}</p>
                    <p className="text-white/35 text-[10px] font-mono">{v.soundHint}</p>
                  </div>
                  <p className="text-white/60 text-xs leading-relaxed">{v.definition}</p>
                </div>
              ))
            )}
          </>
        )}

        {/* Comprehension questions */}
        {activeTab === "questions" && (
          <>
            {story.comprehensionQuestions.map((q, i) => (
              <div
                key={q.id}
                className="rounded-xl p-3"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-start gap-2 mb-2">
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5"
                    style={{ background: `${accent}20`, color: accent }}
                  >
                    Q{i + 1}
                  </span>
                  <p className="text-white/80 text-xs font-medium leading-snug">{q.question}</p>
                </div>
                <div className="space-y-1 ml-7">
                  {q.options.map((opt, oi) => (
                    <div
                      key={oi}
                      className="flex items-center gap-2 text-xs rounded px-2 py-1"
                      style={
                        oi === q.correctAnswer
                          ? { background: "rgba(88,204,2,0.10)", color: "#58CC02" }
                          : { color: "rgba(255,255,255,0.40)" }
                      }
                    >
                      <span className="font-mono text-[10px]">{String.fromCharCode(65 + oi)}.</span>
                      {opt}
                      {oi === q.correctAnswer && (
                        <CheckCircle2 size={10} strokeWidth={2.5} className="ml-auto shrink-0" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-2 ml-7">
                  <p
                    className="text-[10px] px-2 py-1 rounded"
                    style={{ background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.35)" }}
                  >
                    {q.explanation}
                  </p>
                </div>
                <p
                  className="text-[10px] mt-1.5 ml-7 uppercase tracking-wider"
                  style={{ color: accent, opacity: 0.6 }}
                >
                  {q.type}
                </p>
              </div>
            ))}
          </>
        )}

        {/* Review tab */}
        {activeTab === "review" && (
          <>
            {/* Linked skill */}
            {skill && (
              <div
                className="rounded-xl p-3"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p className="text-white/30 text-[10px] uppercase tracking-wider mb-1">Linked Skill</p>
                <p className="text-white/80 text-xs font-semibold">{skill.name}</p>
                <p className="text-white/40 text-[11px] mt-0.5 leading-relaxed">{skill.description}</p>
              </div>
            )}

            {/* Review notes */}
            <div
              className="rounded-xl p-3"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <p className="text-white/30 text-[10px] uppercase tracking-wider mb-2">Review Notes</p>
              <p className="text-white/65 text-xs leading-relaxed">{notes}</p>
            </div>

            {/* Metadata */}
            <div
              className="rounded-xl p-3"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <p className="text-white/30 text-[10px] uppercase tracking-wider mb-2">Metadata</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {[
                  ["Word count", story.wordCount.toString()],
                  ["Est. minutes", `~${story.estimatedMinutes} min`],
                  ["Sections", story.sections.length.toString()],
                  ["Vocab words", story.vocabularyWords.length.toString()],
                  ["Questions", story.comprehensionQuestions.length.toString()],
                  ["Created by", story.createdByAi ? "AI" : "Human"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="text-white/30 text-[10px]">{k}</span>
                    <span className="text-white/65 text-[10px] font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div>
              <p className="text-white/25 text-[10px] uppercase tracking-wider mb-2">Actions</p>
              <div className="flex flex-wrap gap-2">
                <ActionButton
                  Icon={ThumbsUp}
                  label="Approve"
                  color="#58CC02"
                  onClick={() => fireAction(`approve-${story.id}`)}
                  fired={!!firedActions[`approve-${story.id}`]}
                />
                <ActionButton
                  Icon={MessageSquare}
                  label="Request Changes"
                  color="#FFC800"
                  onClick={() => fireAction(`changes-${story.id}`)}
                  fired={!!firedActions[`changes-${story.id}`]}
                />
                <ActionButton
                  Icon={X}
                  label="Reject"
                  color="#FF6B6B"
                  onClick={() => fireAction(`reject-${story.id}`)}
                  fired={!!firedActions[`reject-${story.id}`]}
                />
                <ActionButton
                  Icon={Edit2}
                  label="Edit Story"
                  color="#1CB0F6"
                  onClick={() => fireAction(`edit-${story.id}`)}
                  fired={!!firedActions[`edit-${story.id}`]}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ─── Story row ────────────────────────────────────────────────── */

function StoryRow({
  story,
  isSelected,
  onSelect,
}: {
  story: Story;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const level = readingLevels.find((l) => l.id === story.readingLevelId);
  const skill = readingSkills.find((s) => s.id === story.targetSkillId);
  const accent = level?.colourTheme ?? "#888";
  const statusCfg = STATUS_CONFIG[story.status];
  const safetyCfg = SAFETY_CONFIG[story.safetyStatus];

  return (
    <button
      onClick={onSelect}
      className="w-full text-left px-4 py-3 flex items-center gap-3 transition-all hover:bg-white/[0.05] group"
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        background: isSelected ? "rgba(255,255,255,0.08)" : undefined,
        borderLeft: isSelected ? `3px solid ${accent}` : "3px solid transparent",
      }}
    >
      {/* Illustration */}
      <span className="text-xl shrink-0 w-8 text-center">{story.illustrationPlaceholder}</span>

      {/* Title + creator */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-white/85 text-sm font-semibold leading-tight truncate">
            {story.title}
          </p>
          <span
            className="shrink-0 flex items-center gap-0.5 text-[9px] font-medium px-1.5 py-0.5 rounded-full"
            style={{
              background: story.createdByAi
                ? "rgba(124,92,255,0.15)"
                : "rgba(255,255,255,0.06)",
              color: story.createdByAi ? "#7C5CFF" : "rgba(255,255,255,0.35)",
            }}
          >
            {story.createdByAi ? (
              <Bot size={8} strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <User size={8} strokeWidth={2.5} aria-hidden="true" />
            )}
            {story.createdByAi ? "AI" : "Human"}
          </span>
        </div>
        <p className="text-white/35 text-[10px] mt-0.5 truncate">
          {level?.name ?? story.readingLevelId}
          {skill ? ` · ${skill.name}` : ""}
        </p>
      </div>

      {/* Word count */}
      <div className="shrink-0 text-right hidden sm:block min-w-[40px]">
        <p className="text-white/55 text-xs font-mono">{story.wordCount}</p>
        <p className="text-white/25 text-[9px]">words</p>
      </div>

      {/* Status */}
      <span
        className="shrink-0 flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap"
        style={{
          background: `${statusCfg.color}18`,
          color: statusCfg.color,
        }}
      >
        <statusCfg.Icon size={9} strokeWidth={2.5} aria-hidden="true" />
        {statusCfg.label}
      </span>

      {/* Safety */}
      <span
        className="shrink-0 hidden md:flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
        style={{
          background: `${safetyCfg.color}12`,
          color: safetyCfg.color,
        }}
        aria-label={`Safety: ${safetyCfg.label}`}
      >
        <safetyCfg.Icon size={9} strokeWidth={2.5} aria-hidden="true" />
        {safetyCfg.label}
      </span>

      <ChevronRight
        size={13}
        className="text-white/20 group-hover:text-white/40 transition-colors shrink-0"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </button>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function AdminStoriesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [firedActions, setFiredActions] = useState<Record<string, boolean>>({});

  function fireAction(key: string) {
    setFiredActions((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => setFiredActions((prev) => ({ ...prev, [key]: false })), 2000);
  }

  // Count per status
  const statusCounts = useMemo(() => {
    const counts: Record<FilterKey, number> = {
      all: stories.length,
      draft: 0,
      "in-review": 0,
      approved: 0,
      "needs-changes": 0,
    };
    stories.forEach((s) => {
      counts[s.status] = (counts[s.status] ?? 0) + 1;
    });
    return counts;
  }, []);

  // Filtered list
  const filteredStories = useMemo(() => {
    return stories.filter((s) => {
      const matchesFilter = activeFilter === "all" || s.status === activeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.readingLevelId.includes(q) ||
        s.targetSkillId.includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const selectedStory = selectedId
    ? stories.find((s) => s.id === selectedId) ?? null
    : null;

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* ── Header ─────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen size={26} strokeWidth={1.6} className="text-[#1CB0F6]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold text-white">Story Library</h1>
              <p className="text-white/50 text-sm mt-0.5">
                Review · Approve · Manage content pipeline
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-3">
            <NextLink href="/admin" className="text-sm text-white/40 hover:text-white/70 transition-colors">← Admin</NextLink>
            <span className="text-white/20">|</span>
            <NextLink href="/admin/ai-review" className="text-sm text-white/40 hover:text-white/70 transition-colors">AI Review →</NextLink>
          </div>
        </div>

        {/* ── KPI row ─────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7">
          {[
            { label: "Total Stories", value: stories.length, color: "#1CB0F6" },
            { label: "Approved", value: statusCounts.approved, color: "#58CC02" },
            { label: "In Review", value: statusCounts["in-review"], color: "#FFC800" },
            { label: "Needs Changes", value: statusCounts["needs-changes"] + statusCounts.draft, color: "#FF6B6B" },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="rounded-2xl p-4 border"
              style={{
                background: `${color}10`,
                borderColor: `${color}25`,
                borderLeft: `3px solid ${color}`,
                backdropFilter: "blur(12px)",
              }}
            >
              <p className="text-xl font-bold" style={{ color }}>{value}</p>
              <p className="text-white/45 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* ── Main layout ─────────────────────────────────────── */}
        <div className={`grid gap-5 ${selectedStory ? "md:grid-cols-[1fr_420px]" : "grid-cols-1"}`}>

          {/* ── Left: filter + story list ──────────────────────── */}
          <div>

            {/* Filters + search row */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">

              {/* Filter tabs */}
              <div
                className="flex gap-0 p-0.5 rounded-xl overflow-x-auto"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                role="tablist"
                aria-label="Filter stories by status"
              >
                {FILTER_TABS.map(({ key, label }) => {
                  const isActive = activeFilter === key;
                  const count = statusCounts[key];
                  return (
                    <button
                      key={key}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(key)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all"
                      style={
                        isActive
                          ? {
                              background: "rgba(255,255,255,0.12)",
                              color: "white",
                              boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
                            }
                          : { color: "rgba(255,255,255,0.40)" }
                      }
                    >
                      <Filter size={10} strokeWidth={2.5} aria-hidden="true" />
                      {label}
                      <span
                        className="text-[9px] px-1 rounded-full font-mono"
                        style={{
                          background: isActive ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.07)",
                          color: isActive ? "white" : "rgba(255,255,255,0.35)",
                        }}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search */}
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl flex-1 sm:max-w-56"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <Search size={13} className="text-white/30 shrink-0" strokeWidth={2} aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search stories…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-xs text-white placeholder-white/25 outline-none w-full"
                  aria-label="Search stories"
                />
              </div>
            </div>

            {/* Story list */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Column headers */}
              <div
                className="px-4 py-2.5 flex items-center gap-3"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.03)" }}
              >
                <div className="w-8 shrink-0" />
                <p className="flex-1 text-[10px] font-semibold text-white/30 uppercase tracking-wider">
                  Title
                </p>
                <p className="hidden sm:block min-w-[40px] text-right text-[10px] font-semibold text-white/30 uppercase tracking-wider shrink-0">
                  Words
                </p>
                <p className="text-[10px] font-semibold text-white/30 uppercase tracking-wider shrink-0 w-28 text-center">
                  Status
                </p>
                <p className="hidden md:block text-[10px] font-semibold text-white/30 uppercase tracking-wider shrink-0 w-16 text-center">
                  Safety
                </p>
                <div className="w-4 shrink-0" />
              </div>

              {filteredStories.length === 0 ? (
                <div className="py-12 text-center">
                  <BookOpen size={32} className="mx-auto text-white/15 mb-3" strokeWidth={1.2} aria-hidden="true" />
                  <p className="text-white/30 text-sm">No stories match this filter.</p>
                </div>
              ) : (
                filteredStories.map((story) => (
                  <StoryRow
                    key={story.id}
                    story={story}
                    isSelected={selectedId === story.id}
                    onSelect={() =>
                      setSelectedId((prev) => (prev === story.id ? null : story.id))
                    }
                  />
                ))
              )}
            </div>

            {filteredStories.length > 0 && (
              <p className="text-white/25 text-[10px] mt-2 ml-1">
                {filteredStories.length} of {stories.length} stories
              </p>
            )}
          </div>

          {/* ── Right: detail panel ──────────────────────────── */}
          {selectedStory && (
            <StoryDetailPanel
              story={selectedStory}
              onClose={() => setSelectedId(null)}
              firedActions={firedActions}
              fireAction={fireAction}
            />
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
