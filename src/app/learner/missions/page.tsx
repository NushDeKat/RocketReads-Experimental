"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen, Volume2, Type, Rocket, MessageCircle, Star,
  Timer, Gauge, Lock, Map, Telescope, CheckCircle2, Zap, Flame,
} from "lucide-react";
import { DynamicIcon } from "@/components/icons";
import { skillLabel } from "@/lib/utils";
import { learnerData } from "@/lib/mock-data";
import {
  missions,
  dailyMission,
  getMissionsByStatus,
  type Mission,
  type MissionCategory,
  type MissionStatus,
} from "@/lib/mock-data/missions";

/* ─── Constants ──────────────────────────────────────────────── */
const FILTER_TABS: { id: "all" | MissionStatus; label: string }[] = [
  { id: "all",          label: "All"         },
  { id: "available",    label: "New"         },
  { id: "in-progress",  label: "In Progress" },
  { id: "completed",    label: "Completed"   },
];

const CATEGORIES: MissionCategory[] = [
  "Story Missions",
  "Sound Missions",
  "Word Missions",
  "Fluency Missions",
  "Comprehension Missions",
  "Bonus Challenges",
];

const CATEGORY_ACCENT: Record<MissionCategory, string> = {
  "Story Missions":         "#1CB0F6",
  "Sound Missions":         "#58CC02",
  "Word Missions":          "#7C5CFF",
  "Fluency Missions":       "#FF9500",
  "Comprehension Missions": "#FF6B6B",
  "Bonus Challenges":       "#FFC800",
};

type CategoryIconComp = React.ComponentType<{ size?: number; strokeWidth?: number; className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
const CATEGORY_ICON: Record<MissionCategory, CategoryIconComp> = {
  "Story Missions":         BookOpen,
  "Sound Missions":         Volume2,
  "Word Missions":          Type,
  "Fluency Missions":       Rocket,
  "Comprehension Missions": MessageCircle,
  "Bonus Challenges":       Star,
};

// CTA text + href for a mission
function missionCTA(m: Mission): { label: string; href: string } {
  if (m.status === "completed") return { label: "Done", href: "#" };
  if (m.status === "locked")    return { label: "Locked", href: "#" };
  // Story missions route to the reader; exercise missions route to the mission player
  let href: string;
  if (m.storyId) {
    href = `/learner/read/${m.storyId}`;
  } else if (m.id.startsWith("mission-sound-") || m.id.startsWith("mission-word-")) {
    href = `/learner/missions/${m.id}`;
  } else {
    href = "/learner/launch-check";
  }
  const label = m.status === "in-progress" ? "Continue" : "Start";
  return { label, href };
}

/* ─── Mission card component ─────────────────────────────────── */
function MissionCard({ mission }: { mission: Mission }) {
  const accent = CATEGORY_ACCENT[mission.category];
  const cta = missionCTA(mission);
  const isLocked    = mission.status === "locked";
  const isCompleted = mission.status === "completed";

  return (
    <div
      className="rounded-3xl overflow-hidden relative"
      style={{
        background: isLocked
          ? "rgba(255,255,255,0.04)"
          : `rgba(${hexToRgb(accent)},0.1)`,
        border: `2px solid ${isLocked ? "rgba(255,255,255,0.08)" : `${accent}44`}`,
        opacity: isLocked ? 0.6 : 1,
      }}
    >
      {/* Completed stamp */}
      {isCompleted && (
        <div
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "#58CC02" }}
          aria-label="Completed"
        >
          <CheckCircle2 size={18} className="text-white" strokeWidth={2.5} aria-hidden="true" />
        </div>
      )}

      <div className="p-4 flex gap-3">
        {/* Icon */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
          style={{ background: isLocked ? "rgba(255,255,255,0.06)" : `${accent}22` }}
          aria-hidden="true"
        >
          {isLocked
            ? <Lock size={22} className="text-white/30" strokeWidth={1.8} />
            : <DynamicIcon name={mission.icon} size={28} strokeWidth={1.5} className="text-white/80" />
          }
        </div>

        {/* Body */}
        <div className="flex-1 min-w-0">
          <p className={`font-extrabold text-base leading-snug ${isLocked ? "text-white/30" : "text-white"}`}>
            {mission.title}
          </p>
          <p className={`text-sm mt-0.5 leading-snug ${isLocked ? "text-white/20" : "text-white/55"}`}>
            {mission.description}
          </p>

          {/* Pills row */}
          <div className="flex items-center flex-wrap gap-1.5 mt-2">
            {/* Skill focus */}
            <span
              className="text-[10px] font-bold px-2.5 py-1 rounded-full"
              style={{
                background: isLocked ? "rgba(255,255,255,0.06)" : `${accent}1A`,
                color: isLocked ? "rgba(255,255,255,0.25)" : accent,
                border: `1px solid ${isLocked ? "transparent" : `${accent}33`}`,
              }}
            >
              {skillLabel(mission.targetSkillId)}
            </span>

            {/* Time */}
            <span className="flex items-center gap-0.5 text-[10px] font-bold text-white/35 px-2 py-1">
              <Timer size={10} strokeWidth={2} aria-hidden="true" />
              {mission.estimatedMinutes} min
            </span>

            {/* Reward */}
            {!isLocked && (
              <span
                className="flex items-center gap-0.5 text-[10px] font-bold px-2.5 py-1 rounded-full"
                style={{ background: "rgba(255,200,0,0.15)", color: "#FFC800" }}
              >
                {mission.rewardType === "stars"
                  ? <><Star size={10} strokeWidth={2} aria-hidden="true" /> +{mission.rewardValue}</>
                  : <><Gauge size={10} strokeWidth={2} aria-hidden="true" /> +{mission.rewardValue}</>
                }
              </span>
            )}
          </div>
        </div>
      </div>

      {/* CTA button — not shown for locked */}
      {!isLocked && (
        <div className="px-4 pb-4">
          {isCompleted ? (
            <div
              className="w-full py-3 rounded-2xl text-center font-extrabold text-sm flex items-center justify-center gap-1.5"
              style={{ background: "rgba(88,204,2,0.15)", color: "#58CC02" }}
            >
              <CheckCircle2 size={14} strokeWidth={2.5} aria-hidden="true" />
              Completed
            </div>
          ) : (
            <Link
              href={cta.href}
              className="w-full py-3.5 rounded-2xl font-extrabold text-sm text-white transition-all hover:brightness-110 active:scale-[0.98] block text-center"
              style={{
                background: `linear-gradient(135deg, ${accent}DD, ${accent})`,
                boxShadow: `0 4px 0 0 ${accent}88`,
              }}
            >
              {cta.label} →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Hex → "r,g,b" helper ───────────────────────────────────── */
function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

/* ─── Page ───────────────────────────────────────────────────── */
export default function MissionsPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | MissionStatus>("all");

  const filteredMissions = (
    activeFilter === "all" ? missions : getMissionsByStatus(activeFilter)
  ).filter((m) => m.id !== dailyMission.id);

  const completedCount  = missions.filter((m) => m.status === "completed").length;
  const availableCount  = missions.filter((m) => m.status === "available" || m.status === "in-progress").length;
  const totalStarsAvail = missions
    .filter((m) => m.status !== "completed" && m.rewardType === "stars")
    .reduce((n, m) => n + m.rewardValue, 0);

  return (
    <div className="min-h-full pb-24 font-nunito">

      {/* ══════════════════ HERO BANNER ══════════════════ */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #0C1445 0%, #0F2060 40%, #091830 100%)",
          minHeight: 280,
        }}
      >
        {/* Ambient blue glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(28,176,246,0.18) 0%, transparent 70%)" }}
        />
        {/* Star field */}
        {[...Array(22)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width:   i % 4 === 0 ? 3 : 2,
              height:  i % 4 === 0 ? 3 : 2,
              opacity: 0.10 + (i % 5) * 0.06,
              top:  `${6 + (i * 19) % 78}%`,
              left: `${4 + (i * 31) % 92}%`,
            }}
          />
        ))}

        <div className="relative z-10 px-5 md:px-8 lg:px-12 pt-8 pb-10 max-w-6xl mx-auto">
          {/* Greeting row */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-white/45 text-sm font-semibold tracking-wide mb-1">Mission Control</p>
              <div className="flex items-center gap-3 mb-1">
                <Map size={32} className="text-[#1CB0F6]" strokeWidth={1.6} aria-hidden="true" />
                <h1 className="text-white font-extrabold text-4xl md:text-5xl leading-none tracking-tight">
                  Missions
                </h1>
              </div>
              <p className="text-white/50 text-base mt-2 font-medium">
                Pick a mission and power up your rocket!
              </p>
            </div>
            {/* Streak pill */}
            <div
              className="hidden sm:flex items-center gap-2.5 rounded-2xl px-4 py-3 shrink-0"
              style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              <Flame size={22} className="text-amber-400" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <p className="text-white font-extrabold text-xl leading-none">{learnerData.streak}</p>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-wide">Day Streak</p>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="flex items-center gap-4 md:gap-6 flex-wrap">
            {/* Available missions */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(28,176,246,0.2)" }}
              >
                <Zap size={20} className="text-[#1CB0F6]" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div>
                <p className="text-white font-extrabold text-lg leading-none">{availableCount}</p>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-wide">Ready</p>
              </div>
            </div>
            {/* Completed */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(88,204,2,0.15)" }}
              >
                <CheckCircle2 size={20} className="text-[#58CC02]" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div>
                <p className="text-white font-extrabold text-lg leading-none">{completedCount}</p>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-wide">Done</p>
              </div>
            </div>
            {/* Stars to earn */}
            <div className="flex items-center gap-1.5 text-sm font-semibold">
              <Star size={15} className="text-amber-400" strokeWidth={2} />
              <span className="text-white font-bold">{totalStarsAvail}</span>
              <span className="text-white/40">stars to earn</span>
            </div>
            {/* Planet badge */}
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2 ml-auto"
              style={{ background: "rgba(28,176,246,0.12)", border: "1px solid rgba(28,176,246,0.25)" }}
            >
              <Map size={16} className="text-[#1CB0F6]" strokeWidth={1.8} />
              <span className="text-white font-bold text-sm">
                Planet {learnerData.currentPlanet.number}: {learnerData.currentPlanet.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════ CONTENT ══════════════════ */}
      <div className="px-5 md:px-8 lg:px-12 max-w-6xl mx-auto pt-8 space-y-8">

        {/* ── 1. Daily mission card ─────────────────────────── */}
        <section aria-label="Daily mission">
          <div
            className="rounded-3xl relative overflow-hidden"
            style={{ background: "linear-gradient(145deg, #0B2252 0%, #0E306E 40%, #091E50 100%)", border: "1px solid rgba(28,176,246,0.25)" }}
          >
            {/* Subtle star scatter inside card */}
            {[...Array(8)].map((_, i) => (
              <div key={i} className="absolute rounded-full bg-white/10"
                style={{ width: 2, height: 2, top: `${10 + (i * 23) % 70}%`, left: `${5 + (i * 29) % 90}%` }} />
            ))}
            <div className="relative z-10 p-5 md:p-6">
              {/* Label row */}
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
                >
                  <Zap size={11} strokeWidth={2.5} aria-hidden="true" />
                  Today&apos;s Mission
                </span>
                <span
                  className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)" }}
                >
                  <Timer size={11} strokeWidth={2} aria-hidden="true" />
                  {dailyMission.estimatedMinutes} min
                </span>
              </div>

              {/* Icon + content */}
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(28,176,246,0.2)", border: "1px solid rgba(28,176,246,0.3)" }}
                  aria-hidden="true"
                >
                  <DynamicIcon name={dailyMission.icon} size={32} strokeWidth={1.5} className="text-[#1CB0F6]" />
                </div>
                <div>
                  <h2 className="text-white font-extrabold text-xl md:text-2xl leading-snug">
                    {dailyMission.title}
                  </h2>
                  <p className="text-white/60 text-sm mt-1 leading-snug max-w-xs">
                    {dailyMission.description}
                  </p>
                </div>
              </div>

              {/* Meta pills */}
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span
                  className="text-[11px] font-bold px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.8)" }}
                >
                  {skillLabel(dailyMission.targetSkillId)}
                </span>
                <span
                  className="flex items-center gap-1 text-[11px] font-extrabold px-3 py-1.5 rounded-full"
                  style={{ background: "#FFC800", color: "#101828" }}
                >
                  {dailyMission.rewardType === "stars"
                    ? <><Star size={12} strokeWidth={2} aria-hidden="true" /> +{dailyMission.rewardValue} Stars</>
                    : <><Gauge size={12} strokeWidth={2} aria-hidden="true" /> +{dailyMission.rewardValue} Fuel</>
                  }
                </span>
              </div>

              {/* CTA */}
              <Link
                href={dailyMission.storyId
                  ? `/learner/read/${dailyMission.storyId}`
                  : "/learner/launch-check"}
                className="w-full flex items-center justify-center gap-2 font-extrabold text-lg text-white rounded-2xl py-4 transition-all hover:brightness-110 active:scale-[0.98]"
                style={{
                  background: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
                  boxShadow: "0 5px 0 0 #B45309, 0 6px 20px rgba(245,158,11,0.3)",
                }}
              >
                <Rocket size={20} strokeWidth={2} aria-hidden="true" />
                Start Today&apos;s Mission!
              </Link>
            </div>
          </div>
        </section>

        {/* ── 2. Filter tabs ────────────────────────────────── */}
        <div
          className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 md:mx-0 md:px-0"
          style={{ scrollbarWidth: "none" }}
          role="tablist"
          aria-label="Filter missions"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className="shrink-0 font-extrabold text-sm px-4 py-2.5 rounded-2xl transition-all"
                style={{
                  background: active ? "#1CB0F6" : "rgba(255,255,255,0.08)",
                  color:      active ? "white"    : "rgba(255,255,255,0.5)",
                  border:     active ? "none"     : "1px solid rgba(255,255,255,0.1)",
                  boxShadow:  active ? "0 4px 0 0 #0A70A8" : "none",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ── 3. Category sections + mission cards ─────────── */}
        {CATEGORIES.map((category) => {
          const categoryMissions = filteredMissions.filter((m) => m.category === category);
          if (categoryMissions.length === 0) return null;

          const accent  = CATEGORY_ACCENT[category];
          const CatIcon = CATEGORY_ICON[category];

          return (
            <section key={category} aria-label={category}>
              {/* Category heading */}
              <div className="flex items-center gap-2.5 mb-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${accent}22` }}
                  aria-hidden="true"
                >
                  <CatIcon size={18} strokeWidth={1.8} className="text-white/70" />
                </div>
                <h2 className="text-white font-extrabold text-base">{category}</h2>
                <span
                  className="text-[10px] font-extrabold px-2 py-0.5 rounded-full ml-auto shrink-0"
                  style={{ background: `${accent}22`, color: accent }}
                >
                  {categoryMissions.length}
                </span>
              </div>

              {/* Mission card grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {categoryMissions.map((mission) => (
                  <MissionCard key={mission.id} mission={mission} />
                ))}
              </div>
            </section>
          );
        })}

        {/* Empty state */}
        {filteredMissions.length === 0 && (
          <div
            className="rounded-3xl py-12 px-6 text-center"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <div className="flex justify-center mb-4">
              <Telescope size={48} className="text-white/30" strokeWidth={1.2} aria-hidden="true" />
            </div>
            <p className="text-white font-extrabold text-lg mb-1">Nothing here yet!</p>
            <p className="text-white/40 text-sm">
              {activeFilter === "completed"
                ? "Complete a mission to see it here."
                : activeFilter === "in-progress"
                ? "Start a mission to see it in progress."
                : "No missions found."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
