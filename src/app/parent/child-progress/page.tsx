import { TrendingUp, CheckCircle2, GlobeIcon, Lock, Mic, Trophy, Star, BookOpen, Flame } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { parentWeeklySummary } from "@/lib/mock-data/reports";
import Link from "next/link";

/* ─── Helpers ──────────────────────────────────────────────────── */
const EXERCISE_LABELS: Record<string, string> = {
  "sight-word-flash": "Sight Words",
  "word-builder": "Word Builder",
  "vocab-explorer": "Vocabulary",
  "blend-it": "Blend It",
  "sound-tapping": "Sound Tapping",
  "rhyme-match": "Rhyme Match",
  "syllable-split": "Syllable Split",
};

function ProgressBar({ value, colour }: { value: number; colour: string }) {
  return (
    <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
      <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, background: colour }} />
    </div>
  );
}

export default function ChildProgressPage() {
  const report = parentWeeklySummary;

  // Group exercise results by type and average scores
  const exerciseByType = report.exerciseResults.reduce<Record<string, { total: number; count: number }>>((acc, r) => {
    if (!acc[r.exerciseType]) acc[r.exerciseType] = { total: 0, count: 0 };
    acc[r.exerciseType].total += r.score;
    acc[r.exerciseType].count += 1;
    return acc;
  }, {});

  const planets = [
    { n: 1, name: "Letter Moon" },
    { n: 2, name: "Sound Station" },
    { n: 3, name: "Word Builder" },
    { n: 4, name: "Sentence City" },
    { n: 5, name: "Story Galaxy" },
  ];
  const currentPlanetNum = 3; // from mock data (Planet 3)

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8 max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp size={28} strokeWidth={1.6} className="text-[#1CB0F6]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold text-white">
                {report.learnerName}&apos;s Progress
              </h1>
              <p className="text-white/50 text-sm mt-0.5">
                Detailed reading journey and skill development
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Link href="/parent" className="text-sm text-white/40 hover:text-white/70 transition-colors">
              ← Back to Overview
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/parent/recommendations" className="text-sm text-white/40 hover:text-white/70 transition-colors">
              Recommendations →
            </Link>
          </div>
        </div>

        {/* Current level banner */}
        <GlassCard accent="#1CB0F6" className="mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Current Reading Level</p>
              <p className="text-white font-bold text-xl">{report.currentReadingLevel}</p>
              <p className="text-white/60 text-sm mt-1">Building confidence with short words and sound blending</p>
            </div>
            <div className="text-right">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Streak</p>
              <p className="text-[#FF9500] font-bold text-2xl">{report.streakDays}</p>
              <p className="text-white/40 text-xs">days in a row</p>
            </div>
          </div>
        </GlassCard>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Stories Read", value: report.storiesCompleted, icon: BookOpen, accent: "#58CC02" },
            { label: "Missions Done", value: report.missionsCompleted, icon: Trophy, accent: "#7C5CFF" },
            { label: "Words/Min", value: report.wordsPerMinute, icon: Mic, accent: "#1CB0F6" },
            { label: "Day Streak", value: report.streakDays, icon: Flame, accent: "#FF9500" },
          ].map((stat) => (
            <GlassCard key={stat.label} accent={stat.accent}>
              <stat.icon size={18} strokeWidth={1.8} style={{ color: stat.accent }} className="mb-1" />
              <p className="text-2xl font-bold" style={{ color: stat.accent }}>{stat.value}</p>
              <p className="text-white/50 text-xs mt-0.5">{stat.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* Reading Aloud Progress */}
        <section className="mb-6">
          <GlassCard accent="#1CB0F6">
            <div className="flex items-center gap-2 mb-4">
              <Mic size={16} strokeWidth={2} className="text-[#1CB0F6]" />
              <p className="font-semibold text-sm text-[#1CB0F6]">Reading Aloud Assessment</p>
            </div>
            <div className="flex gap-6 mb-4">
              <div>
                <p className="text-white font-bold text-3xl">{report.wordsPerMinute} <span className="text-base font-semibold text-white/50">wpm</span></p>
                <p className="text-white/40 text-xs mt-0.5">avg this week</p>
              </div>
              <div>
                <p className="text-white font-bold text-3xl">{report.accuracyPercentage}%</p>
                <p className="text-white/40 text-xs mt-0.5">accuracy</p>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              {report.readingAssessments.map((a) => (
                <div key={a.completedAt} className="flex items-center gap-3">
                  <span className="text-white/60 text-sm font-medium flex-1 min-w-0 truncate">{a.storyTitle}</span>
                  <span className="text-white/80 text-sm font-bold shrink-0">{a.wordsPerMinute} wpm</span>
                  <span className="text-white/60 text-xs shrink-0">{a.accuracyPercentage}%</span>
                  <span className="text-white/30 text-xs shrink-0">{new Date(a.completedAt).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        {/* Exercise Breakdown */}
        <section className="mb-6">
          <GlassCard accent="#7C5CFF">
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={16} strokeWidth={2} className="text-[#7C5CFF]" />
              <p className="font-semibold text-sm text-[#7C5CFF]">Exercise Performance by Type</p>
            </div>
            <div className="flex flex-col gap-3">
              {Object.entries(exerciseByType).map(([type, data]) => {
                const avg = Math.round(data.total / data.count);
                const colour = avg >= 80 ? "#58CC02" : avg >= 60 ? "#FFC800" : "#FF4B4B";
                return (
                  <div key={type} className="flex items-center gap-3">
                    <span className="text-white/70 text-sm font-medium w-24 shrink-0">
                      {EXERCISE_LABELS[type] ?? type}
                    </span>
                    <ProgressBar value={avg} colour={colour} />
                    <span className="text-white font-bold text-sm w-10 text-right">{avg}%</span>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </section>

        {/* Vocabulary Learned */}
        {report.vocabularyWordsLearned.length > 0 && (
          <section className="mb-6">
            <GlassCard accent="#58CC02">
              <div className="flex items-center gap-2 mb-3">
                <Star size={16} strokeWidth={2} className="text-[#58CC02]" />
                <p className="font-semibold text-sm text-[#58CC02]">Vocabulary Learned This Week</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {report.vocabularyWordsLearned.map((word) => (
                  <span
                    key={word}
                    className="px-3 py-1.5 rounded-full text-sm font-semibold"
                    style={{ background: "rgba(88,204,2,0.15)", color: "#58CC02", border: "1px solid rgba(88,204,2,0.3)" }}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </GlassCard>
          </section>
        )}

        {/* Strengths + Needs practice */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <GlassCard accent="#58CC02">
            <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Strengths</p>
            <div className="space-y-2">
              {report.strengths.map((s) => (
                <div key={s} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#58CC02] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-white/80 text-sm">{s}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard accent="#FFC800">
            <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Practising Next</p>
            <div className="space-y-2">
              {report.needsPractice.map((s) => (
                <div key={s} className="flex items-start gap-2">
                  <span className="text-[#FFC800] font-bold shrink-0 mt-0.5">→</span>
                  <span className="text-white/80 text-sm">{s}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Journey path */}
        <GlassCard>
          <p className="text-white/50 text-xs uppercase tracking-wider mb-4">Reading Journey</p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {planets.map(({ n, name }) => {
              const done = n < currentPlanetNum;
              const current = n === currentPlanetNum;
              return (
                <div
                  key={n}
                  className="shrink-0 w-24 rounded-xl p-3 text-center border"
                  style={{
                    background: current ? "rgba(124,92,255,0.2)" : done ? "rgba(88,204,2,0.15)" : "rgba(255,255,255,0.04)",
                    borderColor: current ? "#7C5CFF" : done ? "#58CC02" : "rgba(255,255,255,0.08)",
                  }}
                >
                  <div className="flex justify-center mb-1">
                    {done ? <CheckCircle2 size={20} className="text-[#58CC02]" strokeWidth={2.5} /> : current ? <GlobeIcon size={20} className="text-[#7C5CFF]" strokeWidth={1.8} /> : <Lock size={18} className="text-white/30" strokeWidth={2} />}
                  </div>
                  <p className="text-white/70 text-[10px] font-medium leading-tight">{name}</p>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </DashboardShell>
  );
}
