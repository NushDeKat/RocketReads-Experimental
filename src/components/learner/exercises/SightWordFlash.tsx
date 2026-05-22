"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { CheckCircle2, XCircle, ChevronRight, Volume2 } from "lucide-react";
import { SIGHT_WORD_ITEMS, shuffle, buildOptions } from "@/lib/mock-data/exercises";
import { useExerciseAudio } from "@/hooks/useExerciseAudio";

interface Props {
  onComplete: (correctCount: number, totalItems: number) => void;
}

type Phase = "flash" | "pick" | "feedback";

const ROUND_COUNT = 12;
const BASE_FLASH_MS = 1500;
const FLASH_DECAY = 30; // ms faster per round

export function SightWordFlash({ onComplete }: Props) {
  const items = useMemo(() => shuffle([...SIGHT_WORD_ITEMS]).slice(0, ROUND_COUNT), []);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("flash");
  const [options, setOptions] = useState<{ options: string[]; correctIndex: number }>({ options: [], correctIndex: 0 });
  const [selected, setSelected] = useState<number | null>(null);
  const [wordVisible, setWordVisible] = useState(false);

  const audio = useExerciseAudio();
  const item = items[currentIdx];
  const total = items.length;
  const progress = (currentIdx / total) * 100;
  const flashDuration = Math.max(800, BASE_FLASH_MS - currentIdx * FLASH_DECAY);

  // Setup round
  useEffect(() => {
    setPhase("flash");
    setSelected(null);
    setWordVisible(false);
    setOptions(buildOptions(item.word, item.distractors));
  }, [currentIdx, item]);

  // Flash phase — show word, play it, then hide & transition to pick
  useEffect(() => {
    if (phase !== "flash") return;

    const showTimer = setTimeout(() => {
      setWordVisible(true);
      audio.playWord(item.word);
    }, 300);

    const hideTimer = setTimeout(() => {
      setWordVisible(false);
    }, 300 + flashDuration);

    const pickTimer = setTimeout(() => {
      setPhase("pick");
    }, 300 + flashDuration + 400);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      clearTimeout(pickTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx, phase]);

  const handlePick = useCallback(
    (idx: number) => {
      if (phase !== "pick" || selected !== null) return;
      setSelected(idx);
      const correct = idx === options.correctIndex;
      if (correct) setCorrectCount((c) => c + 1);
      audio.playFeedback(correct);
      setPhase("feedback");
    },
    [phase, selected, options, audio]
  );

  const handleNext = useCallback(() => {
    audio.stop();
    if (currentIdx + 1 >= total) {
      onComplete(correctCount, total);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  }, [currentIdx, total, correctCount, onComplete, audio]);

  const handleReplay = useCallback(() => {
    audio.playWord(item.word);
  }, [audio, item]);

  return (
    <div className="flex flex-col items-center max-w-md mx-auto w-full">
      {/* Progress */}
      <div className="w-full mb-6">
        <div className="flex items-center justify-between text-xs font-bold text-white/50 mb-2">
          <span>Word {currentIdx + 1} of {total}</span>
          <span className="text-[#58CC02]">{correctCount} ✓</span>
        </div>
        <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div className="h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #7C5CFF, #1CB0F6)" }} />
        </div>
      </div>

      {/* Instruction */}
      <p className="text-white/60 text-sm font-semibold text-center mb-5">
        {phase === "flash" && "Watch carefully…"}
        {phase === "pick" && (
          <>Which <span className="text-[#FFC800] font-extrabold">word</span> did you see?</>
        )}
        {phase === "feedback" && selected !== null && selected === options.correctIndex && "You got it!"}
        {phase === "feedback" && selected !== null && selected !== options.correctIndex && "Not quite — look at the word again."}
      </p>

      {/* Flash area */}
      <div
        className="w-full rounded-3xl flex items-center justify-center relative overflow-hidden mb-6"
        style={{
          height: 140,
          background: phase === "flash" ? "rgba(124,92,255,0.08)" : "rgba(255,255,255,0.03)",
          border: `2px solid ${phase === "flash" ? "rgba(124,92,255,0.25)" : "rgba(255,255,255,0.06)"}`,
          transition: "all 0.3s ease",
        }}
      >
        {/* Flash word */}
        <span
          className="font-extrabold tracking-wide transition-all duration-300"
          style={{
            fontSize: "3.5rem",
            color: wordVisible ? "#FFFFFF" : "transparent",
            transform: wordVisible ? "scale(1)" : "scale(0.8)",
            opacity: wordVisible ? 1 : 0,
          }}
        >
          {item.word}
        </span>

        {/* Feedback sentence overlay */}
        {phase === "feedback" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <p className="text-white/60 text-sm font-semibold text-center leading-relaxed">
              {item.sentence.split(item.word).map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="text-[#7C5CFF] font-extrabold">{item.word}</span>
                  )}
                </span>
              ))}
            </p>
          </div>
        )}
      </div>

      {/* Option grid */}
      {(phase === "pick" || phase === "feedback") && (
        <div className="grid grid-cols-2 gap-3 w-full mb-5">
          {options.options.map((word, i) => {
            const isSelected = selected === i;
            const isCorrectOption = i === options.correctIndex;
            const showResult = phase === "feedback";

            return (
              <button
                key={i}
                onClick={() => handlePick(i)}
                disabled={phase === "feedback"}
                className="py-4 px-3 rounded-2xl font-extrabold text-lg transition-all duration-200 active:scale-[0.96]"
                style={{
                  background: showResult
                    ? isCorrectOption ? "rgba(88,204,2,0.15)" : isSelected ? "rgba(255,75,75,0.12)" : "rgba(255,255,255,0.04)"
                    : "rgba(255,255,255,0.06)",
                  border: `2px solid ${
                    showResult
                      ? isCorrectOption ? "#58CC02" : isSelected ? "#FF4B4B" : "rgba(255,255,255,0.08)"
                      : "rgba(255,255,255,0.12)"
                  }`,
                  color: showResult
                    ? isCorrectOption ? "#58CC02" : isSelected ? "#FF4B4B" : "rgba(255,255,255,0.3)"
                    : "#FFFFFF",
                  boxShadow: showResult && isCorrectOption ? "0 4px 0 0 rgba(88,204,2,0.3)" : "none",
                  transform: showResult && isCorrectOption ? "translateY(-2px)" : "none",
                }}
              >
                <span className="flex items-center justify-center gap-2">
                  {word}
                  {showResult && isCorrectOption && <CheckCircle2 size={18} strokeWidth={2.5} />}
                  {showResult && isSelected && !isCorrectOption && <XCircle size={18} strokeWidth={2.5} />}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Hear again (pick phase) */}
      {phase === "pick" && (
        <button
          onClick={handleReplay}
          className="flex items-center gap-2 text-sm font-bold text-[#7C5CFF] mb-4 px-4 py-2 rounded-xl transition-all active:scale-95"
          style={{ background: "rgba(124,92,255,0.1)" }}
        >
          <Volume2 size={14} strokeWidth={2} />
          Hear the word again
        </button>
      )}

      {/* Next button */}
      {phase === "feedback" && (
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-all active:scale-[0.97] flex items-center justify-center gap-2"
          style={{
            background: currentIdx + 1 >= total
              ? "linear-gradient(135deg, #58CC02 0%, #4AAF00 100%)"
              : "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)",
            boxShadow: currentIdx + 1 >= total ? "0 5px 0 0 #3F9900" : "0 5px 0 0 #0A6FA8",
          }}
        >
          {currentIdx + 1 >= total ? "See Results" : "Next Word"}
          <ChevronRight size={18} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
