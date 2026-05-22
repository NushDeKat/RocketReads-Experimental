"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getStoryById } from "@/lib/mock-data/stories";
import { Bot, Star, MessageCircle, Telescope, BookText, Volume2, ChevronRight } from "lucide-react";

/* ─── Types ──────────────────────────────────────────────────── */
type QuizState = "question" | "correct" | "wrong";

/* ─── Page ───────────────────────────────────────────────────── */
export default function ComprehensionPage() {
  const params  = useParams();
  const router  = useRouter();
  const storyId = params.storyId as string;
  const story   = getStoryById(storyId);

  const [questionIdx, setQuestionIdx] = useState(0);
  const [selected,    setSelected]    = useState<number | null>(null);
  const [quizState,   setQuizState]   = useState<QuizState>("question");
  const [score,       setScore]       = useState(0);

  /* ── Not found ─────────────────────────────────────────────── */
  if (!story) {
    return (
      <div
        className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center font-nunito"
        style={{ background: "linear-gradient(160deg, #0D1B36 0%, #1A2B50 100%)" }}
      >
        <div className="flex justify-center mb-5"><Telescope size={64} className="text-white/30" strokeWidth={1.2} aria-hidden="true" /></div>
        <h1 className="text-white font-extrabold text-3xl mb-2">Story not found</h1>
        <button
          onClick={() => router.push("/learner/missions")}
          className="font-extrabold text-lg text-white rounded-2xl py-4 px-8 mt-6 transition-all hover:brightness-110"
          style={{
            background: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)",
            boxShadow: "0 5px 0 0 #0A6FA8",
          }}
        >
          ← Back to Missions
        </button>
      </div>
    );
  }

  /* ── No questions ──────────────────────────────────────────── */
  const questions = story.comprehensionQuestions;
  if (!questions || questions.length === 0) {
    return (
      <div
        className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center font-nunito"
        style={{ background: "linear-gradient(160deg, #0D1B36 0%, #1A2B50 100%)" }}
      >
        <div className="flex justify-center mb-5"><BookText size={64} className="text-white/30" strokeWidth={1.2} aria-hidden="true" /></div>
        <h1 className="text-white font-extrabold text-2xl mb-2">No questions yet</h1>
        <p className="text-white/50 text-base mb-8">This story doesn&apos;t have questions yet.</p>
        <button
          onClick={() => router.push("/learner/missions")}
          className="font-extrabold text-lg text-white rounded-2xl py-4 px-8 transition-all hover:brightness-110"
          style={{
            background: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)",
            boxShadow: "0 5px 0 0 #0A6FA8",
          }}
        >
          ← Back to Missions
        </button>
      </div>
    );
  }

  /* ── Derived ───────────────────────────────────────────────── */
  const totalQ    = questions.length;
  const isLast    = questionIdx === totalQ - 1;
  const currentQ  = questions[questionIdx];
  const progress  = ((questionIdx + 1) / totalQ) * 100;
  const isCorrect = quizState === "correct";
  const isWrong   = quizState === "wrong";

  /* ── Handlers ──────────────────────────────────────────────── */
  function handleSelect(idx: number) {
    if (quizState !== "question") return; // locked after answer
    setSelected(idx);
    const correct = idx === currentQ.correctAnswer;
    setQuizState(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);
  }

  function handleContinue() {
    if (isLast) {
      // Navigate to reward moment (Prompt 29), passing score via query param
      router.push(`/learner/read/${storyId}/reward?score=${score + (isCorrect ? 0 : 0)}&total=${totalQ}`);
    } else {
      setQuestionIdx((i) => i + 1);
      setSelected(null);
      setQuizState("question");
    }
  }

  /* ── Option card colours ───────────────────────────────────── */
  function optionStyle(idx: number): React.CSSProperties {
    if (quizState === "question") {
      return {
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(12px)",
        border: "2.5px solid rgba(28,176,246,0.2)",
      };
    }
    if (idx === currentQ.correctAnswer) {
      return {
        background: "#ECFBE4",
        border: "2.5px solid #58CC02",
        boxShadow: "0 2px 12px rgba(88,204,2,0.2)",
      };
    }
    if (idx === selected && idx !== currentQ.correctAnswer) {
      return {
        background: "rgba(255,107,107,0.15)",
        border: "2.5px solid #FF6B6B",
      };
    }
    return {
      background: "rgba(255,255,255,0.04)",
      border: "2.5px solid rgba(255,255,255,0.08)",
      opacity: 0.5,
    };
  }

  function optionTextColor(idx: number): string {
    if (quizState === "question") return "rgba(255,255,255,0.9)";
    if (idx === currentQ.correctAnswer) return "#2E7D00";
    if (idx === selected && idx !== currentQ.correctAnswer) return "#FF8080";
    return "rgba(255,255,255,0.5)";
  }

  function optionIcon(idx: number): string | null {
    if (quizState === "question") return null;
    if (idx === currentQ.correctAnswer) return "·";
    if (idx === selected && idx !== currentQ.correctAnswer) return "×";
    return null;
  }

  /* ── Render ────────────────────────────────────────────────── */
  return (
    <div
      className="fixed inset-0 z-[60] flex font-nunito overflow-hidden"
      style={{ background: "linear-gradient(160deg, #080B22 0%, #111540 30%, #0D1F4A 65%, #0A1228 100%)" }}
    >

      <div className="flex-1 flex flex-col overflow-hidden">
      {/* ── Top bar ─────────────────────────────────────────── */}
      <header
        className="shrink-0 px-5 pt-5 pb-3 flex items-center gap-3"
        style={{ borderBottom: "1px solid rgba(124,92,255,0.15)" }}
      >
        <button
          onClick={() => router.push("/learner/missions")}
          className="shrink-0 w-9 h-9 flex items-center justify-center rounded-xl text-white/40 hover:text-white/70 transition-colors font-bold text-lg"
          aria-label="Back to Missions"
        >
          ×
        </button>
        <div className="flex-1 min-w-0">
          <p className="font-extrabold text-white text-sm truncate">{story.title}</p>
          <p className="text-white/40 text-xs font-semibold">
            Story Questions · {questionIdx + 1} of {totalQ}
          </p>
        </div>
        <span
          className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-full"
          style={{ background: "rgba(124,92,255,0.15)", color: "#9B7BFF", border: "1px solid rgba(124,92,255,0.3)" }}
        >
          Questions
        </span>
      </header>

      {/* ── Progress bar ────────────────────────────────────── */}
      <div
        className="shrink-0 h-2.5 mx-5 mt-1 rounded-full overflow-hidden"
          style={{ background: "rgba(124,92,255,0.12)" }}
        role="progressbar"
        aria-valuenow={questionIdx + 1}
        aria-valuemin={1}
        aria-valuemax={totalQ}
        aria-label={`Question ${questionIdx + 1} of ${totalQ}`}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, #7C5CFF, #5B3FE0)",
          }}
        />
      </div>

      {/* ── Scrollable main ──────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto px-5 pb-6 pt-4 flex flex-col gap-4 max-w-xl mx-auto w-full">

        {/* Co-Pilot + instruction */}
        <div className="flex items-start gap-3">
          <Bot size={28} className="text-[#7C5CFF] shrink-0 animate-float" style={{ animationDelay: "0.3s" }} strokeWidth={1.5} aria-hidden="true" />
          <div
            className="flex-1 rounded-3xl rounded-tl-sm px-4 py-3 relative"
            style={{ background: "rgba(124,92,255,0.15)", border: "1px solid rgba(124,92,255,0.3)" }}
          >
            <div
              className="absolute -left-2.5 top-3.5 w-0 h-0 pointer-events-none"
              style={{
                borderTop: "7px solid transparent",
                borderBottom: "7px solid transparent",
                borderRight: "9px solid rgba(124,92,255,0.15)",
              }}
              aria-hidden="true"
            />
            <p className="text-[#9B7BFF] font-bold text-sm leading-snug">
              {quizState === "correct"
                ? "Great! You remembered the story."
                : quizState === "wrong"
                ? "Almost. Let's think about the story again."
                : "Think about what happened in the story."}
            </p>
            <p className="text-[#9B7BFF]/50 text-xs font-semibold mt-0.5">Cosmo · Co-Pilot</p>
          </div>
        </div>

        {/* Audio helper */}
        <button
          className="flex items-center justify-center gap-2 font-bold text-sm py-3 px-5 rounded-2xl w-full transition-all hover:brightness-105 active:scale-[0.98]"
          style={{
            background: "rgba(124,92,255,0.15)",
            color: "#9B7BFF",
            border: "2px solid rgba(124,92,255,0.3)",
          }}
          aria-label="Listen to the question"
        >
          <Volume2 size={16} strokeWidth={1.8} aria-hidden="true" />
          Listen to the question
        </button>

        {/* Question text */}
        <div
          className="rounded-3xl px-6 py-7"
          style={{
            background: "rgba(255,255,255,0.07)",
            backdropFilter: "blur(12px)",
            border: "2px solid rgba(124,92,255,0.2)",
          }}
        >
          <p
            className="font-extrabold text-white text-center leading-snug"
            style={{ fontSize: "1.3rem", lineHeight: "1.9rem" }}
          >
            {currentQ.question}
          </p>
        </div>

        {/* Answer options */}
        <div className="flex flex-col gap-3" role="list" aria-label="Answer options">
          {currentQ.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={quizState !== "question"}
              role="listitem"
              aria-pressed={selected === idx}
              className="w-full text-left px-5 py-5 rounded-3xl font-extrabold text-base flex items-center gap-3 transition-all duration-200 active:scale-[0.98] disabled:cursor-default"
              style={optionStyle(idx)}
            >
              {/* Letter label A B C D */}
              <span
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-sm"
                style={{
                  background: quizState === "question"
                    ? "rgba(28,176,246,0.15)"
                    : idx === currentQ.correctAnswer
                    ? "rgba(88,204,2,0.2)"
                    : idx === selected
                    ? "rgba(255,107,107,0.2)"
                    : "rgba(255,255,255,0.06)",
                  color: optionTextColor(idx),
                }}
                aria-hidden="true"
              >
                {optionIcon(idx) ?? String.fromCharCode(65 + idx)}
              </span>
              <span style={{ color: optionTextColor(idx) }}>{opt}</span>
            </button>
          ))}
        </div>

        {/* Feedback bar — slide in after answer */}
        {quizState !== "question" && (
          <div
            className="rounded-3xl px-5 py-4 flex items-center gap-3"
            style={{
              background: isCorrect ? "#ECFBE4" : "#FFF0F0",
              border: isCorrect ? "2px solid rgba(88,204,2,0.4)" : "2px solid rgba(255,107,107,0.35)",
            }}
            role="alert"
            aria-live="polite"
          >
            <span className="text-2xl shrink-0" aria-hidden="true">{isCorrect ? <Star size={20} className="text-[#FFC800]" strokeWidth={1.5} aria-hidden="true" /> : <MessageCircle size={20} className="text-white/50" strokeWidth={1.5} aria-hidden="true" />}</span>
            <div>
              <p
                className="font-extrabold text-sm"
                style={{ color: isCorrect ? "#2E7D00" : "#C0392B" }}
              >
                {isCorrect ? "Correct!" : "Not quite"}
              </p>
              <p
                className="text-xs font-semibold mt-0.5"
                style={{ color: isCorrect ? "#2E7D00" : "#C0392B", opacity: 0.75 }}
              >
                {isCorrect
                  ? "Great! You remembered the story."
                  : `The answer is: ${currentQ.options[currentQ.correctAnswer]}`}
              </p>
            </div>
          </div>
        )}

      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer
        className="shrink-0 px-5 py-4"
        style={{
          paddingBottom: "max(env(safe-area-inset-bottom, 0px), 16px)",
        background: "rgba(8,11,34,0.9)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Waiting placeholder */}
          <div
            className="w-full h-14 rounded-3xl flex items-center justify-center font-extrabold text-base"
            style={{ background: "rgba(124,92,255,0.08)", color: "rgba(155,123,255,0.5)", opacity: quizState === "question" ? 1 : 0 }}
            aria-hidden="true"
          >
            Choose an answer above
          </div>
      </footer>
      </div>{/* end inner column */}

      {/* ── Right-side Next button ────────────────────────────── */}
      {quizState !== "question" ? (
        <button
          onClick={handleContinue}
          className="w-[72px] shrink-0 flex flex-col items-center justify-center gap-2 transition-all active:brightness-90 select-none"
          style={{
            background: isLast
              ? "linear-gradient(180deg, #B88500 0%, #FFC800 50%, #B88500 100%)"
              : "linear-gradient(180deg, #3D28B3 0%, #7C5CFF 50%, #3D28B3 100%)",
            borderLeft: "2px solid rgba(255,255,255,0.10)",
          }}
          aria-label={isLast ? "See your results" : "Next question"}
        >
          <ChevronRight size={40} className="text-white" strokeWidth={2.5} />
          <span className="text-white/70 font-extrabold text-[10px] uppercase tracking-widest">
            {isLast ? "Done" : "Next"}
          </span>
        </button>
      ) : (
        <div
          className="w-[72px] shrink-0"
          style={{ background: "rgba(255,255,255,0.02)", borderLeft: "1px solid rgba(255,255,255,0.05)" }}
        />
      )}
    </div>
  );
}
