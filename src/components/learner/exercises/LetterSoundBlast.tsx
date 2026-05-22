"use client";

import { useState, useEffect, useCallback } from "react";
import { Volume2, CheckCircle2, XCircle } from "lucide-react";
import { LETTER_SOUND_ITEMS, buildOptions } from "@/lib/mock-data/exercises";
import { useExerciseAudio } from "@/hooks/useExerciseAudio";

interface Props {
  onComplete: (correctCount: number, totalItems: number) => void;
}

type RoundState = "prompt" | "answered-correct" | "answered-wrong";

export function LetterSoundBlast({ onComplete }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [roundState, setRoundState] = useState<RoundState>("prompt");
  const [options, setOptions] = useState<{ options: string[]; correctIndex: number }>({ options: [], correctIndex: 0 });

  const audio = useExerciseAudio();
  const item = LETTER_SOUND_ITEMS[currentIdx];
  const total = LETTER_SOUND_ITEMS.length;
  const progress = ((currentIdx + 1) / total) * 100;

  // Build shuffled options when item changes
  useEffect(() => {
    setOptions(buildOptions(item.correctWord, item.distractors));
    setRoundState("prompt");
  }, [item]);

  // Auto-play the letter sound when a new round starts
  useEffect(() => {
    if (roundState === "prompt") {
      const timer = setTimeout(() => {
        audio.playText(`The letter ${item.letter} makes the sound: ${item.sound}`);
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
      if (correct) setCorrectCount((c) => c + 1);
      audio.playFeedback(correct);
    },
    [roundState, options.correctIndex, audio]
  );

  function handleNext() {
    audio.stop();
    if (currentIdx + 1 >= total) {
      onComplete(correctCount + (roundState === "answered-correct" ? 0 : 0), total);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  }

  // Fix: count was already updated via handleSelect, just move on
  function handleNextFixed() {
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
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #1CB0F6, #58CC02)" }} />
        </div>
      </div>

      {/* Letter display */}
      <div
        className="w-32 h-32 rounded-3xl flex items-center justify-center mb-4"
        style={{ background: "rgba(28,176,246,0.15)", border: "2px solid rgba(28,176,246,0.3)" }}
      >
        <span className="text-6xl font-extrabold text-[#1CB0F6]">{item.letter.toUpperCase()}</span>
      </div>

      {/* Play sound button */}
      <button
        onClick={() => audio.playText(`The letter ${item.letter} makes the sound: ${item.sound}`)}
        className="flex items-center gap-2 text-sm font-bold text-[#1CB0F6] mb-6 px-4 py-2 rounded-xl transition-all active:scale-95"
        style={{ background: "rgba(28,176,246,0.1)" }}
      >
        <Volume2 size={16} strokeWidth={2} />
        Hear the sound
      </button>

      {/* Instruction */}
      <p className="text-white/70 text-sm font-semibold text-center mb-5">
        Which word starts with the <span className="text-[#1CB0F6] font-extrabold">{item.letter.toUpperCase()}</span> sound?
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
              className="relative p-4 rounded-2xl text-center font-bold text-base transition-all active:scale-[0.96]"
              style={{ background: bg, border: `2px solid ${border}`, color: textColor }}
            >
              {word}
              {roundState !== "prompt" && idx === options.correctIndex && (
                <CheckCircle2 size={16} className="absolute top-2 right-2 text-[#58CC02]" strokeWidth={2} />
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
                ? "Correct! Great job!"
                : `The answer is "${item.correctWord}"`}
            </p>
          </div>

          <button
            onClick={handleNextFixed}
            className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-all active:scale-[0.97]"
            style={{
              background: currentIdx + 1 >= total
                ? "linear-gradient(135deg, #FFC800 0%, #F59E0B 100%)"
                : "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)",
              boxShadow: currentIdx + 1 >= total ? "0 5px 0 0 #B45309" : "0 5px 0 0 #0A6FA8",
            }}
          >
            {currentIdx + 1 >= total ? "See My Results!" : "Next →"}
          </button>
        </div>
      )}
    </div>
  );
}
