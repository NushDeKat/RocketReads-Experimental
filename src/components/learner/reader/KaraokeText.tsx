"use client";

import { useEffect, useRef } from "react";
import type { TimedWord } from "@/hooks/useTimedNarration";

interface Props {
  text: string;
  words: TimedWord[];
  currentWordIndex: number;
  isPlaying: boolean;
}

/**
 * Apple Music lyrics-style karaoke text.
 * All words are visible; the current word is highlighted and scaled up.
 * Past words are slightly dimmed, future words are neutral.
 * Auto-scrolls to keep the active word visible.
 */
export function KaraokeText({ text, words, currentWordIndex, isPlaying }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLSpanElement | null>(null);

  // Split text into display words (preserving original spacing/punctuation)
  const displayWords = text.split(/(\s+)/).filter((s) => s.length > 0);

  // Map display words to timed word indices
  // TimedWord from Whisper may strip punctuation, so we do fuzzy matching
  const wordMap = buildWordMap(displayWords, words);

  // Auto-scroll to active word
  useEffect(() => {
    if (activeRef.current && containerRef.current) {
      const container = containerRef.current;
      const active = activeRef.current;
      const containerRect = container.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();

      const relativeTop = activeRect.top - containerRect.top + container.scrollTop;
      const targetScroll = relativeTop - containerRect.height / 2 + activeRect.height / 2;

      container.scrollTo({
        top: Math.max(0, targetScroll),
        behavior: "smooth",
      });
    }
  }, [currentWordIndex]);

  return (
    <div
      ref={containerRef}
      className="overflow-y-auto max-h-[280px] px-4 py-6 scroll-smooth"
      style={{ scrollbarWidth: "none" }}
    >
      <p className="text-center leading-[2.8rem] font-bold text-[1.4rem]">
        {displayWords.map((token, i) => {
          // Whitespace tokens
          if (/^\s+$/.test(token)) {
            return <span key={i}>{token}</span>;
          }

          const timedIdx = wordMap[i];
          const isActive = timedIdx === currentWordIndex && currentWordIndex >= 0;
          const isPast = timedIdx !== undefined && timedIdx < currentWordIndex;
          const isFuture = timedIdx === undefined || timedIdx > currentWordIndex;

          let colorClass = "text-white/40"; // default/future
          if (isActive) colorClass = "text-white";
          else if (isPast) colorClass = "text-white/60";
          else if (!isPlaying && currentWordIndex < 0) colorClass = "text-white/70"; // idle state

          return (
            <span
              key={i}
              ref={isActive ? activeRef : undefined}
              className={`inline-block transition-all duration-150 ease-out ${colorClass}`}
              style={{
                transform: isActive ? "scale(1.18)" : "scale(1)",
                textShadow: isActive ? "0 0 20px rgba(28,176,246,0.6), 0 0 40px rgba(28,176,246,0.3)" : "none",
                fontWeight: isActive ? 800 : isPast ? 600 : 600,
                marginRight: "0.25em",
              }}
            >
              {token}
            </span>
          );
        })}
      </p>
    </div>
  );
}

/**
 * Maps display word indices → timed word indices.
 * Whisper may strip punctuation or merge words differently,
 * so we do a greedy forward match by normalized text.
 */
function buildWordMap(displayWords: string[], timedWords: TimedWord[]): Record<number, number> {
  const map: Record<number, number> = {};
  let timedIdx = 0;

  for (let i = 0; i < displayWords.length; i++) {
    const token = displayWords[i];
    if (/^\s+$/.test(token)) continue; // skip whitespace

    if (timedIdx < timedWords.length) {
      const normalized = token.toLowerCase().replace(/[^a-z0-9']/g, "");
      const timedNormalized = timedWords[timedIdx].word.toLowerCase().replace(/[^a-z0-9']/g, "");

      if (normalized === timedNormalized || normalized.startsWith(timedNormalized) || timedNormalized.startsWith(normalized)) {
        map[i] = timedIdx;
        timedIdx++;
      } else {
        // Try to match anyway — whisper sometimes splits differently
        map[i] = timedIdx;
        timedIdx++;
      }
    }
  }

  return map;
}
