"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Hook for exercise audio — wraps the /api/ai/tts endpoint with helpers
 * for playing sounds, words, and queued phoneme sequences.
 */
export function useExerciseAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const queueRef = useRef<string[]>([]);
  const playingQueueRef = useRef(false);

  const cleanup = useCallback(() => {
    if (abortRef.current) { abortRef.current.abort(); abortRef.current = null; }
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
    if (urlRef.current) { URL.revokeObjectURL(urlRef.current); urlRef.current = null; }
    setIsPlaying(false);
  }, []);

  useEffect(() => () => cleanup(), [cleanup]);

  /** Plays a single text via TTS. Returns a promise that resolves when playback ends. */
  const playText = useCallback(
    (text: string): Promise<void> => {
      return new Promise(async (resolve, reject) => {
        cleanup();
        setIsPlaying(true);

        try {
          const controller = new AbortController();
          abortRef.current = controller;

          const res = await fetch("/api/ai/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
            signal: controller.signal,
          });

          if (!res.ok) throw new Error("TTS failed");

          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          urlRef.current = url;

          const audio = new Audio(url);
          audioRef.current = audio;

          audio.onended = () => {
            setIsPlaying(false);
            resolve();
          };
          audio.onerror = () => {
            setIsPlaying(false);
            reject(new Error("Audio playback failed"));
          };

          await audio.play();
        } catch (err) {
          setIsPlaying(false);
          if ((err as Error).name !== "AbortError") reject(err);
          else resolve();
        }
      });
    },
    [cleanup]
  );

  /** Plays a word clearly (wraps in a sentence hint for TTS clarity). */
  const playWord = useCallback(
    (word: string) => playText(`The word is: ${word}`),
    [playText]
  );

  /** Plays a single letter sound. */
  const playSound = useCallback(
    (sound: string) => playText(sound),
    [playText]
  );

  /** Plays multiple sounds in sequence with a short pause between each. */
  const playSequence = useCallback(
    async (sounds: string[]) => {
      if (playingQueueRef.current) return;
      playingQueueRef.current = true;
      queueRef.current = [...sounds];

      for (const sound of queueRef.current) {
        try {
          await playText(sound);
          // Short pause between sounds
          await new Promise((r) => setTimeout(r, 250));
        } catch {
          break;
        }
      }

      playingQueueRef.current = false;
      queueRef.current = [];
    },
    [playText]
  );

  /** Plays feedback audio. */
  const playFeedback = useCallback(
    (correct: boolean) => {
      const text = correct ? "Well done!" : "Try again!";
      return playText(text);
    },
    [playText]
  );

  const stop = useCallback(() => {
    playingQueueRef.current = false;
    queueRef.current = [];
    cleanup();
  }, [cleanup]);

  return {
    playText,
    playWord,
    playSound,
    playSequence,
    playFeedback,
    stop,
    isPlaying,
  };
}
