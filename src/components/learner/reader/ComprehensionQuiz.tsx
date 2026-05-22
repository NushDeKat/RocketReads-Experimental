"use client";

import { useState } from "react";
import type { ComprehensionQuestion } from "@/lib/mock-data/stories";
import { CheckCircle2, XCircle, ChevronRight, BookOpen } from "lucide-react";

const TYPE_ICON: Record<string, string> = {
  literal: "📖",
  vocabulary: "📝",
  inference: "🤔",
  sequencing: "🔢",
  retelling: "🗣️",
};

const OPTION_LABELS = ["A", "B", "C", "D"];

interface Props {
  questions: ComprehensionQuestion[];
  storyTitle: string;
  onComplete: (correct: number, total: number) => void;
}

export function ComprehensionQuiz({ questions, storyTitle, onComplete }: Props) {
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const q = questions[qIdx];
  const isLast = qIdx === questions.length - 1;
  const progress = ((qIdx + 1) / questions.length) * 100;

  function handleSelect(optionIdx: number) {
    if (answered) return;
    setSelected(optionIdx);
    setAnswered(true);
    if (optionIdx === q.correctAnswer) {
      setCorrectCount((c) => c + 1);
    }
  }

  function handleNext() {
    if (isLast) {
      const finalCorrect = selected === q.correctAnswer ? correctCount : correctCount;
      onComplete(finalCorrect, questions.length);
    } else {
      setQIdx((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    }
  }

  function optionStyle(optionIdx: number) {
    if (!answered) {
      return {
        background: "rgba(255,255,255,0.06)",
        border: "2px solid rgba(255,255,255,0.1)",
      };
    }
    if (optionIdx === q.correctAnswer) {
      return {
        background: "rgba(88,204,2,0.15)",
        border: "2px solid rgba(88,204,2,0.5)",
      };
    }
    if (optionIdx === selected && optionIdx !== q.correctAnswer) {
      return {
        background: "rgba(255,75,75,0.15)",
        border: "2px solid rgba(255,75,75,0.5)",
      };
    }
    return {
      background: "rgba(255,255,255,0.03)",
      border: "2px solid rgba(255,255,255,0.06)",
      opacity: 0.5,
    };
  }

  function optionLabelColor(optionIdx: number) {
    if (!answered) return "text-[#1CB0F6]";
    if (optionIdx === q.correctAnswer) return "text-[#58CC02]";
    if (optionIdx === selected) return "text-[#FF4B4B]";
    return "text-white/20";
  }

  function optionTextColor(optionIdx: number) {
    if (!answered) return "text-white/90";
    if (optionIdx === q.correctAnswer) return "text-[#58CC02]";
    if (optionIdx === selected) return "text-[#FF4B4B]";
    return "text-white/20";
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto font-nunito px-5 py-6 max-w-md mx-auto w-full">
      {/* Header */}
      <div className="text-center mb-2">
        <div className="flex items-center justify-center gap-2 mb-1">
          <BookOpen size={20} className="text-[#1CB0F6]" strokeWidth={2} />
          <h1 className="text-white font-extrabold text-lg">Comprehension Check</h1>
        </div>
        <p className="text-white/40 text-xs font-semibold">{storyTitle}</p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="flex-1 h-2.5 rounded-full overflow-hidden"
          style={{ background: "rgba(28,176,246,0.12)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #1CB0F6, #0E8FD4)",
            }}
          />
        </div>
        <span className="text-white/40 text-xs font-bold shrink-0">
          {qIdx + 1} / {questions.length}
        </span>
      </div>

      {/* Question card */}
      <div
        className="rounded-2xl px-5 py-5 mb-4"
        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
      >
        <div className="flex items-start gap-2">
          <span className="text-xl shrink-0" aria-hidden="true">{TYPE_ICON[q.type] ?? "📖"}</span>
          <p className="text-white font-bold text-base leading-relaxed">{q.question}</p>
        </div>
      </div>

      {/* Options */}
      <div className="flex flex-col gap-2.5 mb-4">
        {q.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            disabled={answered}
            className="rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all active:scale-[0.98] disabled:cursor-default"
            style={optionStyle(i)}
          >
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0 ${optionLabelColor(i)}`}
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              {OPTION_LABELS[i]}
            </span>
            <span className={`font-semibold text-sm leading-snug flex-1 ${optionTextColor(i)}`}>
              {option}
            </span>
            {answered && i === q.correctAnswer && (
              <CheckCircle2 size={18} className="text-[#58CC02] shrink-0" />
            )}
            {answered && i === selected && i !== q.correctAnswer && (
              <XCircle size={18} className="text-[#FF4B4B] shrink-0" />
            )}
          </button>
        ))}
      </div>

      {/* Explanation (after answering) */}
      {answered && (
        <div
          className="rounded-2xl px-4 py-3.5 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300"
          style={{
            background: selected === q.correctAnswer
              ? "rgba(88,204,2,0.08)"
              : "rgba(255,200,0,0.08)",
            border: `1px solid ${selected === q.correctAnswer ? "rgba(88,204,2,0.2)" : "rgba(255,200,0,0.2)"}`,
          }}
        >
          <p className="font-bold text-xs mb-1" style={{ color: selected === q.correctAnswer ? "#58CC02" : "#FFC800" }}>
            {selected === q.correctAnswer ? "Correct! 🎉" : "Not quite — here's why:"}
          </p>
          <p className="text-white/70 text-xs font-semibold leading-relaxed">{q.explanation}</p>
        </div>
      )}

      {/* Next / See Results button */}
      {answered && (
        <div className="mt-auto pt-4">
          <button
            onClick={handleNext}
            className="w-full font-extrabold text-base text-white rounded-2xl py-4 transition-all hover:brightness-110 flex items-center justify-center gap-2"
            style={{
              background: isLast
                ? "linear-gradient(135deg, #58CC02 0%, #4AAF00 100%)"
                : "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)",
              boxShadow: isLast ? "0 4px 0 0 #3F9900" : "0 4px 0 0 #0A6FA8",
            }}
          >
            {isLast ? "See Results" : "Next Question"}
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}
