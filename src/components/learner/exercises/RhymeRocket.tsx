"use client";

import { useState, useEffect, useCallback } from "react";
import { Volume2, Rocket, CheckCircle2, XCircle } from "lucide-react";
import { RHYME_ITEMS, buildOptions } from "@/lib/mock-data/exercises";
import { useExerciseAudio } from "@/hooks/useExerciseAudio";

interface Props {
  onComplete: (correctCount: number, totalItems: number) => void;
}

type RoundState = "prompt" | "answered-correct" | "answered-wrong";

export function RhymeRocket({ onComplete }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [roundState, setRoundState] = useState<RoundState>("prompt");
  const [options, setOptions] = useState<{ options: string[]; correctIndex: number }>({ options: [], correctIndex: 0 });
  const [rocketLaunch, setRocketLaunch] = useState(false);

  const audio = useExerciseAudio();
  const item = RHYME_ITEMS[currentIdx];
  const total = RHYME_ITEMS.length;
  const progress = ((currentIdx + 1) / total) * 100;

  useEffect(() => {
    setOptions(buildOptions(item.correctRhyme, item.distractors));
    setRoundState("prompt");
    setRocketLaunch(false);
  }, [item]);

  // Auto-play the target word
  useEffect(() => {
    if (roundState === "prompt") {
      const timer = setTimeout(() => {
        audio.playWord(item.targetWord);
      }, 300);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx, roundState]);

  const handleSelect = useCallback(
    (idx: number) => {
      if (roundState !== "prompt") return;
      const correct = idx === options.correctIndex;
      setRoundState(correct ? "answered-correct" : "answered-wrong");
      if (correct) {
        setCorrectCount((c) => c + 1);
        setRocketLaunch(true);
      }
      audio.playFeedback(correct);
    },
    [roundState, options.correctIndex, audio]
  );

  function handleNext() {
    audio.stop();
    if (currentIdx + 1 >= total) {
      onComplete(correctCount, total);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  }

  return (
    <div className="flex flex-col items-center max-w-md mx-auto w-full">
      {/* Progress */}
      <div className="w-full mb-6">
        <div className="flex items-center justify-between text-xs font-bold text-white/50 mb-2">
          <span>Question {currentIdx + 1} of {total}</span>
          <span>{correctCount} correct</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #7C5CFF, #1CB0F6)" }} />
        </div>
      </div>

      {/* Rocket animation */}
      <div className="relative w-20 h-20 mb-2">
        <Rocket
          size={48}
          strokeWidth={1.5}
          className={`text-[#7C5CFF] transition-all duration-700 ${rocketLaunch ? "translate-y-[-40px] scale-125 opacity-0" : ""}`}
          style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) ${rocketLaunch ? "translateY(-40px) scale(1.25)" : ""}` }}
        />
      </div>

      {/* Target word */}
      <div
        className="rounded-2xl px-8 py-5 mb-3"
        style={{ background: "rgba(124,92,255,0.15)", border: "2px solid rgba(124,92,255,0.3)" }}
      >
        <p className="text-white font-extrabold text-3xl text-center">{item.targetWord}</p>
      </div>

      {/* Play button */}
      <button
        onClick={() => audio.playWord(item.targetWord)}
        className="flex items-center gap-2 text-sm font-bold text-[#7C5CFF] mb-5 px-4 py-2 rounded-xl transition-all active:scale-95"
        style={{ background: "rgba(124,92,255,0.1)" }}
      >
        <Volume2 size={16} strokeWidth={2} />
        Hear the word
      </button>

      {/* Instruction */}
      <p className="text-white/70 text-sm font-semibold text-center mb-5">
        Which word <span className="text-[#7C5CFF] font-extrabold">rhymes</span> with &quot;{item.targetWord}&quot;?
      </p>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3 w-full mb-6">
        {options.options.map((word, idx) => {
          let bg = "rgba(255,255,255,0.06)";
          let border = "rgba(255,255,255,0.1)";
          let textColor = "rgba(255,255,255,0.85)";

          if (roundState !== "prompt") {
            if (idx === options.correctIndex) {
              bg = "rgba(88,204,2,0.15)";
              border = "#58CC02";
              textColor = "#58CC02";
            } else if (roundState === "answered-wrong") {
              bg = "rgba(255,107,107,0.08)";
              border = "rgba(255,255,255,0.05)";
              textColor = "rgba(255,255,255,0.3)";
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={roundState !== "prompt"}
              className="p-4 rounded-2xl text-center font-bold text-base transition-all active:scale-[0.96]"
              style={{ background: bg, border: `2px solid ${border}`, color: textColor }}
            >
              {word}
              {roundState !== "prompt" && idx === options.correctIndex && (
                <CheckCircle2 size={14} className="inline ml-2 text-[#58CC02]" strokeWidth={2} />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback + Next */}
      {roundState !== "prompt" && (
        <div className="w-full">
          <div
            className="rounded-2xl p-4 mb-4 flex items-center gap-3"
            style={{
              background: roundState === "answered-correct" ? "rgba(88,204,2,0.12)" : "rgba(255,107,107,0.12)",
              border: `1px solid ${roundState === "answered-correct" ? "rgba(88,204,2,0.3)" : "rgba(255,107,107,0.3)"}`,
            }}
          >
            {roundState === "answered-correct" ? (
              <CheckCircle2 size={20} className="text-[#58CC02] shrink-0" strokeWidth={2} />
            ) : (
              <XCircle size={20} className="text-[#FF6B6B] shrink-0" strokeWidth={2} />
            )}
            <p className="text-sm font-bold" style={{ color: roundState === "answered-correct" ? "#58CC02" : "#FF6B6B" }}>
              {roundState === "answered-correct"
                ? `Yes! "${item.targetWord}" and "${item.correctRhyme}" rhyme!`
                : `"${item.targetWord}" rhymes with "${item.correctRhyme}"`}
            </p>
          </div>

          <button
            onClick={handleNext}
            className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-all active:scale-[0.97]"
            style={{
              background: currentIdx + 1 >= total
                ? "linear-gradient(135deg, #FFC800 0%, #F59E0B 100%)"
                : "linear-gradient(135deg, #7C5CFF 0%, #5A3FCC 100%)",
              boxShadow: currentIdx + 1 >= total ? "0 5px 0 0 #B45309" : "0 5px 0 0 #3D2A99",
            }}
          >
            {currentIdx + 1 >= total ? "See My Results!" : "Next →"}
          </button>
        </div>
      )}
    </div>
  );
}
