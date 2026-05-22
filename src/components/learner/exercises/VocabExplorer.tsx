"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Volume2, CheckCircle2, XCircle, ChevronRight, BookOpen } from "lucide-react";
import { VOCAB_EXPLORER_ITEMS, shuffle, buildOptions } from "@/lib/mock-data/exercises";
import { useExerciseAudio } from "@/hooks/useExerciseAudio";

interface Props {
  onComplete: (correctCount: number, totalItems: number) => void;
}

type Phase = "introduce" | "match" | "sentence";

export function VocabExplorer({ onComplete }: Props) {
  const items = useMemo(() => shuffle([...VOCAB_EXPLORER_ITEMS]), []);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("introduce");
  const [options, setOptions] = useState<{ options: string[]; correctIndex: number }>({ options: [], correctIndex: 0 });
  const [selected, setSelected] = useState<number | null>(null);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);

  const audio = useExerciseAudio();
  const item = items[currentIdx];
  const total = items.length;
  const progress = (currentIdx / total) * 100;

  // Setup round
  useEffect(() => {
    setPhase("introduce");
    setSelected(null);
    setAnsweredCorrectly(false);
    setOptions(buildOptions(item.definition, item.distractorDefinitions));
  }, [currentIdx, item]);

  // Introduce phase — play word, auto-advance
  useEffect(() => {
    if (phase !== "introduce") return;
    const playTimer = setTimeout(() => {
      audio.playWord(item.word);
    }, 400);
    const advanceTimer = setTimeout(() => {
      setPhase("match");
    }, 2800);
    return () => {
      clearTimeout(playTimer);
      clearTimeout(advanceTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx, phase]);

  const handleMatch = useCallback(
    (idx: number) => {
      if (phase !== "match" || selected !== null) return;
      setSelected(idx);
      const correct = idx === options.correctIndex;
      setAnsweredCorrectly(correct);
      if (correct) setCorrectCount((c) => c + 1);
      audio.playFeedback(correct);

      // Auto-transition to sentence phase after a short pause
      setTimeout(() => setPhase("sentence"), 1200);
    },
    [phase, selected, options, audio]
  );

  const handleSkipIntro = useCallback(() => {
    setPhase("match");
  }, []);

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

  return (
    <div className="flex flex-col items-center max-w-md mx-auto w-full">
      {/* Progress */}
      <div className="w-full mb-6">
        <div className="flex items-center justify-between text-xs font-bold text-white/50 mb-2">
          <span>Word {currentIdx + 1} of {total}</span>
          <span className="text-[#58CC02]">{correctCount} ✓</span>
        </div>
        <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div className="h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #7C5CFF, #CE82FF)" }} />
        </div>
      </div>

      {/* ── PHASE: Introduce ────────────────────────────────── */}
      {phase === "introduce" && (
        <div className="flex flex-col items-center w-full">
          <p className="text-white/60 text-sm font-semibold text-center mb-5">
            Let&apos;s learn a new <span className="text-[#CE82FF] font-extrabold">word</span>!
          </p>

          {/* Word card */}
          <button
            onClick={handlePlayWord}
            className="rounded-3xl px-8 py-8 mb-4 flex flex-col items-center gap-3 w-full transition-all active:scale-[0.97] group"
            style={{
              background: "rgba(124,92,255,0.12)",
              border: "2px solid rgba(124,92,255,0.35)",
            }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center mb-1"
              style={{ background: "rgba(124,92,255,0.2)" }}
            >
              <Volume2 size={24} strokeWidth={2} className="text-[#7C5CFF] animate-pulse" />
            </div>
            <span className="text-white font-extrabold text-4xl tracking-wide">{item.word}</span>
            <span className="text-white/40 text-sm font-semibold">{item.soundHint}</span>
          </button>

          <button
            onClick={handleSkipIntro}
            className="text-white/30 text-xs font-bold px-4 py-2 rounded-lg transition-all hover:text-white/50 active:scale-95"
          >
            I know this word →
          </button>
        </div>
      )}

      {/* ── PHASE: Match ────────────────────────────────────── */}
      {phase === "match" && (
        <div className="flex flex-col items-center w-full">
          <p className="text-white/60 text-sm font-semibold text-center mb-2">
            What does <span className="text-[#CE82FF] font-extrabold">&quot;{item.word}&quot;</span> mean?
          </p>

          {/* Mini word badge */}
          <button
            onClick={handlePlayWord}
            className="flex items-center gap-2 mb-5 px-4 py-2 rounded-xl transition-all active:scale-95 group"
            style={{ background: "rgba(124,92,255,0.1)", border: "1px solid rgba(124,92,255,0.25)" }}
          >
            <Volume2 size={14} strokeWidth={2} className="text-[#7C5CFF] group-hover:text-[#CE82FF]" />
            <span className="text-[#CE82FF] font-extrabold text-lg">{item.word}</span>
          </button>

          {/* Definition options */}
          <div className="flex flex-col gap-2.5 w-full mb-4">
            {options.options.map((def, i) => {
              const isSelected = selected === i;
              const isCorrectOption = i === options.correctIndex;
              const showResult = selected !== null;

              return (
                <button
                  key={i}
                  onClick={() => handleMatch(i)}
                  disabled={selected !== null}
                  className="w-full text-left px-4 py-3.5 rounded-2xl transition-all duration-200 active:scale-[0.98]"
                  style={{
                    background: showResult
                      ? isCorrectOption ? "rgba(88,204,2,0.12)" : isSelected ? "rgba(255,75,75,0.1)" : "rgba(255,255,255,0.03)"
                      : "rgba(255,255,255,0.05)",
                    border: `2px solid ${
                      showResult
                        ? isCorrectOption ? "#58CC02" : isSelected ? "#FF4B4B" : "rgba(255,255,255,0.06)"
                        : "rgba(255,255,255,0.1)"
                    }`,
                  }}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-extrabold mt-0.5"
                      style={{
                        background: showResult
                          ? isCorrectOption ? "rgba(88,204,2,0.2)" : isSelected ? "rgba(255,75,75,0.2)" : "rgba(255,255,255,0.06)"
                          : "rgba(255,255,255,0.08)",
                        color: showResult
                          ? isCorrectOption ? "#58CC02" : isSelected ? "#FF4B4B" : "rgba(255,255,255,0.3)"
                          : "rgba(255,255,255,0.5)",
                      }}
                    >
                      {showResult && isCorrectOption ? <CheckCircle2 size={14} strokeWidth={2.5} /> : showResult && isSelected ? <XCircle size={14} strokeWidth={2.5} /> : String.fromCharCode(65 + i)}
                    </span>
                    <span
                      className="text-sm font-semibold leading-relaxed"
                      style={{
                        color: showResult
                          ? isCorrectOption ? "#58CC02" : isSelected ? "#FF4B4B" : "rgba(255,255,255,0.3)"
                          : "rgba(255,255,255,0.8)",
                      }}
                    >
                      {def}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── PHASE: Sentence ─────────────────────────────────── */}
      {phase === "sentence" && (
        <div className="flex flex-col items-center w-full">
          <div
            className="rounded-2xl px-4 py-3 flex items-center gap-3 w-full mb-5"
            style={{
              background: answeredCorrectly ? "rgba(88,204,2,0.1)" : "rgba(255,75,75,0.08)",
              border: `1px solid ${answeredCorrectly ? "rgba(88,204,2,0.25)" : "rgba(255,75,75,0.2)"}`,
            }}
          >
            {answeredCorrectly ? (
              <CheckCircle2 size={18} className="text-[#58CC02] shrink-0" strokeWidth={2} />
            ) : (
              <XCircle size={18} className="text-[#FF4B4B] shrink-0" strokeWidth={2} />
            )}
            <p className="font-extrabold text-sm" style={{ color: answeredCorrectly ? "#58CC02" : "#FF4B4B" }}>
              {answeredCorrectly ? "You got it!" : "Not quite — here's what it means:"}
            </p>
          </div>

          {/* Definition card */}
          <div
            className="rounded-2xl px-5 py-4 w-full mb-4"
            style={{ background: "rgba(124,92,255,0.08)", border: "1px solid rgba(124,92,255,0.2)" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#CE82FF] font-extrabold text-xl">{item.word}</span>
              <button onClick={handlePlayWord} className="p-1 rounded-lg transition-all active:scale-90" style={{ background: "rgba(124,92,255,0.15)" }}>
                <Volume2 size={14} strokeWidth={2} className="text-[#7C5CFF]" />
              </button>
            </div>
            <p className="text-white/70 text-sm font-semibold leading-relaxed">{item.definition}</p>
          </div>

          {/* Sentence in context */}
          <div
            className="rounded-2xl px-5 py-4 w-full mb-6"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={14} strokeWidth={2} className="text-white/40" />
              <span className="text-white/40 text-xs font-bold uppercase tracking-wide">In the story</span>
            </div>
            <p className="text-white/80 text-base font-semibold leading-relaxed">
              {item.sentence.split(new RegExp(`(${item.word})`, "gi")).map((part, i) =>
                part.toLowerCase() === item.word.toLowerCase() ? (
                  <span key={i} className="text-[#CE82FF] font-extrabold">{part}</span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </p>
          </div>

          {/* Next button */}
          <button
            onClick={handleNext}
            className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-all active:scale-[0.97] flex items-center justify-center gap-2"
            style={{
              background: currentIdx + 1 >= total
                ? "linear-gradient(135deg, #58CC02 0%, #4AAF00 100%)"
                : "linear-gradient(135deg, #7C5CFF 0%, #6B4FD8 100%)",
              boxShadow: currentIdx + 1 >= total ? "0 5px 0 0 #3F9900" : "0 5px 0 0 #5640B5",
            }}
          >
            {currentIdx + 1 >= total ? "See Results" : "Next Word"}
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}
