"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Volume2, CheckCircle2, XCircle, ChevronRight } from "lucide-react";
import { SOUND_TAP_ITEMS } from "@/lib/mock-data/exercises";
import { useExerciseAudio } from "@/hooks/useExerciseAudio";

interface Props {
  onComplete: (correctCount: number, totalItems: number) => void;
}

type Phase = "listen" | "tap" | "reveal";

const ROUND_COUNT = 8;
const MAX_BOXES = 6;

const BOX_COLORS = [
  "#1CB0F6", "#58CC02", "#FFC800", "#FF9600", "#FF4B4B", "#CE82FF",
];

export function SoundTapping({ onComplete }: Props) {
  const items = useMemo(() => {
    const shuffled = [...SOUND_TAP_ITEMS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, ROUND_COUNT);
  }, []);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("listen");
  const [tapCount, setTapCount] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);
  const [boxAnimations, setBoxAnimations] = useState<boolean[]>([]);

  const audio = useExerciseAudio();
  const item = items[currentIdx];
  const total = items.length;
  const progress = ((currentIdx) / total) * 100;

  useEffect(() => {
    setPhase("listen");
    setTapCount(0);
    setIsCorrect(false);
    setBoxAnimations([]);
  }, [currentIdx]);

  useEffect(() => {
    if (phase === "listen") {
      const timer = setTimeout(() => {
        audio.playWord(item.word);
        setTimeout(() => setPhase("tap"), 1200);
      }, 400);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx, phase]);

  const handleTapBox = useCallback((boxIdx: number) => {
    if (phase !== "tap") return;
    if (boxIdx < tapCount) {
      setTapCount(boxIdx);
      setBoxAnimations((prev) => prev.slice(0, boxIdx));
    } else if (boxIdx === tapCount && tapCount < MAX_BOXES) {
      setTapCount((c) => c + 1);
      setBoxAnimations((prev) => [...prev, true]);
      setTimeout(() => {
        setBoxAnimations((prev) => {
          const next = [...prev];
          if (next[boxIdx] !== undefined) next[boxIdx] = false;
          return next;
        });
      }, 300);
    }
  }, [phase, tapCount]);

  const handleCheck = useCallback(() => {
    const correct = tapCount === item.phonemeCount;
    setIsCorrect(correct);
    if (correct) setCorrectCount((c) => c + 1);
    audio.playFeedback(correct);
    setPhase("reveal");
  }, [tapCount, item, audio]);

  const handlePlayPhoneme = useCallback((idx: number) => {
    if (phase === "reveal") audio.playSound(item.phonemes[idx]);
  }, [phase, item, audio]);

  const handlePlayWord = useCallback(() => {
    audio.playWord(item.word);
  }, [audio, item]);

  const handlePlayAllPhonemes = useCallback(() => {
    audio.playSequence(item.phonemes);
  }, [audio, item]);

  const handleNext = useCallback(() => {
    audio.stop();
    if (currentIdx + 1 >= total) {
      onComplete(correctCount, total);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  }, [currentIdx, total, correctCount, onComplete, audio]);

  return (
    <div className="flex flex-col items-center max-w-md mx-auto w-full">
      {/* Progress */}
      <div className="w-full mb-6">
        <div className="flex items-center justify-between text-xs font-bold text-white/50 mb-2">
          <span>Word {currentIdx + 1} of {total}</span>
          <span className="text-[#58CC02]">{correctCount} ✓</span>
        </div>
        <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div className="h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #1CB0F6, #58CC02)" }} />
        </div>
      </div>

      {/* Instruction */}
      <p className="text-white/60 text-sm font-semibold text-center mb-4">
        {phase === "listen" && "Listen to the word…"}
        {phase === "tap" && (
          <>Tap a box for each <span className="text-[#FFC800] font-extrabold">sound</span> you hear</>
        )}
        {phase === "reveal" && isCorrect && "Perfect! Tap each box to hear the sound"}
        {phase === "reveal" && !isCorrect && (
          <>The word has <span className="text-[#FFC800] font-extrabold">{item.phonemeCount}</span> sounds — tap each box to hear them</>
        )}
      </p>

      {/* Word card */}
      <button
        onClick={handlePlayWord}
        className="rounded-2xl px-8 py-5 mb-6 flex items-center gap-4 transition-all active:scale-[0.97] group"
        style={{
          background: phase === "listen" ? "rgba(28,176,246,0.15)" : "rgba(255,255,255,0.06)",
          border: `2px solid ${phase === "listen" ? "rgba(28,176,246,0.4)" : "rgba(255,255,255,0.1)"}`,
        }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all"
          style={{ background: phase === "listen" ? "rgba(28,176,246,0.2)" : "rgba(255,255,255,0.08)" }}
        >
          <Volume2
            size={22}
            strokeWidth={2}
            className={phase === "listen" ? "text-[#1CB0F6] animate-pulse" : "text-white/50 group-hover:text-[#1CB0F6]"}
          />
        </div>
        <span className="text-white font-extrabold text-3xl tracking-wide">{item.word}</span>
      </button>

      {/* Elkonin Boxes */}
      <div className="flex items-center justify-center gap-2.5 mb-3 w-full">
        {Array.from({ length: MAX_BOXES }).map((_, i) => {
          const isFilled = i < tapCount;
          const isRevealed = phase === "reveal";
          const isCorrectBox = isRevealed && i < item.phonemeCount;
          const isExtraBox = isRevealed && i >= item.phonemeCount && i < tapCount;
          const phonemeText = isRevealed && i < item.phonemeCount ? item.phonemes[i] : null;
          const bouncing = boxAnimations[i];

          return (
            <button
              key={i}
              onClick={() => {
                if (phase === "tap") handleTapBox(i);
                else if (phase === "reveal" && i < item.phonemeCount) handlePlayPhoneme(i);
              }}
              disabled={phase === "listen"}
              className="relative flex items-center justify-center transition-all duration-200"
              style={{
                width: 52, height: 56, borderRadius: 14,
                background: isRevealed
                  ? isCorrectBox ? `${BOX_COLORS[i % BOX_COLORS.length]}22` : isExtraBox ? "rgba(255,75,75,0.12)" : "rgba(255,255,255,0.03)"
                  : isFilled ? `${BOX_COLORS[i % BOX_COLORS.length]}30` : "rgba(255,255,255,0.04)",
                border: `2.5px ${isRevealed && !isCorrectBox && !isExtraBox ? "dashed" : "solid"} ${
                  isRevealed
                    ? isCorrectBox ? BOX_COLORS[i % BOX_COLORS.length] : isExtraBox ? "#FF4B4B" : "rgba(255,255,255,0.08)"
                    : isFilled ? BOX_COLORS[i % BOX_COLORS.length] : "rgba(255,255,255,0.12)"
                }`,
                transform: bouncing ? "scale(1.15) translateY(-4px)" : isFilled && !isRevealed ? "scale(1.05)" : "scale(1)",
                cursor: phase === "tap" ? "pointer" : phase === "reveal" && isCorrectBox ? "pointer" : "default",
                boxShadow: isFilled && !isRevealed ? `0 4px 0 0 ${BOX_COLORS[i % BOX_COLORS.length]}44` : isRevealed && isCorrectBox ? `0 3px 0 0 ${BOX_COLORS[i % BOX_COLORS.length]}44` : "none",
              }}
              aria-label={isRevealed && phonemeText ? `Sound ${i + 1}: ${phonemeText}` : isFilled ? `Box ${i + 1} filled` : `Box ${i + 1}`}
            >
              {isFilled && !isRevealed && (
                <div
                  className="w-8 h-8 rounded-full"
                  style={{
                    background: `linear-gradient(135deg, ${BOX_COLORS[i % BOX_COLORS.length]}, ${BOX_COLORS[i % BOX_COLORS.length]}CC)`,
                    boxShadow: "inset 0 -2px 0 rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.2)",
                  }}
                />
              )}
              {isRevealed && phonemeText && (
                <span className="font-extrabold text-lg" style={{ color: BOX_COLORS[i % BOX_COLORS.length] }}>
                  /{phonemeText}/
                </span>
              )}
              {isExtraBox && <XCircle size={18} className="text-[#FF4B4B]" strokeWidth={2} />}
            </button>
          );
        })}
      </div>

      {/* Tap count */}
      {phase === "tap" && (
        <p className="text-white/40 text-xs font-bold mb-5 tabular-nums">
          {tapCount === 0 ? "Tap the boxes above" : `${tapCount} ${tapCount === 1 ? "sound" : "sounds"}`}
        </p>
      )}

      {/* Hear sounds button */}
      {phase === "reveal" && (
        <button
          onClick={handlePlayAllPhonemes}
          className="flex items-center gap-2 text-sm font-bold text-[#1CB0F6] mb-4 px-4 py-2 rounded-xl transition-all active:scale-95"
          style={{ background: "rgba(28,176,246,0.1)" }}
        >
          <Volume2 size={14} strokeWidth={2} />
          Hear each sound
        </button>
      )}

      {/* Check button */}
      {phase === "tap" && tapCount > 0 && (
        <button
          onClick={handleCheck}
          className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-all active:scale-[0.97]"
          style={{ background: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)", boxShadow: "0 5px 0 0 #0A6FA8" }}
        >
          Check
        </button>
      )}

      {/* Feedback + Next */}
      {phase === "reveal" && (
        <div className="w-full flex flex-col gap-3">
          <div
            className="rounded-2xl px-4 py-3.5 flex items-center gap-3"
            style={{
              background: isCorrect ? "rgba(88,204,2,0.1)" : "rgba(255,75,75,0.08)",
              border: `1px solid ${isCorrect ? "rgba(88,204,2,0.25)" : "rgba(255,75,75,0.2)"}`,
            }}
          >
            {isCorrect ? (
              <CheckCircle2 size={20} className="text-[#58CC02] shrink-0" strokeWidth={2} />
            ) : (
              <XCircle size={20} className="text-[#FF4B4B] shrink-0" strokeWidth={2} />
            )}
            <div>
              <p className="font-extrabold text-sm" style={{ color: isCorrect ? "#58CC02" : "#FF4B4B" }}>
                {isCorrect ? "Awesome!" : "Not quite"}
              </p>
              <p className="text-white/60 text-xs font-semibold mt-0.5">
                &quot;{item.word}&quot; has {item.phonemeCount} sounds: /{item.phonemes.join("/ /")}/
              </p>
            </div>
          </div>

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
            {currentIdx + 1 >= total ? "See My Results!" : "Next Word"}
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}
