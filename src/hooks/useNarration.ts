"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface NarrationState {
  isLoading: boolean;
  isPlaying: boolean;
  error: string | null;
}

/**
 * Hook for text-to-speech narration using the /api/ai/tts endpoint.
 * Manages audio playback lifecycle: fetch → play → pause → stop.
 */
export function useNarration() {
  const [state, setState] = useState<NarrationState>({
    isLoading: false,
    isPlaying: false,
    error: null,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Cleanup helper — revokes object URL and resets audio element
  const cleanup = useCallback(() => {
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
  }, []);

  // Play narration for a given text
  const play = useCallback(
    async (text: string, voice: string = "nova") => {
      // Stop any existing playback
      cleanup();

      setState({ isLoading: true, isPlaying: false, error: null });

      try {
        const controller = new AbortController();
        abortRef.current = controller;

        const res = await fetch("/api/ai/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, voice }),
          signal: controller.signal,
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error((err as { error?: string }).error ?? "TTS request failed");
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        objectUrlRef.current = url;

        const audio = new Audio(url);
        audioRef.current = audio;

        audio.onended = () => {
          setState((s) => ({ ...s, isPlaying: false }));
        };

        audio.onerror = () => {
          setState({ isLoading: false, isPlaying: false, error: "Playback failed" });
        };

        await audio.play();
        setState({ isLoading: false, isPlaying: true, error: null });
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setState({
          isLoading: false,
          isPlaying: false,
          error: err instanceof Error ? err.message : "Something went wrong",
        });
      }
    },
    [cleanup]
  );

  const pause = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setState((s) => ({ ...s, isPlaying: false }));
    }
  }, []);

  const resume = useCallback(() => {
    if (audioRef.current && audioRef.current.paused && audioRef.current.src) {
      audioRef.current.play();
      setState((s) => ({ ...s, isPlaying: true }));
    }
  }, []);

  const stop = useCallback(() => {
    cleanup();
    setState({ isLoading: false, isPlaying: false, error: null });
  }, [cleanup]);

  // Cleanup on unmount
  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return {
    play,
    pause,
    resume,
    stop,
    isLoading: state.isLoading,
    isPlaying: state.isPlaying,
    error: state.error,
  };
}
