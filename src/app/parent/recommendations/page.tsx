import { Lightbulb, RotateCcw, Star, Sparkles } from "lucide-react";
import { DynamicIcon } from "@/components/icons";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { currentLearner } from "@/lib/mock-data/learners";
import { parentWeeklySummary } from "@/lib/mock-data/reports";
import { getParentHomeActivity } from "@/lib/reading-engine/recommendations";
import Link from "next/link";

const ACCENT_COLOURS = ["#58CC02", "#1CB0F6", "#FFC800", "#7C5CFF", "#FF6B6B"];

const HOME_ACTIVITIES = getParentHomeActivity(currentLearner).map((a, i) => ({
  ...a,
  accent: ACCENT_COLOURS[i % ACCENT_COLOURS.length],
}));

export default function RecommendationsPage() {
  const report = parentWeeklySummary;

  // Find low-scoring exercises to suggest redoing
  const lowScoreExercises = report.exerciseResults.filter((e) => e.score < 75);

  // Words to practise: vocab learned + some sight words that need more practice
  const wordsToRevise = [...report.vocabularyWordsLearned.slice(0, 5), "the", "said", "have"];

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8 max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Lightbulb size={28} strokeWidth={1.6} className="text-[#FFC800]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold text-white">
                Home Recommendations
              </h1>
              <p className="text-white/50 text-sm mt-0.5">
                Simple activities to support {report.learnerName} at home
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Link href="/parent" className="text-sm text-white/40 hover:text-white/70 transition-colors">
              ← Back to Overview
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/parent/child-progress" className="text-sm text-white/40 hover:text-white/70 transition-colors">
              View Progress →
            </Link>
          </div>
        </div>

        {/* AI note banner */}
        <GlassCard accent="#7C5CFF" className="mb-7">
          <div className="flex gap-3">
            <Sparkles size={22} className="text-[#7C5CFF] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <p className="text-white/80 text-sm font-medium mb-1">
                Personalised for {report.learnerName} this week
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                {report.aiParentNote}
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Keep Practising section */}
        {lowScoreExercises.length > 0 && (
          <section className="mb-7">
            <div className="flex items-center gap-2 mb-3">
              <RotateCcw size={14} strokeWidth={2} className="text-[#FFC800]" />
              <p className="text-white/50 text-xs uppercase tracking-wider font-semibold">Keep Practising</p>
            </div>
            <div className="flex flex-col gap-3">
              {lowScoreExercises.map((e) => (
                <div
                  key={e.completedAt}
                  className="flex items-center gap-3 rounded-xl px-4 py-3"
                  style={{ background: "rgba(255,200,0,0.08)", border: "1px solid rgba(255,200,0,0.2)" }}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-sm font-semibold truncate">{e.missionTitle}</p>
                    <p className="text-white/40 text-xs">Scored {e.score}% — try again for more stars!</p>
                  </div>
                  <div className="flex gap-0.5 shrink-0">
                    {[1, 2, 3].map((n) => (
                      <Star key={n} size={12} strokeWidth={1.5} className={n <= e.starsEarned ? "text-[#FFC800] fill-[#FFC800]" : "text-white/15"} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Words to revise */}
        <section className="mb-7">
          <p className="text-white/50 text-xs uppercase tracking-wider mb-3 font-semibold">
            Words to Practise This Week
          </p>
          <div className="flex flex-wrap gap-2">
            {wordsToRevise.map((word) => (
              <span
                key={word}
                className="px-3 py-1.5 rounded-xl text-white font-semibold text-sm border"
                style={{ background: "rgba(28,176,246,0.15)", borderColor: "rgba(28,176,246,0.3)" }}
              >
                {word}
              </span>
            ))}
          </div>
          <p className="text-white/30 text-xs mt-2">From vocabulary exercises and sight word practice</p>
        </section>

        {/* Activity cards */}
        <section className="mb-7">
          <p className="text-white/50 text-xs uppercase tracking-wider mb-4 font-semibold">
            Home Activities
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {HOME_ACTIVITIES.map((act) => (
              <GlassCard key={act.title} accent={act.accent}>
                <div className="flex items-start gap-3 mb-3">
                  <DynamicIcon name={act.icon} size={24} strokeWidth={1.5} style={{ color: act.accent }} />
                  <div className="flex-1">
                    <p className="text-white font-semibold">{act.title}</p>
                    <div className="flex gap-2 mt-1">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full border"
                        style={{ borderColor: act.accent, color: act.accent }}
                      >
                        {act.time}
                      </span>
                      <span className="text-xs text-white/40 px-2 py-0.5 rounded-full border border-white/10">
                        {act.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-white/70 text-sm mb-2">{act.description}</p>
                <div className="rounded-lg px-3 py-2" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-white/40 text-xs">
                    <span className="text-white/60 font-medium">Why it helps:</span> {act.whyItHelps}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Next story recommendation — prefer AI story */}
        <GlassCard accent="#58CC02">
          <p className="text-white/50 text-xs uppercase tracking-wider mb-2">
            Recommended Next Story
          </p>
          {report.aiStoriesCreated.length > 0 ? (
            <>
              <p className="text-white font-bold text-lg mb-1">
                Re-read: {report.aiStoriesCreated[0].title}
              </p>
              <p className="text-white/60 text-sm mb-3">
                {report.learnerName} created this story — reading it again builds fluency and confidence with familiar words.
              </p>
              <Link
                href={`/learner/read/${report.aiStoriesCreated[0].id}`}
                className="inline-block px-4 py-2 rounded-xl text-sm font-semibold text-white"
                style={{ background: "rgba(88,204,2,0.25)", border: "1px solid #58CC02" }}
              >
                Start Reading →
              </Link>
            </>
          ) : (
            <>
              <p className="text-white font-bold text-lg mb-1">The Moon Cat</p>
              <p className="text-white/60 text-sm mb-3">
                A short, gentle story about a cat who lives on the moon. Uses simple CVC words — perfect for Planet 3.
              </p>
              <Link
                href="/learner/read/moon-cat"
                className="inline-block px-4 py-2 rounded-xl text-sm font-semibold text-white"
                style={{ background: "rgba(88,204,2,0.25)", border: "1px solid #58CC02" }}
              >
                Start Reading →
              </Link>
            </>
          )}
        </GlassCard>
      </div>
    </DashboardShell>
  );
}
