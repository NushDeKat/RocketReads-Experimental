"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Volume2, CheckCircle2, XCircle, ChevronRight, Delete } from "lucide-react";
import { WORD_BUILDER_ITEMS, shuffle } from "@/lib/mock-data/exercises";
import { useExerciseAudio } from "@/hooks/useExerciseAudio";

interface Props {
  onComplete: (correctCount: number, totalItems: number) => void;
}

type Phase = "listen" | "build" | "reveal";

const ROUND_COUNT = 10;

const SLOT_COLORS = ["#1CB0F6", "#58CC02", "#FFC800"]; // onset, vowel, coda
const SLOT_LABELS = ["Beginning", "Middle", "End"];

export function WordBuilder({ onComplete }: Props) {
  const items = useMemo(() => shuffle([...WORD_BUILDER_ITEMS]).slice(0, ROUND_COUNT), []);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("listen");
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);
  const [tileLetters, setTileLetters] = useState<string[]>([]);
  const [usedTiles, setUsedTiles] = useState<Set<number>>(new Set());
  const [isCorrect, setIsCorrect] = useState(false);
  const [slotAnimations, setSlotAnimations] = useState<boolean[]>([false, false, false]);
  const [shakeSlots, setShakeSlots] = useState<boolean[]>([false, false, false]);

  const audio = useExerciseAudio();
  const item = items[currentIdx];
  const total = items.length;
  const progress = (currentIdx / total) * 100;
  const correctLetters = [item.onset, item.vowel, item.coda];

  // Setup round
  useEffect(() => {
    setPhase("listen");
    setSlots([null, null, null]);
    setUsedTiles(new Set());
    setIsCorrect(false);
    setSlotAnimations([false, false, false]);
    setShakeSlots([false, false, false]);

    // Build shuffled tile grid: 3 correct + 6 distractors
    const tiles = shuffle([item.onset, item.vowel, item.coda, ...item.distractorLetters]);
    setTileLetters(tiles);
  }, [currentIdx, item]);

  // Listen phase — auto-play word
  useEffect(() => {
    if (phase !== "listen") return;
    const timer = setTimeout(() => {
      audio.playWord(item.word);
      setTimeout(() => setPhase("build"), 1500);
    }, 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx, phase]);

  // Find next empty slot
  const nextEmptySlot = slots.findIndex((s) => s === null);

  const handleTileTap = useCallback(
    (tileIdx: number) => {
      if (phase !== "build" || usedTiles.has(tileIdx)) return;
      if (nextEmptySlot === -1) return; // all slots filled

      const letter = tileLetters[tileIdx];
      setSlots((prev) => {
        const next = [...prev];
        next[nextEmptySlot] = letter;
        return next;
      });
      setUsedTiles((prev) => new Set(prev).add(tileIdx));

      // Bounce animation on the slot
      setSlotAnimations((prev) => {
        const next = [...prev];
        next[nextEmptySlot] = true;
        return next;
      });
      setTimeout(() => {
        setSlotAnimations((prev) => {
          const next = [...prev];
          next[nextEmptySlot] = false;
          return next;
        });
      }, 300);
    },
    [phase, usedTiles, nextEmptySlot, tileLetters]
  );

  const handleSlotTap = useCallback(
    (slotIdx: number) => {
      if (phase !== "build" || slots[slotIdx] === null) return;

      const letter = slots[slotIdx];
      // Find which tile had this letter and free it
      const tileIdx = tileLetters.findIndex((t, i) => t === letter && usedTiles.has(i));
      if (tileIdx !== -1) {
        setUsedTiles((prev) => {
          const next = new Set(prev);
          next.delete(tileIdx);
          return next;
        });
      }

      // Clear this slot and shift subsequent letters down
      setSlots((prev) => {
        const next = [...prev];
        next[slotIdx] = null;
        // Compact: shift letters left to fill gaps
        const filled = next.filter((s) => s !== null);
        return [...filled, ...Array(3 - filled.length).fill(null)];
      });
    },
    [phase, slots, tileLetters, usedTiles]
  );

  const handleCheck = useCallback(() => {
    const correct = slots[0] === item.onset && slots[1] === item.vowel && slots[2] === item.coda;
    setIsCorrect(correct);
    if (correct) setCorrectCount((c) => c + 1);
    audio.playFeedback(correct);

    if (!correct) {
      // Shake incorrect slots
      const shake = slots.map((s, i) => s !== correctLetters[i]);
      setShakeSlots(shake);
      setTimeout(() => {
        setShakeSlots([false, false, false]);
        // Auto-correct after shake
        setSlots([item.onset, item.vowel, item.coda]);
      }, 600);
    }

    setPhase("reveal");
  }, [slots, item, correctLetters, audio]);

  const handlePlayWord = useCallback(() => {
    audio.playWord(item.word);
  }, [audio, item]);

  const handleNext = useCallback(() => {
    audio.stop();
    if (currentIdx + 1 >= total) {
      onComplete(correctCount, total);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  }, [currentIdx, total, correctCount, onComplete, audio]);

  // Check if word is a vowel for tile highlight
  const isVowel = (letter: string) => "aeiou".includes(letter.toLowerCase());

  return (
    <div className="flex flex-col items-center max-w-md mx-auto w-full">
      {/* Progress */}
      <div className="w-full mb-6">
        <div className="flex items-center justify-between text-xs font-bold text-white/50 mb-2">
          <span>Word {currentIdx + 1} of {total}</span>
          <span className="text-[#58CC02]">{correctCount} ✓</span>
        </div>
        <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div className="h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #7C5CFF, #58CC02)" }} />
        </div>
      </div>

      {/* Instruction */}
      <p className="text-white/60 text-sm font-semibold text-center mb-4">
        {phase === "listen" && "Listen to the word…"}
        {phase === "build" && (
          <>Tap letters to <span className="text-[#FFC800] font-extrabold">build</span> the word</>
        )}
        {phase === "reveal" && isCorrect && "Perfect! You built it!"}
        {phase === "reveal" && !isCorrect && "Almost! Here's the right spelling."}
      </p>

      {/* Word card with hint */}
      <button
        onClick={handlePlayWord}
        className="rounded-2xl px-8 py-4 mb-5 flex items-center gap-4 transition-all active:scale-[0.97] group"
        style={{
          background: phase === "listen" ? "rgba(124,92,255,0.15)" : "rgba(255,255,255,0.06)",
          border: `2px solid ${phase === "listen" ? "rgba(124,92,255,0.4)" : "rgba(255,255,255,0.1)"}`,
        }}
      >
        <span className="text-3xl" aria-hidden="true">{item.hint}</span>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all"
          style={{ background: phase === "listen" ? "rgba(124,92,255,0.2)" : "rgba(255,255,255,0.08)" }}
        >
          <Volume2
            size={20}
            strokeWidth={2}
            className={phase === "listen" ? "text-[#7C5CFF] animate-pulse" : "text-white/50 group-hover:text-[#7C5CFF]"}
          />
        </div>
        {phase !== "listen" && (
          <span className="text-white/30 font-bold text-sm">Hear again</span>
        )}
      </button>

      {/* Building slots */}
      <div className="flex items-center gap-3 mb-2 w-full justify-center">
        {slots.map((letter, i) => (
          <button
            key={i}
            onClick={() => handleSlotTap(i)}
            className="relative flex items-center justify-center transition-all duration-200"
            style={{
              width: 72,
              height: 80,
              borderRadius: 18,
              background: letter
                ? phase === "reveal"
                  ? `${SLOT_COLORS[i]}22`
                  : `${SLOT_COLORS[i]}18`
                : "rgba(255,255,255,0.03)",
              border: `3px ${letter ? "solid" : "dashed"} ${
                phase === "reveal"
                  ? isCorrect || slots[i] === correctLetters[i] ? SLOT_COLORS[i] : "#FF4B4B"
                  : letter ? SLOT_COLORS[i] : "rgba(255,255,255,0.15)"
              }`,
              transform: slotAnimations[i]
                ? "scale(1.12) translateY(-4px)"
                : shakeSlots[i]
                ? "translateX(6px)"
                : "scale(1)",
              boxShadow: letter && phase !== "reveal" ? `0 4px 0 0 ${SLOT_COLORS[i]}44` : "none",
              cursor: phase === "build" && letter ? "pointer" : "default",
              animation: shakeSlots[i] ? "shake 0.4s ease-in-out" : "none",
            }}
          >
            {letter ? (
              <span
                className="font-extrabold text-3xl"
                style={{ color: phase === "reveal" && !isCorrect && slots[i] !== correctLetters[i] ? "#FF4B4B" : SLOT_COLORS[i] }}
              >
                {phase === "reveal" && !isCorrect ? correctLetters[i] : letter}
              </span>
            ) : (
              <span className="text-white/15 font-bold text-xs">{SLOT_LABELS[i]}</span>
            )}
          </button>
        ))}
      </div>

      {/* Clear button */}
      {phase === "build" && nextEmptySlot !== 0 && (
        <button
          onClick={() => {
            setSlots([null, null, null]);
            setUsedTiles(new Set());
          }}
          className="flex items-center gap-1.5 text-xs font-bold text-white/40 mb-5 px-3 py-1.5 rounded-lg transition-all active:scale-95 hover:text-white/60"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          <Delete size={12} strokeWidth={2} />
          Clear
        </button>
      )}

      {phase === "build" && nextEmptySlot === 0 && <div className="mb-5" />}

      {/* Letter tile grid */}
      {phase === "build" && (
        <div className="grid grid-cols-3 gap-2.5 w-full mb-5">
          {tileLetters.map((letter, i) => {
            const used = usedTiles.has(i);
            return (
              <button
                key={i}
                onClick={() => handleTileTap(i)}
                disabled={used}
                className="py-3.5 rounded-xl font-extrabold text-xl transition-all duration-150 active:scale-[0.93]"
                style={{
                  background: used
                    ? "rgba(255,255,255,0.02)"
                    : isVowel(letter)
                    ? "rgba(88,204,2,0.12)"
                    : "rgba(255,255,255,0.07)",
                  border: `2px solid ${
                    used
                      ? "rgba(255,255,255,0.04)"
                      : isVowel(letter)
                      ? "rgba(88,204,2,0.3)"
                      : "rgba(255,255,255,0.15)"
                  }`,
                  color: used
                    ? "rgba(255,255,255,0.1)"
                    : isVowel(letter)
                    ? "#58CC02"
                    : "#FFFFFF",
                  boxShadow: used ? "none" : "0 3px 0 0 rgba(255,255,255,0.08)",
                }}
              >
                {letter}
              </button>
            );
          })}
        </div>
      )}

      {/* Check button */}
      {phase === "build" && slots.every((s) => s !== null) && (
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
        <div className="w-full flex flex-col gap-3 mt-3">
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
                {isCorrect ? "Amazing!" : "Not quite"}
              </p>
              <p className="text-white/60 text-xs font-semibold mt-0.5">
                The word is <span className="text-white font-extrabold">&quot;{item.word}&quot;</span> — {item.onset} + {item.vowel} + {item.coda}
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
            {currentIdx + 1 >= total ? "See Results" : "Next Word"}
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* Shake animation keyframes */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  );
}
