import Link from "next/link";
import Image from "next/image";
import { Timer, BookOpen, Trophy, Flame, TrendingUp, Lightbulb, CheckCircle2, Rocket, Mic, Star, Sparkles, Zap } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { parentWeeklySummary } from "@/lib/mock-data/reports";

/* ─── Local helpers ──────────────────────────────────────────── */
function StatCard({
  icon,
  value,
  label,
  colour,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  colour: string;
}) {
  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-1"
      style={{
        background: `linear-gradient(135deg, ${colour}22 0%, rgba(255,255,255,0.05) 100%)`,
        backdropFilter: "blur(12px)",
        border: `1px solid ${colour}33`,
      }}
    >
      <div className="mb-0.5" aria-hidden="true">{icon}</div>
      <span className="font-bold text-2xl text-white">{value}</span>
      <span className="text-white/50 text-xs font-medium">{label}</span>
    </div>
  );
}

export default function ParentPage() {
  const report = parentWeeklySummary;

  const weekRange = `${new Date(report.weekStart).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })} – ${new Date(report.weekEnd).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" })}`;

  return (
    <DashboardShell>
      <div className="max-w-2xl mx-auto pb-8">

        {/* ── Page header ──────────────────────────────────────── */}
        <div className="mb-7">
          <p className="text-white/50 text-sm font-medium mb-1">{weekRange}</p>
          <h1 className="text-white font-bold text-2xl md:text-3xl">
            {report.learnerName}&apos;s Weekly Reading
          </h1>
          <p className="text-white/50 text-sm mt-1">
            Currently on <strong className="text-white/80">{report.currentReadingLevel}</strong>
          </p>
        </div>

        {/* ── Weekly stats ─────────────────────────────────────── */}
        <section aria-label="Weekly summary" className="mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <StatCard icon={<Timer size={22} strokeWidth={1.8} className="text-[#1CB0F6]" />} value={`${report.readingMinutesThisWeek}`} label="Reading minutes" colour="#1CB0F6" />
            <StatCard icon={<BookOpen size={22} strokeWidth={1.8} className="text-[#58CC02]" />} value={String(report.storiesCompleted)} label="Stories read" colour="#58CC02" />
            <StatCard icon={<Rocket size={22} strokeWidth={1.8} className="text-[#7C5CFF]" />} value={String(report.missionsCompleted)} label="Missions done" colour="#7C5CFF" />
            <StatCard icon={<Mic size={22} strokeWidth={1.8} className="text-[#1CB0F6]" />} value={`${report.wordsPerMinute}`} label="Words/min (avg)" colour="#1CB0F6" />
            <StatCard icon={<Zap size={22} strokeWidth={1.8} className="text-[#58CC02]" />} value={`${report.accuracyPercentage}%`} label="Reading accuracy" colour="#58CC02" />
            <StatCard icon={<Flame size={22} strokeWidth={1.8} className="text-[#FF9500]" />} value={`${report.streakDays} days`} label="Day streak" colour="#FF9500" />
          </div>
        </section>

        {/* ── Progress note ─────────────────────────────────────── */}
        <section aria-label="Progress note" className="mb-4">
          <div
            className="rounded-2xl p-5"
            style={{
              background: "rgba(28,176,246,0.12)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(28,176,246,0.25)",
            }}
          >
            <p className="text-[#1CB0F6] font-semibold text-xs uppercase tracking-wide mb-2">
              Progress Note
            </p>
            <p className="text-white/80 text-sm leading-relaxed">
              {report.progressNote}
            </p>
          </div>
        </section>

        {/* ── Reading Assessment ────────────────────────────────── */}
        <section aria-label="Reading assessment" className="mb-4">
          <GlassCard accent="#1CB0F6">
            <div className="flex items-center gap-2 mb-3">
              <Mic size={16} strokeWidth={2} className="text-[#1CB0F6]" />
              <p className="font-semibold text-sm text-[#1CB0F6]">Reading Aloud Progress</p>
            </div>
            <div className="flex gap-6 mb-3">
              <div>
                <p className="text-white font-bold text-2xl">{report.wordsPerMinute} <span className="text-sm font-semibold text-white/50">wpm</span></p>
                <p className="text-white/40 text-xs">avg speed</p>
              </div>
              <div>
                <p className="text-white font-bold text-2xl">{report.accuracyPercentage}%</p>
                <p className="text-white/40 text-xs">accuracy</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {report.readingAssessments.map((a) => (
                <div key={a.completedAt} className="flex items-center justify-between text-xs">
                  <span className="text-white/60 font-medium">{a.storyTitle}</span>
                  <span className="text-white/80 font-bold">{a.wordsPerMinute} wpm · {a.accuracyPercentage}%</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        {/* ── Exercise Performance ──────────────────────────────── */}
        <section aria-label="Exercise performance" className="mb-4">
          <GlassCard accent="#7C5CFF">
            <div className="flex items-center gap-2 mb-3">
              <Trophy size={16} strokeWidth={2} className="text-[#7C5CFF]" />
              <p className="font-semibold text-sm text-[#7C5CFF]">Mission Results</p>
            </div>
            <div className="flex flex-col gap-2.5">
              {report.exerciseResults.map((e) => (
                <div key={e.completedAt} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-sm font-semibold truncate">{e.missionTitle}</p>
                    <p className="text-white/40 text-xs">{new Date(e.completedAt).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}</p>
                  </div>
                  <span className="text-white font-bold text-sm">{e.score}%</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((n) => (
                      <Star key={n} size={12} strokeWidth={1.5} className={n <= e.starsEarned ? "text-[#FFC800] fill-[#FFC800]" : "text-white/15"} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        {/* ── Strengths + Needs practice ───────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <GlassCard accent="#58CC02">
            <p className="font-semibold text-sm mb-3" style={{ color: "#58CC02" }}>What&apos;s going well</p>
            <ul className="flex flex-col gap-2">
              {report.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/80">
                  <CheckCircle2 size={14} className="text-[#58CC02] shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard accent="#FFC800">
            <p className="font-semibold text-sm mb-3" style={{ color: "#FFC800" }}>Needs a little more practice</p>
            <ul className="flex flex-col gap-2">
              {report.needsPractice.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/80">
                  <span className="text-[#FFC800] font-bold shrink-0 mt-0.5">→</span>
                  {s}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        {/* ── AI Stories Created ────────────────────────────────── */}
        {report.aiStoriesCreated.length > 0 && (
          <section aria-label="AI stories created" className="mb-4">
            <GlassCard accent="#FFC800">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} strokeWidth={2} className="text-[#FFC800]" />
                <p className="font-semibold text-sm text-[#FFC800]">{report.learnerName}&apos;s Own Stories</p>
              </div>
              <p className="text-white/50 text-xs mb-3">{report.learnerName} created {report.aiStoriesCreated.length} {report.aiStoriesCreated.length === 1 ? "story" : "stories"} this week!</p>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {report.aiStoriesCreated.map((story) => (
                  <div key={story.id} className="shrink-0 w-28">
                    <div className="w-28 h-36 rounded-xl overflow-hidden relative mb-1.5" style={{ border: "1px solid rgba(255,200,0,0.3)" }}>
                      <Image src={story.coverImageUrl} alt={story.title} fill className="object-cover" sizes="112px" unoptimized />
                    </div>
                    <p className="text-white/70 text-xs font-semibold line-clamp-2 leading-tight">{story.title}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </section>
        )}

        {/* ── AI parent note ────────────────────────────────────── */}
        <section aria-label="Weekly reading note" className="mb-4">
          <div
            className="rounded-2xl p-5"
            style={{
              background: "rgba(124,92,255,0.12)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(124,92,255,0.25)",
            }}
          >
            <p className="text-[#9B7BFF] font-semibold text-xs uppercase tracking-wide mb-1.5">
              Reading Coach Note
            </p>
            <p className="text-white/75 text-sm leading-relaxed">
              {report.aiParentNote}
            </p>
          </div>
        </section>

        {/* ── Recent story activity ─────────────────────────────── */}
        <section aria-label="Recent story activity" className="mb-6">
          <h2 className="flex items-center gap-1.5 font-semibold text-white text-sm mb-3">
            <BookOpen size={14} strokeWidth={2} aria-hidden="true" />
            Recent Stories
          </h2>
          <div className="flex flex-col gap-3">
            {report.recentStories.map((story) => (
              <div
                key={story.storyId}
                className="rounded-2xl px-4 py-4 flex items-center gap-4"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
              >
                <BookOpen size={22} className="text-white/40 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm truncate">{story.title}</p>
                  <p className="text-white/50 text-xs mt-0.5">
                    {new Date(story.completedAt).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}
                    {" · "}
                    {story.wordsRead} words
                  </p>
                </div>
                <div className="flex gap-3 shrink-0 text-right">
                  <div>
                    <p className="font-bold text-sm" style={{ color: "#58CC02" }}>{story.fluencyScore}%</p>
                    <p className="text-white/40 text-[10px]">Fluency</p>
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: "#9B7BFF" }}>{story.comprehensionScore}%</p>
                    <p className="text-white/40 text-[10px]">Comprehension</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Navigation links ─────────────────────────────────── */}
        <nav aria-label="Parent navigation" className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/parent/child-progress"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-sm transition-all hover:brightness-95"
            style={{
              background: "rgba(28,176,246,0.12)",
              backdropFilter: "blur(12px)",
              color: "#1CB0F6",
              border: "1px solid rgba(28,176,246,0.3)",
            }}
          >
            <TrendingUp size={16} strokeWidth={2} /> View Full Progress
          </Link>
          <Link
            href="/parent/recommendations"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-sm transition-all hover:brightness-95"
            style={{
              background: "rgba(124,92,255,0.12)",
              backdropFilter: "blur(12px)",
              color: "#9B7BFF",
              border: "1px solid rgba(124,92,255,0.3)",
            }}
          >
            <Lightbulb size={16} strokeWidth={2} /> Home Activities
          </Link>
        </nav>

      </div>
    </DashboardShell>
  );
}
