"use client";

import { useState, useMemo } from "react";
import {
  Users, Search, ChevronRight, X,
  BookOpen, Clock, Zap, Brain,
  CheckCircle2, AlertCircle, Target, TrendingUp,
  Activity,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { learners, getLearnersNeedingSupport, type Learner } from "@/lib/mock-data/learners";
import { getReadingLevelById } from "@/lib/mock-data/reading-levels";
import { getMissionById } from "@/lib/mock-data/missions";
import Link from "next/link";

/* ─── Constants ────────────────────────────────────────────────── */

const SKILL_LABEL: Record<string, string> = {
  "skill-print-awareness":           "Print Awareness",
  "skill-letter-recognition":        "Letter Recognition",
  "skill-letter-sound-knowledge":    "Letter Sounds",
  "skill-phonemic-awareness":        "Phonics",
  "skill-rhyming":                   "Rhyming",
  "skill-segmenting":                "Segmenting",
  "skill-blending":                  "Blending",
  "skill-cvc-decoding":              "CVC Words",
  "skill-sight-words":               "Sight Words",
  "skill-vocabulary":                "Vocabulary",
  "skill-sentence-reading":          "Sentences",
  "skill-fluency":                   "Fluency",
  "skill-expression":                "Expression",
  "skill-literal-comprehension":     "Comprehension",
  "skill-inferential-comprehension": "Inferencing",
  "skill-sequencing":                "Sequencing",
  "skill-retelling":                 "Retelling",
  "skill-written-response":          "Writing",
};

const STATUS_STYLE: Record<string, { bg: string; color: string; label: string }> = {
  active:          { bg: "rgba(88,204,2,0.15)",   color: "#58CC02", label: "Active"        },
  inactive:        { bg: "rgba(255,107,107,0.15)", color: "#FF6B6B", label: "Not Active"    },
  "needs-support": { bg: "rgba(255,200,0,0.15)",   color: "#FFC800", label: "Needs Support" },
};

const RECOMMENDED_ACTION: Record<string, string> = {
  active:          "Keep momentum — assign next mission",
  inactive:        "Send re-engagement prompt to parent",
  "needs-support": "Schedule small-group support session",
};

type FilterKey = "all" | "needs-support" | "active" | "high-progress" | "inactive";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all",            label: "All"            },
  { key: "needs-support",  label: "Needs Support"  },
  { key: "active",         label: "Active This Week"},
  { key: "high-progress",  label: "High Progress"  },
  { key: "inactive",       label: "Not Active"     },
];

/* ─── ScorePill ────────────────────────────────────────────────── */

function ScorePill({ value, label, colour }: { value: number; label: string; colour: string }) {
  return (
    <div className="text-center min-w-[56px]">
      <p className="font-bold text-sm" style={{ color: colour }}>{value}%</p>
      <p className="text-white/40 text-[10px] mt-0.5">{label}</p>
    </div>
  );
}

/* ─── MiniBar ──────────────────────────────────────────────────── */

function MiniBar({ value, colour }: { value: number; colour: string }) {
  return (
    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)", width: 56 }}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${value}%`, background: colour }}
      />
    </div>
  );
}

/* ─── AvatarCircle ─────────────────────────────────────────────── */

function AvatarCircle({ name, size = 40 }: { name: string; size?: number }) {
  const COLOURS = ["#1CB0F6", "#58CC02", "#7C5CFF", "#FFC800", "#FF9500", "#FF6B6B"];
  const idx = name.charCodeAt(0) % COLOURS.length;
  return (
    <div
      className="rounded-full flex items-center justify-center font-bold text-white shrink-0"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${COLOURS[idx]}55 0%, ${COLOURS[idx]}22 100%)`,
        border: `2px solid ${COLOURS[idx]}44`,
        fontSize: size * 0.4,
      }}
    >
      {name[0].toUpperCase()}
    </div>
  );
}

/* ─── formatLastActive ─────────────────────────────────────────── */

function formatLastActive(iso: string): string {
  const d = new Date(iso);
  const now = new Date("2026-05-06");
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86_400_000);
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7)   return `${diffDays} days ago`;
  if (diffDays < 14)  return "1 week ago";
  return `${Math.floor(diffDays / 7)} weeks ago`;
}

/* ─── LearnerDetailPanel ───────────────────────────────────────── */

function LearnerDetailPanel({
  learner,
  onClose,
}: {
  learner: Learner;
  onClose: () => void;
}) {
  const level   = getReadingLevelById(learner.currentReadingLevelId);
  const mission = getMissionById(learner.recommendedMissionId);
  const statusStyle = STATUS_STYLE[learner.status];

  const MOCK_RECENT = [
    { title: "The Moon Cat",    date: "4 May",  fluency: learner.fluencyScore,                             comprehension: learner.comprehensionScore              },
    { title: "Hop, Dog, Hop!",  date: "2 May",  fluency: Math.max(20, learner.fluencyScore - 5),           comprehension: Math.max(20, learner.comprehensionScore - 8)  },
    { title: "The Fat Cat",     date: "30 Apr", fluency: Math.max(20, learner.fluencyScore - 10),          comprehension: Math.max(20, learner.comprehensionScore - 12) },
  ].slice(0, Math.min(3, learner.storiesCompleted));

  return (
    <div role="dialog" aria-modal="true" aria-label="Learner details" className="fixed inset-0 z-50 flex" onClick={onClose}>
      {/* Backdrop */}
      <div className="flex-1" style={{ background: "rgba(8,11,34,0.6)", backdropFilter: "blur(4px)" }} />

      {/* Slide-in panel */}
      <div
        className="w-full max-w-md overflow-y-auto flex flex-col"
        style={{
          background: "linear-gradient(160deg, #0D1340 0%, #0A1228 100%)",
          borderLeft: "1px solid rgba(255,255,255,0.10)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Panel header */}
        <div className="flex items-center gap-4 p-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <AvatarCircle name={learner.name} size={52} />
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-xl">{learner.name}</p>
            <p className="text-white/50 text-sm">{level?.planetName ?? learner.currentReadingLevelId} · {learner.grade}</p>
            <span
              className="inline-block mt-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{ background: statusStyle.bg, color: statusStyle.color }}
            >
              {statusStyle.label}
            </span>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-white/40 hover:text-white/70 hover:bg-white/10 transition-colors"
            aria-label="Close panel"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Score grid */}
        <div
          className="grid grid-cols-3 mx-6 mt-5 rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.08)" }}
        >
          {[
            { label: "Fluency",       value: learner.fluencyScore,       colour: "#58CC02" },
            { label: "Comprehension", value: learner.comprehensionScore, colour: "#7C5CFF" },
            { label: "Accuracy",      value: learner.accuracyPercentage, colour: "#1CB0F6" },
          ].map((s, i) => (
            <div
              key={s.label}
              className="py-4 text-center"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRight: i < 2 ? "1px solid rgba(255,255,255,0.08)" : undefined,
              }}
            >
              <p className="text-xl font-bold" style={{ color: s.colour }}>{s.value}%</p>
              <p className="text-white/45 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Activity row */}
        <div className="grid grid-cols-3 gap-3 px-6 mt-4">
          {[
            { icon: <Clock size={14} />,    value: `${learner.readingMinutesThisWeek} min`, label: "This Week", colour: "#1CB0F6" },
            { icon: <BookOpen size={14} />, value: learner.storiesCompleted,                label: "Stories",   colour: "#58CC02" },
            { icon: <Activity size={14} />, value: `${learner.streakDays}d`,               label: "Streak",    colour: "#FFC800" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: `${s.colour}15`, border: `1px solid ${s.colour}30` }}>
              <span style={{ color: s.colour }}>{s.icon}</span>
              <p className="text-white font-bold text-sm mt-1">{s.value}</p>
              <p className="text-white/40 text-[10px]">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 px-6 pb-8 mt-5">

          {/* Strengths */}
          <div>
            <p className="text-[#58CC02] text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <CheckCircle2 size={12} strokeWidth={2.5} aria-hidden="true" /> Strengths
            </p>
            <div className="flex flex-wrap gap-2">
              {learner.strengths.length > 0
                ? learner.strengths.map((s) => (
                    <span key={s} className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{ background: "rgba(88,204,2,0.15)", color: "#58CC02", border: "1px solid rgba(88,204,2,0.25)" }}>
                      {SKILL_LABEL[s] ?? s}
                    </span>
                  ))
                : <p className="text-white/40 text-xs italic">No strengths recorded yet</p>
              }
            </div>
          </div>

          {/* Support areas */}
          <div>
            <p className="text-[#FFC800] text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <AlertCircle size={12} strokeWidth={2.5} aria-hidden="true" /> Support Areas
            </p>
            <div className="flex flex-wrap gap-2">
              {learner.skillGaps.length > 0
                ? learner.skillGaps.map((s) => (
                    <span key={s} className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{ background: "rgba(255,200,0,0.12)", color: "#FFC800", border: "1px solid rgba(255,200,0,0.25)" }}>
                      {SKILL_LABEL[s] ?? s}
                    </span>
                  ))
                : <p className="text-white/40 text-xs italic">No gaps identified</p>
              }
            </div>
          </div>

          {/* Recent stories */}
          {MOCK_RECENT.length > 0 && (
            <div>
              <p className="text-[#1CB0F6] text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <BookOpen size={12} strokeWidth={2.5} aria-hidden="true" /> Recent Stories
              </p>
              <div className="flex flex-col gap-2">
                {MOCK_RECENT.map((story) => (
                  <div key={story.title} className="rounded-xl px-4 py-3 flex items-center gap-3"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <BookOpen size={16} className="text-white/30 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{story.title}</p>
                      <p className="text-white/40 text-xs">{story.date}</p>
                    </div>
                    <div className="flex gap-3 shrink-0">
                      <div className="text-right">
                        <p className="text-[#58CC02] text-xs font-bold">{story.fluency}%</p>
                        <p className="text-white/30 text-[10px]">Fluency</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[#7C5CFF] text-xs font-bold">{story.comprehension}%</p>
                        <p className="text-white/30 text-[10px]">Comp.</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended mission */}
          {mission && (
            <div className="rounded-xl p-4"
              style={{ background: "rgba(124,92,255,0.12)", border: "1px solid rgba(124,92,255,0.25)", borderLeft: "3px solid #7C5CFF" }}>
              <p className="text-[#9B7BFF] text-xs font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Target size={12} strokeWidth={2.5} aria-hidden="true" /> Recommended Mission
              </p>
              <p className="text-white font-semibold text-sm">{mission.title}</p>
              <p className="text-white/50 text-xs mt-0.5">{mission.description}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-white/40">{mission.estimatedMinutes} min</span>
                <span className="text-white/20">·</span>
                <span className="text-xs" style={{ color: "#9B7BFF" }}>{mission.category}</span>
              </div>
            </div>
          )}

          {/* Parent note placeholder */}
          <div className="rounded-xl p-4"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderLeft: "3px solid rgba(255,255,255,0.15)" }}>
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-1.5">Parent Note</p>
            <p className="text-white/35 text-xs italic leading-relaxed">
              AI-generated parent summary will appear here once reading sessions are connected to the data layer.
            </p>
          </div>

          {/* CTA */}
          <button
            className="w-full rounded-xl py-3.5 font-bold text-sm text-white transition-all hover:brightness-110 active:scale-[0.98] flex items-center justify-center gap-2"
            style={{ background: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)", boxShadow: "0 3px 0 0 #0A6FA8" }}
          >
            <TrendingUp size={16} strokeWidth={2} aria-hidden="true" />
            View Full Progress Report
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function TeacherLearnersPage() {
  const [search,          setSearch]          = useState("");
  const [activeFilter,    setActiveFilter]    = useState<FilterKey>("all");
  const [selectedLearner, setSelectedLearner] = useState<Learner | null>(null);

  const needingSupport = getLearnersNeedingSupport().length;
  const activeThisWeek = learners.filter((l) => l.readingMinutesThisWeek > 0).length;
  const highProgress   = learners.filter((l) => l.fluencyScore >= 80 && l.comprehensionScore >= 80).length;
  const notActive      = learners.filter((l) => l.status === "inactive").length;

  const filtered = useMemo(() => {
    let list = [...learners];
    if      (activeFilter === "needs-support")  list = list.filter((l) => l.status === "needs-support" || l.fluencyScore < 55 || l.comprehensionScore < 55);
    else if (activeFilter === "active")          list = list.filter((l) => l.readingMinutesThisWeek > 0);
    else if (activeFilter === "high-progress")   list = list.filter((l) => l.fluencyScore >= 80 && l.comprehensionScore >= 80);
    else if (activeFilter === "inactive")        list = list.filter((l) => l.status === "inactive");
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((l) => l.name.toLowerCase().includes(q));
    }
    return list;
  }, [activeFilter, search]);

  const COUNT: Record<FilterKey, number> = {
    all:             learners.length,
    "needs-support": needingSupport,
    active:          activeThisWeek,
    "high-progress": highProgress,
    inactive:        notActive,
  };

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="flex items-center gap-3 mb-2">
            <Users size={26} strokeWidth={1.6} className="text-[#1CB0F6]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold text-white">My Learners</h1>
              <p className="text-white/50 text-sm mt-0.5">{learners.length} learners · Room 4B</p>
            </div>
          </div>
          <div className="flex gap-3 mt-3">
            <Link href="/teacher" className="text-sm text-white/40 hover:text-white/70 transition-colors">← Overview</Link>
            <span className="text-white/20">|</span>
            <Link href="/teacher/groups" className="text-sm text-white/40 hover:text-white/70 transition-colors">Groups →</Link>
          </div>
        </div>

        {/* ── KPI row ─────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Total",         value: learners.length, accent: "#1CB0F6", icon: <Users       size={16} strokeWidth={1.6} /> },
            { label: "Active",        value: activeThisWeek,  accent: "#58CC02", icon: <Zap          size={16} strokeWidth={1.6} /> },
            { label: "Need Support",  value: needingSupport,  accent: "#FFC800", icon: <AlertCircle  size={16} strokeWidth={1.6} /> },
            { label: "High Progress", value: highProgress,    accent: "#7C5CFF", icon: <TrendingUp   size={16} strokeWidth={1.6} /> },
          ].map((s) => (
            <GlassCard key={s.label} accent={s.accent}>
              <span style={{ color: s.accent }}>{s.icon}</span>
              <p className="text-2xl font-bold text-white mt-1">{s.value}</p>
              <p className="text-white/45 text-xs font-medium mt-0.5">{s.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* ── Search + filter bar ──────────────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" strokeWidth={2} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by learner name…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-[#1CB0F6]/40 transition-all"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)" }}
              aria-label="Search learners by name"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-0.5 shrink-0" role="group" aria-label="Filter learners">
            {FILTERS.map((f) => {
              const active = f.key === activeFilter;
              return (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
                  style={
                    active
                      ? { background: "rgba(28,176,246,0.2)", color: "#1CB0F6", borderColor: "#1CB0F6" }
                      : { background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.45)", borderColor: "rgba(255,255,255,0.08)" }
                  }
                  aria-pressed={active}
                >
                  {f.label}
                  <span className="ml-1.5 text-[10px] font-bold" style={{ opacity: active ? 0.9 : 0.5 }}>
                    {COUNT[f.key]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Empty state ──────────────────────────────────────── */}
        {filtered.length === 0 && (
          <div className="rounded-2xl p-10 text-center"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <Search size={32} className="text-white/20 mx-auto mb-3" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-white/60 font-semibold">No learners match your search</p>
            <p className="text-white/35 text-sm mt-1">Try a different name or remove the filter</p>
          </div>
        )}

        {/* ── Desktop table ─────────────────────────────────────── */}
        {filtered.length > 0 && (
          <div className="hidden md:block rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            {/* Head */}
            <div
              className="grid items-center px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-white/35"
              style={{
                gridTemplateColumns: "2fr 1.2fr 0.8fr 0.7fr 0.7fr 0.7fr 1.1fr 1.5fr 24px",
                background: "rgba(255,255,255,0.04)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <span>Learner</span>
              <span>Level</span>
              <span>Last Active</span>
              <span>Min.</span>
              <span>Fluency</span>
              <span>Comp.</span>
              <span>Main Gap</span>
              <span>Next Action</span>
              <span />
            </div>

            {/* Rows */}
            {filtered.map((learner, i) => {
              const level   = getReadingLevelById(learner.currentReadingLevelId);
              const status  = STATUS_STYLE[learner.status];
              const mainGap = learner.skillGaps[0];
              const isLast  = i === filtered.length - 1;

              return (
                <button
                  key={learner.id}
                  className="w-full grid items-center px-5 py-4 text-left transition-all hover:bg-white/05 group"
                  style={{
                    gridTemplateColumns: "2fr 1.2fr 0.8fr 0.7fr 0.7fr 0.7fr 1.1fr 1.5fr 24px",
                    borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.06)",
                  }}
                  onClick={() => setSelectedLearner(learner)}
                  aria-label={`View details for ${learner.name}`}
                >
                  <div className="flex items-center gap-3">
                    <AvatarCircle name={learner.name} size={34} />
                    <div>
                      <p className="text-white font-semibold text-sm">{learner.name}</p>
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                        style={{ background: status.bg, color: status.color }}>
                        {status.label}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-white/80 text-sm">{level?.planetName ?? learner.currentReadingLevelId}</p>
                    <p className="text-white/35 text-[10px]">{learner.grade}</p>
                  </div>

                  <p className="text-white/60 text-sm">{formatLastActive(learner.lastActive)}</p>

                  <div>
                    <p className="text-white/80 text-sm font-medium">{learner.readingMinutesThisWeek}</p>
                    <MiniBar value={Math.min(100, (learner.readingMinutesThisWeek / 60) * 100)} colour="#1CB0F6" />
                  </div>

                  <div>
                    <p className="font-semibold text-sm" style={{ color: learner.fluencyScore >= 70 ? "#58CC02" : "#FFC800" }}>
                      {learner.fluencyScore}%
                    </p>
                    <MiniBar value={learner.fluencyScore} colour={learner.fluencyScore >= 70 ? "#58CC02" : "#FFC800"} />
                  </div>

                  <div>
                    <p className="font-semibold text-sm" style={{ color: learner.comprehensionScore >= 70 ? "#7C5CFF" : "#FF9500" }}>
                      {learner.comprehensionScore}%
                    </p>
                    <MiniBar value={learner.comprehensionScore} colour={learner.comprehensionScore >= 70 ? "#7C5CFF" : "#FF9500"} />
                  </div>

                  <p className="text-[#FFC800] text-xs font-medium">
                    {mainGap ? SKILL_LABEL[mainGap] ?? mainGap : "—"}
                  </p>

                  <p className="text-white/45 text-[11px] leading-tight pr-2">
                    {RECOMMENDED_ACTION[learner.status]}
                  </p>

                  <ChevronRight size={16} className="text-white/25 group-hover:text-white/60 transition-colors" strokeWidth={2} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}

        {/* ── Mobile cards ──────────────────────────────────────── */}
        {filtered.length > 0 && (
          <div className="md:hidden flex flex-col gap-3">
            {filtered.map((learner) => {
              const level   = getReadingLevelById(learner.currentReadingLevelId);
              const status  = STATUS_STYLE[learner.status];
              const mainGap = learner.skillGaps[0];

              return (
                <button
                  key={learner.id}
                  className="w-full text-left active:scale-[0.98] transition-transform"
                  onClick={() => setSelectedLearner(learner)}
                  aria-label={`View details for ${learner.name}`}
                >
                  <GlassCard className="hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <AvatarCircle name={learner.name} size={42} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-white font-semibold">{learner.name}</p>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: status.bg, color: status.color }}>
                            {status.label}
                          </span>
                        </div>
                        <p className="text-white/45 text-xs mt-0.5">
                          {level?.planetName ?? learner.currentReadingLevelId} · {learner.grade}
                        </p>
                      </div>
                      <ChevronRight size={16} className="text-white/30 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </div>

                    <div className="flex gap-4 mb-3">
                      <ScorePill value={learner.fluencyScore}       label="Fluency" colour={learner.fluencyScore >= 70 ? "#58CC02" : "#FFC800"} />
                      <ScorePill value={learner.comprehensionScore} label="Comp."   colour={learner.comprehensionScore >= 70 ? "#7C5CFF" : "#FF9500"} />
                      <ScorePill value={learner.readingMinutesThisWeek} label="Min." colour="#1CB0F6" />
                    </div>

                    <div className="flex items-center justify-between pt-3"
                      style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                      <p className="text-white/40 text-xs flex items-center gap-1">
                        <Clock size={11} strokeWidth={2} aria-hidden="true" />
                        {formatLastActive(learner.lastActive)}
                      </p>
                      <p className="text-[#FFC800] text-xs font-medium flex items-center gap-1">
                        <Brain size={11} strokeWidth={2} aria-hidden="true" />
                        {mainGap ? SKILL_LABEL[mainGap] ?? mainGap : "—"}
                      </p>
                    </div>
                  </GlassCard>
                </button>
              );
            })}
          </div>
        )}

        {filtered.length > 0 && (
          <p className="text-white/25 text-xs text-center mt-5">
            Showing {filtered.length} of {learners.length} learners
          </p>
        )}
      </div>

      {/* ── Detail panel overlay ───────────────────────────────── */}
      {selectedLearner && (
        <LearnerDetailPanel
          learner={selectedLearner}
          onClose={() => setSelectedLearner(null)}
        />
      )}
    </DashboardShell>
  );
}

