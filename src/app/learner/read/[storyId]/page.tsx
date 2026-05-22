"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getStoryById, type Story, type StoryPage } from "@/lib/mock-data/stories";
import { getSessionStory } from "@/lib/story-session";
import { getReadingLevelById } from "@/lib/mock-data/reading-levels";
import { getSkillById } from "@/lib/mock-data/skills";
import { scoreReadSession, type ReadSessionScore } from "@/lib/reading-engine/scoring";
import { Volume2, Pause, Loader2, Telescope, Star, Fuel, Trophy, ChevronRight, Play, BookOpen, Eye, Zap, ImageIcon, Layers, Mic, Check } from "lucide-react";
import { skillLabel } from "@/lib/utils";
import { useNarration } from "@/hooks/useNarration";
import { useTimedNarration } from "@/hooks/useTimedNarration";
import { KaraokeText } from "@/components/learner/reader/KaraokeText";
import { RSVPReader } from "@/components/learner/reader/RSVPReader";
import { FluidIllustration } from "@/components/learner/reader/FluidIllustration";
import { ComprehensionQuiz } from "@/components/learner/reader/ComprehensionQuiz";
import { ReadAloudRecorder, type PageAssessment } from "@/components/learner/reader/ReadAloudRecorder";

/* ─── Types ──────────────────────────────────────────────────── */
type ReadingMode = "page" | "karaoke" | "rsvp";

const VOICE_OPTIONS = [
  { id: "nova", label: "Nova", desc: "Warm & friendly" },
  { id: "fable", label: "Fable", desc: "Expressive storyteller" },
  { id: "shimmer", label: "Shimmer", desc: "Bright & upbeat" },
  { id: "alloy", label: "Alloy", desc: "Clear & neutral" },
  { id: "echo", label: "Echo", desc: "Calm & gentle" },
  { id: "onyx", label: "Onyx", desc: "Deep & rich" },
] as const;

/* ─── Page ───────────────────────────────────────────────────── */
export default function StoryReaderPage() {
  const params = useParams();
  const storyId = params.storyId as string;
  const [story, setStory] = useState<Story | undefined>(
    () => getStoryById(storyId) ?? getSessionStory(storyId)
  );

  // Hydrate from sessionStorage on refresh, or fetch from saved stories API
  useEffect(() => {
    if (!storyId.startsWith("ai-")) return;

    // Always fetch full story from API for AI stories (has images)
    fetch(`/api/ai/saved-stories?id=${storyId}`)
      .then((r) => r.json())
      .then((json) => { if (json.success && json.data) setStory(json.data); })
      .catch(() => {});

    // Use sessionStorage as immediate text-only placeholder while API loads
    if (!story) {
      const raw = sessionStorage.getItem(`ai-story-${storyId}`);
      if (raw) {
        try { setStory(JSON.parse(raw) as Story); } catch { /* ignore */ }
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storyId]);

  const [sectionIdx, setSectionIdx] = useState(0);
  const [sessionScore, setSessionScore] = useState<ReadSessionScore | null>(null);
  const [readingMode, setReadingMode] = useState<ReadingMode>("page");
  const [immersive, setImmersive] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [pageAssessments, setPageAssessments] = useState<Record<number, PageAssessment>>({});
  const readStartRef = useRef<number>(Date.now());
  const [selectedVoice, setSelectedVoice] = useState("nova");
  const [voicePickerOpen, setVoicePickerOpen] = useState(false);
  const voicePickerRef = useRef<HTMLDivElement>(null);

  // Initialise voice from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("rr-voice");
    if (saved && VOICE_OPTIONS.some((v) => v.id === saved)) setSelectedVoice(saved);
  }, []);

  // Close voice picker on outside click
  useEffect(() => {
    if (!voicePickerOpen) return;
    const handler = (e: MouseEvent) => {
      if (voicePickerRef.current && !voicePickerRef.current.contains(e.target as Node)) setVoicePickerOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [voicePickerOpen]);

  // TTS narration (simple — for page mode)
  const narration = useNarration();
  // Timed narration (with word timestamps — for karaoke mode)
  const timedNarration = useTimedNarration();

  // Stop all narration when page changes or mode changes
  useEffect(() => {
    narration.stop();
    timedNarration.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIdx, readingMode]);

  /** Called when the learner finishes reading the last section */
  function handleFinishReading(comprehensionCorrect = 0, comprehensionTotal = 0) {
    // Aggregate real reading data from page assessments if available
    const assessments = Object.values(pageAssessments);
    const hasRealData = assessments.length > 0;
    const totalDuration = hasRealData
      ? assessments.reduce((sum, a) => sum + a.durationSeconds, 0)
      : Math.round((Date.now() - readStartRef.current) / 1000);

    const score = scoreReadSession({
      learnerId: "learner-mia", // TODO: use real learner id
      storyId,
      readingDurationSeconds: totalDuration,
      comprehensionCorrect,
      comprehensionTotal,
      completed: true,
      // Pass real reading metrics when available
      ...(hasRealData ? {
        realWordsCorrectPerMinute: Math.round(assessments.reduce((s, a) => s + a.wordsCorrectPerMinute, 0) / assessments.length),
        realAccuracyPercentage: Math.round(assessments.reduce((s, a) => s + a.accuracyPercentage, 0) / assessments.length),
      } : {}),
    });
    setSessionScore(score);
  }

  /* ── Not found ──────────────────────────────────────────────── */
  if (!story) {
    return (
      <div
        className="flex flex-col items-center justify-center px-6 text-center h-full min-h-[60vh]"
      >
        <div className="flex justify-center mb-5"><Telescope size={64} className="text-white/30" strokeWidth={1.2} aria-hidden="true" /></div>
        <h1 className="text-white font-extrabold text-3xl mb-2 font-nunito">
          Story not found
        </h1>
        <p className="text-white/50 text-base mb-8 max-w-xs">
          We couldn&apos;t find that story. Try picking one from the library.
        </p>
        <Link href="/learner/read">
          <button
            className="font-extrabold text-lg text-white rounded-2xl py-4 px-8 transition-all hover:brightness-110"
            style={{
              background: "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)",
              boxShadow: "0 5px 0 0 #0A6FA8",
            }}
          >
            ← Back to Library
          </button>
        </Link>
      </div>
    );
  }

  const level = getReadingLevelById(story.readingLevelId);
  const skill = getSkillById(story.targetSkillId);
  // Use pages[] as canonical source; fall back to sections[] for older mock data
  const pages: StoryPage[] = story.pages?.length ? story.pages : story.sections.map((text) => ({ text }));
  const totalSections = pages.length;
  const currentPage = pages[sectionIdx];
  const progress = ((sectionIdx + 1) / totalSections) * 100;
  const isFirst = sectionIdx === 0;
  const isLast  = sectionIdx === totalSections - 1;

  /* ── Score results screen ───────────────────────────────────── */
  if (sessionScore) {
    return (
      <div className="flex flex-col h-full overflow-y-auto font-nunito px-5 py-8 max-w-md mx-auto w-full">
        {/* Celebration header */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-3" aria-hidden="true">🎉</div>
          <h1 className="text-white font-extrabold text-2xl mb-1">Great Reading!</h1>
          <p className="text-white/50 text-sm font-semibold">{story.title}</p>
        </div>

        {/* Score cards */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="rounded-2xl px-4 py-4 text-center" style={{ background: "rgba(28,176,246,0.12)", border: "1px solid rgba(28,176,246,0.25)" }}>
            <p className="text-[#1CB0F6] font-extrabold text-2xl">{sessionScore.wordsRead}</p>
            <p className="text-white/50 text-xs font-bold mt-0.5">Words Read</p>
          </div>
          <div className="rounded-2xl px-4 py-4 text-center" style={{ background: "rgba(88,204,2,0.12)", border: "1px solid rgba(88,204,2,0.25)" }}>
            <p className="text-[#58CC02] font-extrabold text-2xl">{sessionScore.wordsCorrectPerMinute}</p>
            <p className="text-white/50 text-xs font-bold mt-0.5">Words / Min</p>
          </div>
          <div className="rounded-2xl px-4 py-4 text-center" style={{ background: "rgba(255,200,0,0.12)", border: "1px solid rgba(255,200,0,0.25)" }}>
            <p className="text-[#FFC800] font-extrabold text-2xl">{sessionScore.accuracyPercentage}%</p>
            <p className="text-white/50 text-xs font-bold mt-0.5">Accuracy</p>
          </div>
          <div className="rounded-2xl px-4 py-4 text-center" style={{ background: "rgba(124,92,255,0.12)", border: "1px solid rgba(124,92,255,0.25)" }}>
            <p className="text-[#9B7BFF] font-extrabold text-2xl">{sessionScore.fluencyScore}/5</p>
            <p className="text-white/50 text-xs font-bold mt-0.5">Fluency</p>
          </div>
        </div>

        {/* Rewards */}
        <div
          className="rounded-2xl px-5 py-4 flex items-center gap-4 mb-5"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <div className="flex items-center gap-1.5">
            <Star size={18} className="text-[#FFC800]" fill="#FFC800" aria-hidden="true" />
            <span className="text-white font-extrabold text-lg">+{sessionScore.rewardValues.starsEarned}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel size={18} className="text-[#1CB0F6]" aria-hidden="true" />
            <span className="text-white font-extrabold text-lg">+{sessionScore.rewardValues.rocketFuelEarned}</span>
          </div>
          {sessionScore.rewardValues.badgeEarned && (
            <div className="flex items-center gap-1.5">
              <Trophy size={18} className="text-[#58CC02]" aria-hidden="true" />
              <span className="text-white font-bold text-sm">Badge!</span>
            </div>
          )}
        </div>

        {/* Feedback */}
        <div
          className="rounded-2xl px-4 py-3 mb-6"
          style={{ background: "rgba(28,176,246,0.08)", border: "1px solid rgba(28,176,246,0.2)" }}
        >
          <p className="text-[#1CB0F6] font-bold text-sm leading-snug">
            {sessionScore.learnerFeedback}
          </p>
        </div>

        {/* Support flags (if any) */}
        {sessionScore.supportFlags.length > 0 && (
          <div className="rounded-2xl px-4 py-3 mb-5" style={{ background: "rgba(255,107,107,0.08)", border: "1px solid rgba(255,107,107,0.2)" }}>
            <p className="text-[#FF6B6B] font-bold text-xs mb-1.5">Areas to practise</p>
            {sessionScore.supportFlags.map((flag, i) => (
              <p key={i} className="text-white/60 text-xs font-semibold leading-relaxed">
                • {flag.message}
              </p>
            ))}
          </div>
        )}

        {/* CTAs */}
        <div className="flex flex-col gap-3 mt-auto">
          <Link
            href="/learner/read"
            className="w-full font-extrabold text-base text-white rounded-2xl py-4 transition-all hover:brightness-110 block text-center"
            style={{
              background: "linear-gradient(135deg, #58CC02 0%, #4AAF00 100%)",
              boxShadow: "0 4px 0 0 #3F9900",
            }}
          >
            Back to Library
          </Link>
          <button
            onClick={() => { setSessionScore(null); setShowQuiz(false); setPageAssessments({}); setSectionIdx(0); readStartRef.current = Date.now(); }}
            className="w-full font-extrabold text-base rounded-2xl py-4 transition-all hover:brightness-105"
            style={{ background: "rgba(28,176,246,0.12)", color: "#1CB0F6", border: "2px solid rgba(28,176,246,0.3)" }}
          >
            Read Again
          </button>
        </div>
      </div>
    );
  }

  /* ── Comprehension quiz screen ─────────────────────────────── */
  if (showQuiz && !sessionScore) {
    return (
      <ComprehensionQuiz
        questions={story.comprehensionQuestions}
        storyTitle={story.title}
        onComplete={(correct, total) => handleFinishReading(correct, total)}
      />
    );
  }

  return (
    <div className="flex h-full overflow-hidden font-nunito relative">
      {/* ── Fullscreen background illustration (immersive mode only) */}
      {immersive && (
        <div className="absolute inset-0 z-0">
          <FluidIllustration
            images={pages.map((p) => p.imageUrl)}
            activeIndex={sectionIdx}
            fallbackIcon={story.illustrationPlaceholder}
            alt={currentPage.imageAlt ?? story.title}
            coverImageUrl={story.coverImageUrl}
            fullscreen
          />
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden min-w-0 relative z-10">

      {/* ── Top bar ─────────────────────────────────────────── */}
      <header
        className="shrink-0 px-5 pt-5 pb-3 flex items-center gap-3"
        style={{ borderBottom: "1px solid rgba(28,176,246,0.15)", background: immersive ? "rgba(8,11,34,0.5)" : "transparent", backdropFilter: immersive ? "blur(12px)" : undefined }}
      >
        {/* Close / back */}
        <Link
          href="/learner/read"
          className="shrink-0 w-9 h-9 flex items-center justify-center rounded-xl text-white/40 hover:text-white/70 hover:bg-white/10 transition-colors font-bold text-lg"
          aria-label="Back to Library"
        >
          ×
        </Link>

        {/* Story title (truncated) */}
        <div className="flex-1 min-w-0">
          <p className="font-extrabold text-white text-sm truncate">{story.title}</p>
          <p className="text-white/40 text-xs font-semibold">
            {sectionIdx + 1} of {totalSections} pages
          </p>
        </div>

        {/* Est. time pill */}
        <span
          className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-full"
          style={{ background: "rgba(28,176,246,0.2)", color: "#1CB0F6", border: "1px solid rgba(28,176,246,0.3)" }}
        >
          ⏱ {story.estimatedMinutes} min
        </span>
      </header>

      {/* ── Progress bar ────────────────────────────────────── */}
      <div
        className="shrink-0 h-2.5 mx-5 mt-1 rounded-full overflow-hidden"
          style={{ background: "rgba(28,176,246,0.12)" }}
        role="progressbar"
        aria-valuenow={sectionIdx + 1}
        aria-valuemin={1}
        aria-valuemax={totalSections}
        aria-label={`Page ${sectionIdx + 1} of ${totalSections}`}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, #1CB0F6, #0E8FD4)",
          }}
        />
      </div>

      {/* ── Level + skill pills + Mode toggle ────────────────── */}
      <div className="shrink-0 flex items-center gap-2 px-5 py-3">
        <span
          className="text-[11px] font-bold px-3 py-1.5 rounded-full"
          style={{ background: "rgba(28,176,246,0.15)", color: "#1CB0F6", border: "1px solid rgba(28,176,246,0.3)" }}
        >
          {level?.planetName ?? story.readingLevelId}
        </span>
        <span
          className="text-[11px] font-bold px-3 py-1.5 rounded-full"
          style={{ background: "rgba(124,92,255,0.15)", color: "#9B7BFF", border: "1px solid rgba(124,92,255,0.3)" }}
        >
          {skill?.learnerFriendlyLabel ?? skillLabel(story.targetSkillId)}
        </span>

        {/* Immersive / classic layout toggle */}
        <button
          onClick={() => setImmersive((v) => !v)}
          className="w-7 h-7 rounded-full flex items-center justify-center transition-all ml-auto"
          style={{ background: immersive ? "rgba(88,204,2,0.25)" : "rgba(255,255,255,0.06)", border: immersive ? "1px solid rgba(88,204,2,0.4)" : "1px solid rgba(255,255,255,0.08)" }}
          aria-label={immersive ? "Switch to classic layout" : "Switch to immersive background"}
          title={immersive ? "Classic layout" : "Immersive background"}
        >
          <ImageIcon size={13} className={immersive ? "text-[#58CC02]" : "text-white/30"} strokeWidth={2} />
        </button>

        {/* Reading mode toggle */}
        <div className="flex items-center gap-1 rounded-full p-0.5" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <button
            onClick={() => setReadingMode("page")}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
            style={{ background: readingMode === "page" ? "rgba(28,176,246,0.25)" : "transparent" }}
            aria-label="Page reading mode"
            title="Page mode"
          >
            <BookOpen size={13} className={readingMode === "page" ? "text-[#1CB0F6]" : "text-white/30"} strokeWidth={2} />
          </button>
          <button
            onClick={() => setReadingMode("karaoke")}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
            style={{ background: readingMode === "karaoke" ? "rgba(28,176,246,0.25)" : "transparent" }}
            aria-label="Karaoke reading mode"
            title="Follow along"
          >
            <Eye size={13} className={readingMode === "karaoke" ? "text-[#1CB0F6]" : "text-white/30"} strokeWidth={2} />
          </button>
          <button
            onClick={() => setReadingMode("rsvp")}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
            style={{ background: readingMode === "rsvp" ? "rgba(28,176,246,0.25)" : "transparent" }}
            aria-label="Speed reading mode"
            title="Speed read"
          >
            <Zap size={13} className={readingMode === "rsvp" ? "text-[#1CB0F6]" : "text-white/30"} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* ── Scrollable main area ─────────────────────────────── */}
      <main className="flex-1 overflow-y-auto px-5 pb-6 flex flex-col gap-5 max-w-xl mx-auto w-full">

        {/* ── Inline illustration (classic mode only) ─────────── */}
        {!immersive && (
          <FluidIllustration
            images={pages.map((p) => p.imageUrl)}
            activeIndex={sectionIdx}
            fallbackIcon={story.illustrationPlaceholder}
            alt={currentPage.imageAlt ?? story.title}
            coverImageUrl={story.coverImageUrl}
            expandable
          />
        )}

        {/* Story heading (first page only) */}
        {isFirst && (
          <h1 className="text-white font-extrabold text-2xl md:text-3xl leading-tight">
            {story.title}
          </h1>
        )}

        {/* ── MODE: Page (classic) ────────────────────────────── */}
        {readingMode === "page" && (
          <>
            <div
              className="rounded-3xl px-6 py-8 relative"
              style={{
                background: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              <p
                className="text-white font-semibold leading-relaxed text-center"
                style={{ fontSize: "1.5rem", lineHeight: "2.2rem" }}
              >
                {currentPage.text}
              </p>
            </div>

            {/* Read Aloud recorder (primary) */}
            <ReadAloudRecorder
              pageText={currentPage.text}
              onAssessed={(a) => setPageAssessments((prev) => ({ ...prev, [sectionIdx]: a }))}
              previousAssessment={pageAssessments[sectionIdx] ?? null}
            />

            {/* Audio button (Listen — secondary) + Voice picker */}
            <div className="flex gap-2 w-full">
              <button
                onClick={() => {
                  if (narration.isLoading) return;
                  if (narration.isPlaying) { narration.pause(); } else { narration.play(currentPage.text, selectedVoice); }
                }}
                disabled={narration.isLoading}
                className="flex-1 flex items-center justify-center gap-2.5 font-bold text-sm py-3 px-5 rounded-2xl transition-all hover:brightness-105 active:scale-[0.98]"
                style={{
                  background: narration.isPlaying ? "rgba(28,176,246,0.22)" : "rgba(28,176,246,0.08)",
                  color: "#1CB0F6",
                  border: `1.5px solid ${narration.isPlaying ? "rgba(28,176,246,0.5)" : "rgba(28,176,246,0.2)"}`,
                }}
                aria-label={narration.isPlaying ? "Pause narration" : "Listen to this page"}
              >
                {narration.isLoading ? (
                  <Loader2 size={16} strokeWidth={2} className="animate-spin" aria-hidden="true" />
                ) : narration.isPlaying ? (
                  <Pause size={16} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Volume2 size={16} strokeWidth={1.8} aria-hidden="true" />
                )}
                {narration.isLoading ? "Loading…" : narration.isPlaying ? "Pause" : "Listen to this page"}
              </button>

              {/* Voice picker toggle */}
              <div className="relative" ref={voicePickerRef}>
                <button
                  onClick={() => setVoicePickerOpen((v) => !v)}
                  className="h-full px-3 rounded-2xl flex items-center gap-1.5 text-xs font-bold transition-all hover:brightness-110 active:scale-[0.96]"
                  style={{
                    background: voicePickerOpen ? "rgba(124,92,255,0.25)" : "rgba(124,92,255,0.1)",
                    color: "#B4A0FF",
                    border: `1.5px solid ${voicePickerOpen ? "rgba(124,92,255,0.5)" : "rgba(124,92,255,0.25)"}`,
                  }}
                  aria-label="Choose voice"
                  title="Choose voice"
                >
                  <Mic size={13} strokeWidth={2} />
                  <span className="hidden sm:inline">{VOICE_OPTIONS.find((v) => v.id === selectedVoice)?.label}</span>
                </button>

                {/* Voice picker dropdown */}
                {voicePickerOpen && (
                  <div
                    className="absolute bottom-full right-0 mb-2 w-52 rounded-2xl py-2 z-50 shadow-xl"
                    style={{
                      background: "rgba(20,24,50,0.97)",
                      backdropFilter: "blur(16px)",
                      border: "1px solid rgba(124,92,255,0.3)",
                    }}
                  >
                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider px-4 pb-1.5">Choose Voice</p>
                    {VOICE_OPTIONS.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => {
                          setSelectedVoice(v.id);
                          localStorage.setItem("rr-voice", v.id);
                          setVoicePickerOpen(false);
                          // Stop current playback so next play uses new voice
                          narration.stop();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-white/5 transition-colors"
                      >
                        <span className="flex-1">
                          <span className="text-sm font-bold text-white">{v.label}</span>
                          <span className="text-[11px] text-white/40 ml-1.5">{v.desc}</span>
                        </span>
                        {selectedVoice === v.id && <Check size={14} strokeWidth={3} className="text-[#58CC02] shrink-0" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ── MODE: Karaoke (Apple Music lyrics) ──────────────── */}
        {readingMode === "karaoke" && (
          <>
            <div
              className="rounded-3xl px-4 py-6 relative"
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(28,176,246,0.15)",
              }}
            >
              <KaraokeText
                text={currentPage.text}
                words={timedNarration.words}
                currentWordIndex={timedNarration.currentWordIndex}
                isPlaying={timedNarration.isPlaying}
              />
            </div>

            {/* Play/Pause control + Voice picker */}
            <div className="flex gap-2 w-full">
              <button
                onClick={() => {
                  if (timedNarration.isLoading) return;
                  if (timedNarration.isPlaying) {
                    timedNarration.pause();
                  } else if (timedNarration.words.length > 0 && timedNarration.currentWordIndex >= 0) {
                    timedNarration.resume();
                  } else {
                    timedNarration.play(currentPage.text, selectedVoice);
                  }
                }}
                disabled={timedNarration.isLoading}
                className="flex-1 flex items-center justify-center gap-2.5 font-extrabold text-base py-4 px-6 rounded-2xl transition-all hover:brightness-105 active:scale-[0.98]"
                style={{
                  background: timedNarration.isPlaying ? "rgba(28,176,246,0.22)" : "rgba(28,176,246,0.12)",
                  color: "#1CB0F6",
                  border: `2px solid ${timedNarration.isPlaying ? "rgba(28,176,246,0.5)" : "rgba(28,176,246,0.3)"}`,
                }}
                aria-label={timedNarration.isPlaying ? "Pause" : "Play narration"}
              >
                {timedNarration.isLoading ? (
                  <Loader2 size={18} strokeWidth={2} className="animate-spin" aria-hidden="true" />
                ) : timedNarration.isPlaying ? (
                  <Pause size={18} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Play size={18} strokeWidth={2} aria-hidden="true" />
                )}
                {timedNarration.isLoading ? "Preparing audio…" : timedNarration.isPlaying ? "Pause" : "Read to me"}
              </button>

              {/* Voice picker toggle (karaoke) */}
              <div className="relative" ref={voicePickerRef}>
                <button
                  onClick={() => setVoicePickerOpen((v) => !v)}
                  className="h-full px-3 rounded-2xl flex items-center gap-1.5 text-xs font-bold transition-all hover:brightness-110 active:scale-[0.96]"
                  style={{
                    background: voicePickerOpen ? "rgba(124,92,255,0.25)" : "rgba(124,92,255,0.1)",
                    color: "#B4A0FF",
                    border: `1.5px solid ${voicePickerOpen ? "rgba(124,92,255,0.5)" : "rgba(124,92,255,0.25)"}`,
                  }}
                  aria-label="Choose voice"
                  title="Choose voice"
                >
                  <Mic size={13} strokeWidth={2} />
                  <span className="hidden sm:inline">{VOICE_OPTIONS.find((v) => v.id === selectedVoice)?.label}</span>
                </button>

                {voicePickerOpen && (
                  <div
                    className="absolute bottom-full right-0 mb-2 w-52 rounded-2xl py-2 z-50 shadow-xl"
                    style={{
                      background: "rgba(20,24,50,0.97)",
                      backdropFilter: "blur(16px)",
                      border: "1px solid rgba(124,92,255,0.3)",
                    }}
                  >
                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider px-4 pb-1.5">Choose Voice</p>
                    {VOICE_OPTIONS.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => {
                          setSelectedVoice(v.id);
                          localStorage.setItem("rr-voice", v.id);
                          setVoicePickerOpen(false);
                          timedNarration.stop();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-white/5 transition-colors"
                      >
                        <span className="flex-1">
                          <span className="text-sm font-bold text-white">{v.label}</span>
                          <span className="text-[11px] text-white/40 ml-1.5">{v.desc}</span>
                        </span>
                        {selectedVoice === v.id && <Check size={14} strokeWidth={3} className="text-[#58CC02] shrink-0" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Progress indicator */}
            {timedNarration.words.length > 0 && (
              <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(28,176,246,0.1)" }}>
                <div
                  className="h-full rounded-full transition-all duration-100"
                  style={{ width: `${timedNarration.progress * 100}%`, background: "#1CB0F6" }}
                />
              </div>
            )}
          </>
        )}

        {/* ── MODE: RSVP (speed read) ─────────────────────────── */}
        {readingMode === "rsvp" && (
          <RSVPReader
            text={currentPage.text}
            onWordChange={() => {}}
          />
        )}

      </main>

      {/* ── Bottom navigation controls ───────────────────────── */}
      <footer
        className="shrink-0 px-5 py-4 flex items-center gap-3"
        style={{
          paddingBottom: "max(env(safe-area-inset-bottom, 0px), 16px)",
          background: immersive ? "rgba(8,11,34,0.6)" : "rgba(8,11,34,0.9)",
          backdropFilter: "blur(12px)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Previous */}
        <button
          onClick={() => setSectionIdx((i) => Math.max(0, i - 1))}
          disabled={isFirst}
          className="w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#EAF7FF] active:scale-[0.95]"
          style={{ border: "2px solid rgba(28,176,246,0.3)", color: "#1CB0F6", background: "rgba(28,176,246,0.08)" }}
          aria-label="Previous page"
        >
          ←
        </button>

        {/* Page dots */}
        <div className="flex-1 flex items-center justify-center gap-1.5" aria-hidden="true">
          {pages.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === sectionIdx ? 20 : 8,
                height: 8,
                background: i === sectionIdx
                  ? "#1CB0F6"
                  : i < sectionIdx
                  ? "rgba(28,176,246,0.4)"
                  : "rgba(16,24,40,0.12)",
              }}
            />
          ))}
        </div>

      </footer>
      </div>{/* end inner column */}

      {/* ── Right-side Next / Finish button ─────────────────── */}
      <button
        onClick={isLast ? () => {
          if (story.comprehensionQuestions.length > 0) {
            setShowQuiz(true);
          } else {
            handleFinishReading();
          }
        } : () => setSectionIdx((i) => Math.min(totalSections - 1, i + 1))}
        className="w-[72px] shrink-0 flex flex-col items-center justify-center gap-2 transition-all active:brightness-90 select-none relative z-10"
        style={{
          background: isLast
            ? "linear-gradient(180deg, #2E7A00 0%, #58CC02 50%, #2E7A00 100%)"
            : "linear-gradient(180deg, #0A6FA8 0%, #1CB0F6 50%, #0A6FA8 100%)",
          borderLeft: "2px solid rgba(255,255,255,0.10)",
        }}
        aria-label={isLast ? "Finish reading" : "Next page"}
      >
        <ChevronRight size={40} className="text-white" strokeWidth={2.5} />
        <span className="text-white/70 font-extrabold text-[10px] uppercase tracking-widest">
          {isLast ? "Done" : "Next"}
        </span>
      </button>
    </div>
  );
}
