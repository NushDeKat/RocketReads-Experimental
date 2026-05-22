"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, Wand2, Loader2, ChevronLeft, Check } from "lucide-react";
import { currentLearner } from "@/lib/mock-data/learners";
import { readingLevels } from "@/lib/mock-data/reading-levels";
import { putSessionStory } from "@/lib/story-session";

// Show amber badge on Step 2 when NEXT_PUBLIC_DEMO_MODE=true in .env.local
const IS_DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

/* ─── Topic tiles ───────────────────────────────────────────────── */

const TOPICS = [
  { id: "space",    label: "Space Adventure",   emoji: "🚀", colour: "#7C5CFF" },
  { id: "animal",   label: "Brave Animal",       emoji: "🦁", colour: "#58CC02" },
  { id: "rain",     label: "Rainy Day",          emoji: "🌧️", colour: "#1CB0F6" },
  { id: "football", label: "Football Hero",      emoji: "⚽", colour: "#FF9500" },
  { id: "ocean",    label: "Under the Sea",      emoji: "🐠", colour: "#0E8FD4" },
  { id: "magic",    label: "Magic Garden",       emoji: "🌈", colour: "#FF6B6B" },
];

/* ─── Helpers ───────────────────────────────────────────────────── */

function getLevelOrder(levelId: string) {
  return readingLevels.find((l) => l.id === levelId)?.order ?? 0;
}

const currentLevelOrder = getLevelOrder(currentLearner.currentReadingLevelId);
const currentLevel = readingLevels.find((l) => l.order === currentLevelOrder);

const GENERATING_STEPS = [
  "Imagining your story…",
  "Writing the pages…",
  "Drawing page 1…",
  "Drawing page 2…",
  "Drawing page 3…",
  "Drawing page 4…",
  "Drawing page 5…",
  "Drawing the last pages…",
  "Adding the finishing touches…",
  "Almost ready!",
  "Still painting the illustrations…",
  "Nearly there, hang on!",
  "Just the final brushstrokes…",
];
// Messages from this index onwards loop while we wait for the API to finish
const GENERATING_CYCLE_FROM = 9;

/* ─── Page ──────────────────────────────────────────────────────── */

export default function CreateStoryPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [customTopic, setCustomTopic] = useState("");
  const [genStepIdx, setGenStepIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const topic = selectedTopic === "custom" ? customTopic.trim() : TOPICS.find((t) => t.id === selectedTopic)?.label ?? "";

  /* ── Step 2 → 3: call API ─────────────────────────────────────── */
  async function startGenerating() {
    setStep(3);
    setGenStepIdx(0);
    setError(null);

    // Cycle generating messages; loop the patience messages at the end
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx++;
      if (idx >= GENERATING_STEPS.length) idx = GENERATING_CYCLE_FROM;
      setGenStepIdx(idx);
    }, 3500);

    try {
      const res = await fetch("/api/ai/generate-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          readingLevelId: currentLearner.currentReadingLevelId,
          targetSkillId: "skill-reading-comprehension",
          learnerId: currentLearner.id,
          learnerAge: 6,
          pageCount: 8,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error((body as { error?: string }).error ?? "Generation failed");
      }

      const { data: story } = await res.json();
      if (intervalRef.current) clearInterval(intervalRef.current);

      // Store the full story (with base64 images) in the module-level in-memory
      // store. Next.js client-side navigation keeps module state alive across
      // route changes in the same tab, so the reader picks up images immediately.
      putSessionStory(story);

      // Also write a text-only copy to sessionStorage as a refresh fallback.
      // Images are stripped because base64 data URLs (~1 MB each) exceed the quota.
      const storageStory = {
        ...story,
        coverImageUrl: undefined,
        pages: (story.pages ?? []).map((p: Record<string, unknown>) => ({
          ...p,
          imageUrl: undefined,
        })),
      };
      try {
        sessionStorage.setItem(`ai-story-${story.id}`, JSON.stringify(storageStory));
      } catch { /* quota exceeded — in-memory copy still available for this tab */ }

      router.push(`/learner/read/${story.id}`);
    } catch (err) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStep(2);
    }
  }

  /* ── Step 1: Pick topic ───────────────────────────────────────── */
  if (step === 1) {
    return (
      <div className="px-5 pt-6 pb-24 max-w-lg mx-auto w-full font-nunito">
        {/* Back */}
        <Link
          href="/learner/read"
          className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 text-sm font-bold mb-6 transition-colors"
        >
          <ChevronLeft size={16} strokeWidth={2} />
          Library
        </Link>

        <div className="mb-7">
          <h1 className="text-white font-extrabold text-3xl mb-1">
            What&apos;s your story about?
          </h1>
          <p className="text-white/50 text-sm">
            Pick a theme and we&apos;ll write and illustrate a story just for you.
          </p>
        </div>

        {/* Topic grid */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {TOPICS.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTopic(t.id)}
              className="rounded-2xl p-4 text-left transition-all active:scale-[0.97]"
              style={{
                background: selectedTopic === t.id
                  ? `${t.colour}28`
                  : "rgba(255,255,255,0.05)",
                border: `2px solid ${selectedTopic === t.id ? t.colour : "rgba(255,255,255,0.08)"}`,
              }}
            >
              <span className="text-3xl block mb-2" aria-hidden="true">{t.emoji}</span>
              <span
                className="font-extrabold text-sm"
                style={{ color: selectedTopic === t.id ? t.colour : "rgba(255,255,255,0.75)" }}
              >
                {t.label}
              </span>
            </button>
          ))}
        </div>

        {/* Custom topic */}
        <div
          className="rounded-2xl p-4 mb-8"
          style={{
            background: selectedTopic === "custom" ? "rgba(245,158,11,0.12)" : "rgba(255,255,255,0.04)",
            border: `2px solid ${selectedTopic === "custom" ? "#F59E0B" : "rgba(255,255,255,0.07)"}`,
          }}
          onClick={() => setSelectedTopic("custom")}
        >
          <p className="font-bold text-white/60 text-xs mb-2 uppercase tracking-wide">Tell your own story</p>
          <textarea
            placeholder={`Describe what happens — e.g. "Rikus finds a magic rocket ship hidden in his backyard and blasts off to a planet made of ice cream"`}
            value={customTopic}
            onChange={(e) => {
              setCustomTopic(e.target.value);
              setSelectedTopic("custom");
            }}
            maxLength={300}
            rows={4}
            className="w-full bg-transparent text-white font-bold text-sm outline-none placeholder:text-white/25 resize-none leading-relaxed"
          />
          <p className="text-right text-white/25 text-xs mt-1 font-bold">{customTopic.length}/300</p>
        </div>

        {/* Next */}
        <button
          disabled={!selectedTopic || (selectedTopic === "custom" && !customTopic.trim())}
          onClick={() => setStep(2)}
          className="w-full font-extrabold text-white text-lg rounded-2xl py-4 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          style={{
            background: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
            boxShadow: "0 5px 0 0 #B45309",
          }}
        >
          <Sparkles size={20} strokeWidth={2} />
          Next
        </button>
      </div>
    );
  }

  /* ── Step 2: Confirm settings ─────────────────────────────────── */
  if (step === 2) {
    return (
      <div className="px-5 pt-6 pb-24 max-w-lg mx-auto w-full font-nunito">
        <button
          onClick={() => setStep(1)}
          className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 text-sm font-bold mb-6 transition-colors"
        >
          <ChevronLeft size={16} strokeWidth={2} />
          Change topic
        </button>

        <div className="mb-7">
          <h1 className="text-white font-extrabold text-3xl mb-1">
            Ready to create?
          </h1>
          <p className="text-white/50 text-sm">
            Here&apos;s what your story will look like.
          </p>
        </div>

        {/* Summary card */}
        <div
          className="rounded-3xl p-6 mb-5 space-y-4"
          style={{
            background: "rgba(245,158,11,0.08)",
            border: "1px solid rgba(245,158,11,0.2)",
          }}
        >
          {IS_DEMO && (
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold -mt-1"
              style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              <Sparkles size={13} strokeWidth={2} />
              Demo mode — pre-written story, no API key needed
            </div>
          )}
          <Row icon="🎯" label="Topic" value={topic} />
          <Row icon="📖" label="Reading level" value={currentLevel?.planetName ?? currentLearner.currentReadingLevelId} />
          <Row icon="📄" label="Pages" value="8 pages" />
          <Row icon="🎨" label="Illustrations" value="1 per page (AI-drawn)" />
        </div>

        {error && (
          <div
            className="rounded-2xl px-4 py-3 mb-5 text-sm font-bold"
            style={{ background: "rgba(255,107,107,0.1)", color: "#FF6B6B", border: "1px solid rgba(255,107,107,0.2)" }}
          >
            {error}
          </div>
        )}

        <button
          onClick={startGenerating}
          className="w-full font-extrabold text-white text-lg rounded-2xl py-4 transition-all hover:brightness-110 active:scale-[0.98] flex items-center justify-center gap-2"
          style={{
            background: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
            boxShadow: "0 5px 0 0 #B45309",
          }}
        >
          <Wand2 size={20} strokeWidth={2} />
          Create My Story!
        </button>
      </div>
    );
  }

  /* ── Step 3: Generating ───────────────────────────────────────── */
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center font-nunito">
      {/* Animated wand */}
      <div
        className="w-24 h-24 rounded-3xl flex items-center justify-center mb-8"
        style={{
          background: "rgba(245,158,11,0.15)",
          border: "1px solid rgba(245,158,11,0.3)",
          animation: "float 2.5s ease-in-out infinite",
        }}
      >
        <Wand2 size={44} className="text-[#F59E0B]" strokeWidth={1.5} />
      </div>

      <h1 className="text-white font-extrabold text-2xl mb-2">
        Creating your story…
      </h1>

      <p className="text-[#F59E0B] font-bold text-base mb-10 min-h-[1.5em]">
        {GENERATING_STEPS[genStepIdx]}
      </p>

      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-10">
        {GENERATING_STEPS.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-500"
            style={{
              width: i === genStepIdx ? 24 : 8,
              height: 8,
              background: i < genStepIdx
                ? "rgba(245,158,11,0.5)"
                : i === genStepIdx
                ? "#F59E0B"
                : "rgba(255,255,255,0.1)",
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-2 text-white/40 text-sm font-semibold">
        <Loader2 size={16} className="animate-spin" strokeWidth={2} />
        This usually takes about 30 seconds
      </div>

      <div className="mt-8 flex flex-col gap-2 text-white/20 text-xs font-semibold">
        {GENERATING_STEPS.slice(0, genStepIdx + 1).map((s, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <Check size={11} strokeWidth={3} />
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Small helpers ─────────────────────────────────────────────── */

function Row({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl w-7 shrink-0" aria-hidden="true">{icon}</span>
      <span className="text-white/50 text-sm font-bold min-w-[110px]">{label}</span>
      <span className="text-white font-extrabold text-sm">{value}</span>
    </div>
  );
}
