"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface TimedWord {
  word: string;
  start: number;
  end: number;
}

interface TimedNarrationState {
  isLoading: boolean;
  isPlaying: boolean;
  error: string | null;
  words: TimedWord[];
  currentWordIndex: number;
  progress: number; // 0-1
}

/**
 * Hook that plays TTS audio with word-level timing data.
 * Uses /api/ai/tts-timed to get both audio and word timestamps,
 * then tracks playback position to expose currentWordIndex in real-time.
 */
export function useTimedNarration() {
  const [state, setState] = useState<TimedNarrationState>({
    isLoading: false,
    isPlaying: false,
    error: null,
    words: [],
    currentWordIndex: -1,
    progress: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const rafRef = useRef<number | null>(null);
  const wordsRef = useRef<TimedWord[]>([]);

  // Animation frame loop — syncs currentWordIndex to audio.currentTime
  const startTracking = useCallback(() => {
    const tick = () => {
      const audio = audioRef.current;
      if (!audio || audio.paused) return;

      const t = audio.currentTime;
      const duration = audio.duration || 1;
      const words = wordsRef.current;

      // Binary-ish search for current word
      let idx = -1;
      for (let i = 0; i < words.length; i++) {
        if (t >= words[i].start && t < words[i].end) {
          idx = i;
          break;
        }
        // If we're between words (gap), show the next word about to come
        if (t >= words[i].end && i + 1 < words.length && t < words[i + 1].start) {
          idx = i;
          break;
        }
      }
      // If past all words, show last
      if (idx === -1 && words.length > 0 && t >= words[words.length - 1].start) {
        idx = words.length - 1;
      }

      setState((s) => ({
        ...s,
        currentWordIndex: idx,
        progress: Math.min(t / duration, 1),
      }));

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const stopTracking = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const cleanup = useCallback(() => {
    stopTracking();
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute("src");
      audioRef.current = null;
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, [stopTracking]);

  const play = useCallback(
    async (text: string, voice: string = "nova") => {
      cleanup();
      wordsRef.current = [];
      setState({
        isLoading: true,
        isPlaying: false,
        error: null,
        words: [],
        currentWordIndex: -1,
        progress: 0,
      });

      try {
        const controller = new AbortController();
        abortRef.current = controller;

        const res = await fetch("/api/ai/tts-timed", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, voice }),
          signal: controller.signal,
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error((err as { error?: string }).error ?? "TTS request failed");
        }

        const data = await res.json();
        const { audioBase64, words } = data as {
          audioBase64: string;
          words: TimedWord[];
        };

        wordsRef.current = words;

        // Create audio from base64
        const audioBlob = new Blob(
          [Uint8Array.from(atob(audioBase64), (c) => c.charCodeAt(0))],
          { type: "audio/mpeg" }
        );
        const url = URL.createObjectURL(audioBlob);
        objectUrlRef.current = url;

        const audio = new Audio(url);
        audioRef.current = audio;

        audio.onended = () => {
          stopTracking();
          setState((s) => ({
            ...s,
            isPlaying: false,
            currentWordIndex: words.length - 1,
            progress: 1,
          }));
        };

        audio.onerror = () => {
          stopTracking();
          setState((s) => ({
            ...s,
            isLoading: false,
            isPlaying: false,
            error: "Playback failed",
          }));
        };

        await audio.play();
        setState((s) => ({
          ...s,
          isLoading: false,
          isPlaying: true,
          words,
        }));
        startTracking();
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setState((s) => ({
          ...s,
          isLoading: false,
          isPlaying: false,
          error: err instanceof Error ? err.message : "Something went wrong",
        }));
      }
    },
    [cleanup, startTracking, stopTracking]
  );

  const pause = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      stopTracking();
      setState((s) => ({ ...s, isPlaying: false }));
    }
  }, [stopTracking]);

  const resume = useCallback(() => {
    if (audioRef.current && audioRef.current.paused && audioRef.current.src) {
      audioRef.current.play();
      setState((s) => ({ ...s, isPlaying: true }));
      startTracking();
    }
  }, [startTracking]);

  const stop = useCallback(() => {
    cleanup();
    setState({
      isLoading: false,
      isPlaying: false,
      error: null,
      words: [],
      currentWordIndex: -1,
      progress: 0,
    });
    wordsRef.current = [];
  }, [cleanup]);

  // Seek to a specific time (useful for tapping a word to jump)
  const seekTo = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  }, []);

  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return {
    play,
    pause,
    resume,
    stop,
    seekTo,
    isLoading: state.isLoading,
    isPlaying: state.isPlaying,
    error: state.error,
    words: state.words,
    currentWordIndex: state.currentWordIndex,
    progress: state.progress,
  };
}
