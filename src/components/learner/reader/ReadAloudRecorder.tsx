"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Mic, Square, Play, Pause, Loader2, RotateCcw, Send } from "lucide-react";
import { useRecording, type RecordingResult } from "@/hooks/useRecording";

export interface PageAssessment {
  transcript: string;
  wordsCorrectPerMinute: number;
  accuracyPercentage: number;
  correctCount: number;
  totalExpected: number;
  durationSeconds: number;
  wordResults: { word: string; spoken: string | null; correct: boolean }[];
  recordingUrl: string;
}

interface Props {
  /** The expected text for this page */
  pageText: string;
  /** Called once assessment is complete for this page */
  onAssessed: (assessment: PageAssessment) => void;
  /** Previously recorded assessment for this page (for replay) */
  previousAssessment?: PageAssessment | null;
}

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export function ReadAloudRecorder({ pageText, onAssessed, previousAssessment }: Props) {
  const recording = useRecording();
  const [result, setResult] = useState<RecordingResult | null>(null);
  const [isAssessing, setIsAssessing] = useState(false);
  const [assessment, setAssessment] = useState<PageAssessment | null>(previousAssessment ?? null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [assessError, setAssessError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Reset when page text changes
  useEffect(() => {
    setResult(null);
    setAssessment(previousAssessment ?? null);
    setAssessError(null);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  }, [pageText, previousAssessment]);

  const handleStartRecording = useCallback(async () => {
    setResult(null);
    setAssessment(null);
    setAssessError(null);
    await recording.start();
  }, [recording]);

  const handleStopRecording = useCallback(async () => {
    const rec = await recording.stop();
    if (rec) {
      setResult(rec);
      // Auto-submit for assessment
      setIsAssessing(true);
      setAssessError(null);
      try {
        const formData = new FormData();
        formData.append("audio", rec.blob, "recording.webm");
        formData.append("text", pageText);

        const res = await fetch("/api/ai/assess-reading", { method: "POST", body: formData });
        const data = await res.json();

        if (data.success) {
          const a: PageAssessment = {
            transcript: data.transcript,
            wordsCorrectPerMinute: data.wordsCorrectPerMinute,
            accuracyPercentage: data.accuracyPercentage,
            correctCount: data.correctCount,
            totalExpected: data.totalExpected,
            durationSeconds: data.durationSeconds,
            wordResults: data.wordResults,
            recordingUrl: rec.url,
          };
          setAssessment(a);
          onAssessed(a);
        } else {
          setAssessError(data.error || "Assessment failed.");
        }
      } catch {
        setAssessError("Could not assess reading. Check your connection.");
      } finally {
        setIsAssessing(false);
      }
    }
  }, [recording, pageText, onAssessed]);

  const handlePlayback = useCallback(() => {
    const url = assessment?.recordingUrl ?? result?.url;
    if (!url) return;

    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    const audio = new Audio(url);
    audioRef.current = audio;
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setIsPlaying(false);
    audio.play();
    setIsPlaying(true);
  }, [assessment, result, isPlaying]);

  const handleRetry = useCallback(() => {
    setResult(null);
    setAssessment(null);
    setAssessError(null);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  }, []);

  // ── Recording in progress ──────────────────────────────
  if (recording.isRecording) {
    return (
      <div className="rounded-2xl px-5 py-5 flex flex-col items-center gap-4" style={{ background: "rgba(255,75,75,0.08)", border: "2px solid rgba(255,75,75,0.3)" }}>
        {/* Pulsing mic icon */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full animate-ping" style={{ background: "rgba(255,75,75,0.2)" }} />
          <div className="w-16 h-16 rounded-full flex items-center justify-center relative" style={{ background: "rgba(255,75,75,0.15)", border: "2px solid rgba(255,75,75,0.4)" }}>
            <Mic size={28} className="text-[#FF4B4B]" strokeWidth={2} />
          </div>
        </div>

        <div className="text-center">
          <p className="text-white font-extrabold text-base">Recording…</p>
          <p className="text-[#FF4B4B] font-bold text-2xl tabular-nums mt-1">{formatTime(recording.durationSeconds)}</p>
          <p className="text-white/40 text-xs font-semibold mt-1">Read the text above out loud</p>
        </div>

        <button
          onClick={handleStopRecording}
          className="flex items-center justify-center gap-2 font-extrabold text-base py-3.5 px-8 rounded-2xl transition-all hover:brightness-110 active:scale-[0.97]"
          style={{ background: "linear-gradient(135deg, #FF4B4B 0%, #E03E3E 100%)", color: "white", boxShadow: "0 4px 0 0 #C33" }}
        >
          <Square size={16} strokeWidth={2.5} fill="white" />
          Stop Recording
        </button>
      </div>
    );
  }

  // ── Assessing (loading) ────────────────────────────────
  if (isAssessing) {
    return (
      <div className="rounded-2xl px-5 py-6 flex flex-col items-center gap-3" style={{ background: "rgba(28,176,246,0.08)", border: "2px solid rgba(28,176,246,0.2)" }}>
        <Loader2 size={32} className="text-[#1CB0F6] animate-spin" strokeWidth={2} />
        <p className="text-white font-bold text-sm">Analysing your reading…</p>
        <p className="text-white/40 text-xs font-semibold">This takes a few seconds</p>
      </div>
    );
  }

  // ── Assessment results ─────────────────────────────────
  if (assessment) {
    return (
      <div className="flex flex-col gap-3">
        {/* Score summary */}
        <div className="rounded-2xl px-5 py-4" style={{ background: "rgba(88,204,2,0.08)", border: "1px solid rgba(88,204,2,0.25)" }}>
          <div className="flex items-center gap-4 mb-3">
            <div className="text-center flex-1">
              <p className="text-[#58CC02] font-extrabold text-xl">{assessment.wordsCorrectPerMinute}</p>
              <p className="text-white/40 text-[10px] font-bold">WPM</p>
            </div>
            <div className="w-px h-8" style={{ background: "rgba(255,255,255,0.1)" }} />
            <div className="text-center flex-1">
              <p className="text-[#1CB0F6] font-extrabold text-xl">{assessment.accuracyPercentage}%</p>
              <p className="text-white/40 text-[10px] font-bold">Accuracy</p>
            </div>
            <div className="w-px h-8" style={{ background: "rgba(255,255,255,0.1)" }} />
            <div className="text-center flex-1">
              <p className="text-[#FFC800] font-extrabold text-xl">{assessment.correctCount}/{assessment.totalExpected}</p>
              <p className="text-white/40 text-[10px] font-bold">Words</p>
            </div>
          </div>

          {/* Word-by-word results */}
          <div className="flex flex-wrap gap-1.5">
            {assessment.wordResults.map((wr, i) => (
              <span
                key={i}
                className="text-xs font-bold px-1.5 py-0.5 rounded"
                style={{
                  background: wr.correct ? "rgba(88,204,2,0.15)" : "rgba(255,75,75,0.15)",
                  color: wr.correct ? "#58CC02" : "#FF4B4B",
                  textDecoration: wr.correct ? "none" : "underline",
                  textDecorationStyle: "wavy" as const,
                }}
                title={wr.correct ? "Correct" : `You said: "${wr.spoken ?? "(skipped)"}"`}
              >
                {wr.word}
              </span>
            ))}
          </div>
        </div>

        {/* Playback + Retry buttons */}
        <div className="flex gap-2">
          <button
            onClick={handlePlayback}
            className="flex-1 flex items-center justify-center gap-2 font-extrabold text-sm py-3 rounded-2xl transition-all hover:brightness-105 active:scale-[0.98]"
            style={{ background: "rgba(28,176,246,0.12)", color: "#1CB0F6", border: "2px solid rgba(28,176,246,0.3)" }}
          >
            {isPlaying ? <Pause size={16} strokeWidth={2} /> : <Play size={16} strokeWidth={2} />}
            {isPlaying ? "Pause" : "Replay"}
          </button>
          <button
            onClick={handleRetry}
            className="flex-1 flex items-center justify-center gap-2 font-extrabold text-sm py-3 rounded-2xl transition-all hover:brightness-105 active:scale-[0.98]"
            style={{ background: "rgba(255,200,0,0.12)", color: "#FFC800", border: "2px solid rgba(255,200,0,0.3)" }}
          >
            <RotateCcw size={14} strokeWidth={2.5} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ── Error state ────────────────────────────────────────
  if (recording.error || assessError) {
    return (
      <div className="rounded-2xl px-5 py-4 flex flex-col items-center gap-3" style={{ background: "rgba(255,75,75,0.08)", border: "1px solid rgba(255,75,75,0.2)" }}>
        <p className="text-[#FF4B4B] font-bold text-sm text-center">{recording.error ?? assessError}</p>
        <button
          onClick={handleRetry}
          className="font-extrabold text-sm py-2.5 px-6 rounded-xl"
          style={{ background: "rgba(255,75,75,0.15)", color: "#FF4B4B" }}
        >
          Try Again
        </button>
      </div>
    );
  }

  // ── Default: Start recording button ────────────────────
  return (
    <button
      onClick={handleStartRecording}
      className="flex items-center justify-center gap-2.5 font-extrabold text-base py-4 px-6 rounded-2xl w-full transition-all hover:brightness-105 active:scale-[0.98]"
      style={{ background: "rgba(255,75,75,0.12)", color: "#FF4B4B", border: "2px solid rgba(255,75,75,0.3)" }}
    >
      <Mic size={18} strokeWidth={2} />
      Read Aloud
    </button>
  );
}
