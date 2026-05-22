"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, RotateCcw, Gauge } from "lucide-react";

interface Props {
  text: string;
  onWordChange?: (wordIndex: number) => void;
  onComplete?: () => void;
}

const WPM_OPTIONS = [60, 90, 120, 150, 180] as const;

/**
 * Rapid Serial Visual Presentation (RSVP) reader.
 * Shows one word at a time at a configurable WPM rate.
 */
export function RSVPReader({ text, onWordChange, onComplete }: Props) {
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  const totalWords = words.length;

  const [wpm, setWpm] = useState<number>(90);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const idxRef = useRef(0);

  const msPerWord = Math.round(60000 / wpm);

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startInterval = useCallback(() => {
    stopInterval();
    intervalRef.current = setInterval(() => {
      idxRef.current++;
      if (idxRef.current >= totalWords) {
        stopInterval();
        setIsPlaying(false);
        setCurrentIdx(totalWords - 1);
        onComplete?.();
        return;
      }
      setCurrentIdx(idxRef.current);
      onWordChange?.(idxRef.current);
    }, msPerWord);
  }, [msPerWord, totalWords, stopInterval, onWordChange, onComplete]);

  const handlePlay = useCallback(() => {
    if (currentIdx >= totalWords - 1) {
      // Restart from beginning
      idxRef.current = 0;
      setCurrentIdx(0);
    }
    setIsPlaying(true);
    startInterval();
  }, [currentIdx, totalWords, startInterval]);

  const handlePause = useCallback(() => {
    setIsPlaying(false);
    stopInterval();
  }, [stopInterval]);

  const handleReset = useCallback(() => {
    stopInterval();
    setIsPlaying(false);
    idxRef.current = 0;
    setCurrentIdx(0);
    onWordChange?.(0);
  }, [stopInterval, onWordChange]);

  // Sync idxRef when currentIdx changes externally
  useEffect(() => {
    idxRef.current = currentIdx;
  }, [currentIdx]);

  // Restart interval when WPM changes mid-play
  useEffect(() => {
    if (isPlaying) {
      startInterval();
    }
    return () => stopInterval();
  }, [wpm, isPlaying, startInterval, stopInterval]);

  // Cleanup
  useEffect(() => {
    return () => stopInterval();
  }, [stopInterval]);

  const progress = totalWords > 1 ? (currentIdx / (totalWords - 1)) * 100 : 0;
  const currentWord = words[currentIdx] ?? "";

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      {/* Word display area */}
      <div
        className="w-full rounded-3xl flex items-center justify-center mb-6 relative overflow-hidden"
        style={{
          height: "180px",
          background: "rgba(255,255,255,0.05)",
          border: "2px solid rgba(28,176,246,0.2)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Focus line */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-[2px] h-full opacity-20"
          style={{ background: "linear-gradient(180deg, transparent 20%, #1CB0F6 50%, transparent 80%)" }}
        />
        {/* The word */}
        <span
          className="text-white font-extrabold transition-all duration-100"
          style={{ fontSize: "clamp(2rem, 8vw, 3.5rem)" }}
          key={currentIdx} // Force re-render for animation
        >
          {currentWord}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full mb-4">
        <div className="flex items-center justify-between text-xs font-bold text-white/40 mb-1.5">
          <span>Word {currentIdx + 1} of {totalWords}</span>
          <span>{wpm} WPM</span>
        </div>
        <div
          className="w-full h-2 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.08)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #1CB0F6, #0E8FD4)",
            }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 mb-5">
        <button
          onClick={handleReset}
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
          aria-label="Reset"
        >
          <RotateCcw size={18} className="text-white/60" strokeWidth={2} />
        </button>

        <button
          onClick={isPlaying ? handlePause : handlePlay}
          className="w-16 h-16 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{
            background: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)",
            boxShadow: "0 4px 12px rgba(28,176,246,0.3)",
          }}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause size={24} className="text-white" fill="white" strokeWidth={0} />
          ) : (
            <Play size={24} className="text-white ml-0.5" fill="white" strokeWidth={0} />
          )}
        </button>

        <button
          onClick={() => {}}
          className="w-12 h-12 rounded-full flex items-center justify-center opacity-0 pointer-events-none"
          aria-hidden
        >
          {/* Spacer for symmetry */}
        </button>
      </div>

      {/* WPM selector */}
      <div className="flex items-center gap-2">
        <Gauge size={14} className="text-white/40" strokeWidth={2} />
        <div className="flex items-center gap-1">
          {WPM_OPTIONS.map((option) => (
            <button
              key={option}
              onClick={() => setWpm(option)}
              className="px-3 py-1.5 rounded-full text-xs font-bold transition-all"
              style={{
                background: wpm === option ? "rgba(28,176,246,0.2)" : "rgba(255,255,255,0.05)",
                color: wpm === option ? "#1CB0F6" : "rgba(255,255,255,0.4)",
                border: `1.5px solid ${wpm === option ? "rgba(28,176,246,0.4)" : "rgba(255,255,255,0.08)"}`,
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
