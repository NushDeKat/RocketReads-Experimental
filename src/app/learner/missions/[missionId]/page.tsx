"use client";

import { useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Star, Fuel, Trophy, RotateCcw, ArrowRight } from "lucide-react";
import { getMissionById } from "@/lib/mock-data/missions";
import { MISSION_EXERCISE_MAP } from "@/lib/mock-data/exercises";
import { scoreExercise, type ExerciseScore } from "@/lib/reading-engine/exercise-scoring";
import { LetterSoundBlast } from "@/components/learner/exercises/LetterSoundBlast";
import { RhymeRocket } from "@/components/learner/exercises/RhymeRocket";
import { SoundTapping } from "@/components/learner/exercises/SoundTapping";
import { BlendIt } from "@/components/learner/exercises/BlendIt";
import { SightWordFlash } from "@/components/learner/exercises/SightWordFlash";
import { WordBuilder } from "@/components/learner/exercises/WordBuilder";
import { VocabExplorer } from "@/components/learner/exercises/VocabExplorer";

export default function MissionPlayerPage() {
  const params = useParams();
  const router = useRouter();
  const missionId = params.missionId as string;
  const mission = getMissionById(missionId);
  const exerciseType = MISSION_EXERCISE_MAP[missionId];

  const [score, setScore] = useState<ExerciseScore | null>(null);
  const startTimeRef = useRef(Date.now());

  function handleComplete(correctCount: number, totalItems: number) {
    const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
    const result = scoreExercise({ missionId, correctCount, totalItems, durationSeconds });
    setScore(result);
  }

  // ─── Not found ──────────────────────────────────────────────
  if (!mission || !exerciseType) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[60vh] px-6 text-center">
        <h1 className="text-white font-extrabold text-2xl mb-2">Mission not found</h1>
        <p className="text-white/50 text-sm mb-6">We couldn&apos;t find that mission.</p>
        <Link href="/learner/missions">
          <button className="font-extrabold text-lg text-white rounded-2xl py-4 px-8" style={{ background: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)", boxShadow: "0 5px 0 0 #0A6FA8" }}>
            ← Back to Missions
          </button>
        </Link>
      </div>
    );
  }

  // ─── Score / completion screen ──────────────────────────────
  if (score) {
    const emoji = score.starsEarned === 3 ? "🏆" : score.starsEarned >= 2 ? "⭐" : "🚀";
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[60vh] px-6 text-center font-nunito">
        <div className="text-6xl mb-4" aria-hidden="true">{emoji}</div>
        <h1 className="text-white font-extrabold text-2xl mb-2">Mission Complete!</h1>
        <p className="text-white/60 text-sm font-semibold mb-6">{mission.title}</p>

        {/* Score */}
        <div
          className="rounded-2xl p-5 mb-4 w-full max-w-xs"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p className="text-white/50 text-xs font-bold uppercase tracking-wide mb-2">Your Score</p>
          <p className="text-white font-extrabold text-3xl mb-1">
            {score.correctCount} / {score.totalItems}
          </p>
          <p className="text-white/40 text-sm">{score.percentCorrect}% correct</p>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              size={32}
              strokeWidth={1.5}
              className={n <= score.starsEarned ? "text-[#FFC800] fill-[#FFC800]" : "text-white/15"}
            />
          ))}
        </div>

        {/* Rocket fuel */}
        <div className="flex items-center gap-2 mb-4">
          <Fuel size={18} className="text-[#1CB0F6]" strokeWidth={2} />
          <span className="text-white font-bold text-sm">+{score.rocketFuel} Rocket Fuel</span>
        </div>

        {/* Badge */}
        {score.badge && (
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={18} className="text-[#FFC800]" strokeWidth={2} />
            <span className="text-[#FFC800] font-bold text-sm">Badge earned: Perfect Mission!</span>
          </div>
        )}

        {/* Feedback */}
        <p className="text-white/70 text-sm mb-8 max-w-xs">{score.feedback}</p>

        {/* Actions */}
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <button
            onClick={() => { setScore(null); startTimeRef.current = Date.now(); }}
            className="flex items-center justify-center gap-2 font-extrabold text-base py-4 px-6 rounded-2xl w-full transition-all active:scale-[0.97]"
            style={{ background: "rgba(28,176,246,0.12)", color: "#1CB0F6", border: "2px solid rgba(28,176,246,0.3)" }}
          >
            <RotateCcw size={18} strokeWidth={2} /> Play Again
          </button>
          <button
            onClick={() => router.push("/learner/missions")}
            className="flex items-center justify-center gap-2 font-extrabold text-base text-white py-4 px-6 rounded-2xl w-full transition-all active:scale-[0.97]"
            style={{ background: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)", boxShadow: "0 5px 0 0 #0A6FA8" }}
          >
            Back to Missions <ArrowRight size={18} strokeWidth={2} />
          </button>
        </div>
      </div>
    );
  }

  // ─── Exercise UI ────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full font-nunito">
      {/* Header */}
      <header className="shrink-0 px-5 pt-4 pb-3" style={{ background: "rgba(8,11,34,0.9)", backdropFilter: "blur(12px)" }}>
        <div className="flex items-center gap-3 mb-2">
          <Link href="/learner/missions" className="text-white/40 hover:text-white/70 transition-colors">
            <ChevronLeft size={20} strokeWidth={2} />
          </Link>
          <h1 className="text-white font-extrabold text-lg flex-1 truncate">{mission.title}</h1>
        </div>
        <p className="text-white/50 text-xs font-semibold">{mission.learnerFriendlyInstruction}</p>
      </header>

      {/* Game area */}
      <main className="flex-1 overflow-y-auto px-5 py-6">
        {exerciseType === "letter-sound-blast" && (
          <LetterSoundBlast onComplete={handleComplete} />
        )}
        {exerciseType === "rhyme-rocket" && (
          <RhymeRocket onComplete={handleComplete} />
        )}
        {exerciseType === "sound-tapping" && (
          <SoundTapping onComplete={handleComplete} />
        )}
        {exerciseType === "blend-it" && (
          <BlendIt onComplete={handleComplete} />
        )}
        {exerciseType === "sight-word-flash" && (
          <SightWordFlash onComplete={handleComplete} />
        )}
        {exerciseType === "word-builder" && (
          <WordBuilder onComplete={handleComplete} />
        )}
        {exerciseType === "vocab-explorer" && (
          <VocabExplorer onComplete={handleComplete} />
        )}
      </main>
    </div>
  );
}
