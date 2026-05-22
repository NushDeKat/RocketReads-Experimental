"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Sparkles,
  ChevronRight,
  Check,
  Wand2,
  Loader2,
} from "lucide-react";
import { DynamicIcon } from "@/components/icons";
import { readingLevels } from "@/lib/mock-data/reading-levels";
import { currentLearner } from "@/lib/mock-data/learners";

/* ─── Interest themes ──────────────────────────────────────────── */

const INTERESTS = [
  { id: "animals", label: "Animals", icon: "Smile", colour: "#58CC02" },
  { id: "space", label: "Space", icon: "Rocket", colour: "#7C5CFF" },
  { id: "sports", label: "Sports", icon: "Trophy", colour: "#FF9500" },
  { id: "nature", label: "Nature", icon: "Leaf", colour: "#58CC02" },
  { id: "magic", label: "Magic", icon: "Wand2", colour: "#FFC800" },
  { id: "friends", label: "Friends", icon: "Users", colour: "#1CB0F6" },
  { id: "ocean", label: "Ocean", icon: "Waves", colour: "#1CB0F6" },
  { id: "music", label: "Music", icon: "Music", colour: "#FF6B6B" },
];

/* ─── Helpers ──────────────────────────────────────────────────── */

function getLevelOrder(levelId: string): number {
  return readingLevels.find((l) => l.id === levelId)?.order ?? 0;
}

const currentLevelOrder = getLevelOrder(currentLearner.currentReadingLevelId);
const unlockedLevels = readingLevels
  .filter((l) => l.order <= currentLevelOrder)
  .sort((a, b) => b.order - a.order);

/* Mock generated story result */
const MOCK_GENERATED = {
  id: "my-space-adventure",
  title: "My Space Adventure",
  preview:
    "Luna the cat loved looking at the stars. One night, she saw a small rocket in the garden...",
};

/* ─── Component ────────────────────────────────────────────────── */

export function CreateStoryDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedLevelId, setSelectedLevelId] = useState(
    currentLearner.currentReadingLevelId
  );
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  function reset() {
    setStep(1);
    setSelectedInterests([]);
    setSelectedLevelId(currentLearner.currentReadingLevelId);
    setGenerating(false);
    setGenerated(false);
  }

  function handleClose() {
    reset();
    onClose();
  }

  function toggleInterest(id: string) {
    setSelectedInterests((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : prev.length < 2
        ? [...prev, id]
        : prev
    );
  }

  function handleGenerate() {
    setGenerating(true);
    // Simulate AI generation delay
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2000);
  }

  function handleStartReading() {
    handleClose();
    // Navigate to first available story as a placeholder
    router.push("/learner/read/loadshedding");
  }

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[420px] flex flex-col overflow-hidden"
        style={{
          background: "rgba(12,14,40,0.97)",
          borderLeft: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(24px)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
          <div className="flex items-center gap-2">
            <Wand2 size={20} className="text-[#7C5CFF]" strokeWidth={1.8} />
            <h2 className="text-white font-bold text-base">Create Your Story</h2>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-xl hover:bg-white/5 transition"
            aria-label="Close"
          >
            <X size={18} className="text-white/50" />
          </button>
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 py-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className="h-2 rounded-full transition-all"
              style={{
                width: s === step ? 28 : 8,
                background:
                  s < step
                    ? "#58CC02"
                    : s === step
                    ? "#7C5CFF"
                    : "rgba(255,255,255,0.1)",
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          {/* ─── Step 1: Pick interests ──── */}
          {step === 1 && (
            <div>
              <h3 className="text-white font-bold text-lg mb-1">
                What do you love?
              </h3>
              <p className="text-white/40 text-sm mb-5">
                Pick 1 or 2 topics for your story
              </p>
              <div className="grid grid-cols-2 gap-3">
                {INTERESTS.map((interest) => {
                  const selected = selectedInterests.includes(interest.id);
                  return (
                    <button
                      key={interest.id}
                      onClick={() => toggleInterest(interest.id)}
                      className="flex flex-col items-center gap-2 p-4 rounded-2xl transition-all"
                      style={{
                        background: selected
                          ? `${interest.colour}22`
                          : "rgba(255,255,255,0.04)",
                        border: `2px solid ${
                          selected ? interest.colour : "rgba(255,255,255,0.06)"
                        }`,
                      }}
                    >
                      <DynamicIcon
                        name={interest.icon}
                        size={28}
                        strokeWidth={1.5}
                        style={{ color: selected ? interest.colour : "rgba(255,255,255,0.4)" }}
                      />
                      <span
                        className="text-xs font-bold"
                        style={{ color: selected ? interest.colour : "rgba(255,255,255,0.5)" }}
                      >
                        {interest.label}
                      </span>
                      {selected && (
                        <Check
                          size={14}
                          className="absolute top-2 right-2"
                          style={{ color: interest.colour }}
                          strokeWidth={3}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ─── Step 2: Pick difficulty ──── */}
          {step === 2 && (
            <div>
              <h3 className="text-white font-bold text-lg mb-1">
                How hard should it be?
              </h3>
              <p className="text-white/40 text-sm mb-5">
                Choose a reading level for your story
              </p>
              <div className="space-y-2.5">
                {unlockedLevels.map((level) => {
                  const selected = selectedLevelId === level.id;
                  return (
                    <button
                      key={level.id}
                      onClick={() => setSelectedLevelId(level.id)}
                      className="w-full flex items-center gap-3 p-4 rounded-2xl text-left transition-all"
                      style={{
                        background: selected
                          ? `${level.colourTheme}20`
                          : "rgba(255,255,255,0.04)",
                        border: `2px solid ${
                          selected ? level.colourTheme : "rgba(255,255,255,0.06)"
                        }`,
                      }}
                    >
                      <DynamicIcon
                        name={level.icon}
                        size={22}
                        strokeWidth={1.5}
                        style={{ color: selected ? level.colourTheme : "rgba(255,255,255,0.35)" }}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm font-bold"
                          style={{ color: selected ? "white" : "rgba(255,255,255,0.6)" }}
                        >
                          {level.planetName}
                        </p>
                        <p className="text-[11px] text-white/30 truncate">
                          {level.focusArea}
                        </p>
                      </div>
                      {selected && (
                        <Check size={18} style={{ color: level.colourTheme }} strokeWidth={2.5} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ─── Step 3: Generate ──── */}
          {step === 3 && (
            <div className="flex flex-col items-center text-center pt-4">
              {generating && (
                <>
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-5 animate-pulse"
                    style={{ background: "rgba(124,92,255,0.15)" }}
                  >
                    <Loader2 size={36} className="text-[#7C5CFF] animate-spin" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    Writing your story...
                  </h3>
                  <p className="text-white/40 text-sm">
                    The AI is creating something special just for you
                  </p>
                </>
              )}

              {!generating && generated && (
                <>
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                    style={{ background: "rgba(88,204,2,0.15)" }}
                  >
                    <Sparkles size={36} className="text-[#FFC800]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    Your story is ready!
                  </h3>
                  <div
                    className="w-full rounded-2xl p-5 mt-4 text-left"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <p className="text-white font-bold text-base mb-2">
                      {MOCK_GENERATED.title}
                    </p>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {MOCK_GENERATED.preview}
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/5 text-white/40">
                        {selectedInterests.join(" + ")}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#7C5CFF]/20 text-[#7C5CFF]">
                        {readingLevels.find((l) => l.id === selectedLevelId)?.planetName}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {!generating && !generated && (
                <>
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                    style={{ background: "rgba(124,92,255,0.15)" }}
                  >
                    <Wand2 size={36} className="text-[#7C5CFF]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    Ready to create?
                  </h3>
                  <p className="text-white/40 text-sm mb-4">
                    We&apos;ll write a{" "}
                    <span className="text-white/70 font-semibold">
                      {selectedInterests.join(" & ")}
                    </span>{" "}
                    story at the{" "}
                    <span className="text-white/70 font-semibold">
                      {readingLevels.find((l) => l.id === selectedLevelId)?.planetName}
                    </span>{" "}
                    level.
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer action */}
        <div className="px-6 py-5 border-t border-white/8">
          {step === 1 && (
            <button
              onClick={() => setStep(2)}
              disabled={selectedInterests.length === 0}
              className="w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-30"
              style={{
                background: selectedInterests.length > 0 ? "#7C5CFF" : "rgba(255,255,255,0.08)",
                color: "white",
              }}
            >
              Next <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          )}

          {step === 2 && (
            <button
              onClick={() => setStep(3)}
              className="w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
              style={{ background: "#7C5CFF", color: "white" }}
            >
              Next <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          )}

          {step === 3 && !generated && !generating && (
            <button
              onClick={handleGenerate}
              className="w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
              style={{ background: "#58CC02", color: "white" }}
            >
              <Sparkles size={16} strokeWidth={2} /> Create My Story
            </button>
          )}

          {step === 3 && generated && (
            <button
              onClick={handleStartReading}
              className="w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
              style={{ background: "#1CB0F6", color: "white" }}
            >
              Start Reading <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
