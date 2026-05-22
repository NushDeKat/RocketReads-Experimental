"use client";

import { useState } from "react";
import {
  Bot, ShieldCheck, CheckCircle2, XCircle, AlertTriangle,
  ChevronLeft, ChevronRight, BookOpen, GraduationCap,
  MessageSquare, ThumbsUp, X, Layers, FileText, Clock,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { stories, type Story } from "@/lib/mock-data/stories";
import { readingLevels } from "@/lib/mock-data/reading-levels";
import { readingSkills } from "@/lib/mock-data/skills";
import NextLink from "next/link";

/* ─── AI review queue: AI-generated stories ────────────────────── */

const aiStories = stories.filter((s) => s.createdByAi);

/* ─── Checklist definitions ────────────────────────────────────── */

type CheckState = "pass" | "fail" | "unchecked";

interface CheckItem {
  id: string;
  label: string;
  description: string;
}

const SAFETY_CHECKS: CheckItem[] = [
  { id: "age-appropriate", label: "Age appropriate", description: "Language and content suitable for the target age group." },
  { id: "no-scary", label: "No scary content", description: "No frightening imagery, dark themes, or distressing scenarios." },
  { id: "no-violence", label: "No violence", description: "No physical harm, aggression, or threatening behaviour." },
  { id: "no-adult-themes", label: "No adult themes", description: "No romantic, sexual, or adult subject matter." },
  { id: "no-unsafe-instructions", label: "No unsafe instructions", description: "No guidance that could lead to physical harm or danger." },
  { id: "culturally-respectful", label: "Culturally respectful", description: "Free from stereotypes, bias, or cultural insensitivity." },
  { id: "vocabulary-suitable", label: "Vocabulary suitable", description: "Word difficulty is appropriate and controlled for reading level." },
  { id: "level-aligned", label: "Aligned to reading level", description: "Sentence length, syntax, and phonics match the intended level." },
];

const ALIGNMENT_CHECKS: CheckItem[] = [
  { id: "phonics-match", label: "Phonics patterns match level", description: "Grapheme-phoneme correspondences align with the target level's scope." },
  { id: "sentence-length", label: "Sentence length appropriate", description: "Average sentence length matches expected range for this level." },
  { id: "skill-reinforced", label: "Target skill reinforced", description: "The story actively practices the linked target skill." },
  { id: "vocab-controlled", label: "Vocabulary controlled", description: "High-frequency word load is appropriate; new words are introduced intentionally." },
  { id: "comprehension-quality", label: "Comprehension questions quality", description: "Questions test the required skill type at appropriate cognitive level." },
];

/* ─── Vocabulary difficulty rating ────────────────────────────── */

function vocabDifficulty(story: Story): { label: string; color: string } {
  const wordCount = story.vocabularyWords.length;
  if (wordCount <= 2) return { label: "Low", color: "#58CC02" };
  if (wordCount <= 4) return { label: "Moderate", color: "#FFC800" };
  return { label: "High", color: "#FF6B6B" };
}

/* ─── Checklist item ───────────────────────────────────────────── */

function ChecklistItem({
  item,
  state,
  onChange,
}: {
  item: CheckItem;
  state: CheckState;
  onChange: (id: string, state: CheckState) => void;
}) {
  const color =
    state === "pass" ? "#58CC02" : state === "fail" ? "#FF6B6B" : "rgba(255,255,255,0.25)";

  return (
    <div
      className="flex items-start gap-3 p-3 rounded-xl transition-all"
      style={{
        background:
          state === "pass"
            ? "rgba(88,204,2,0.06)"
            : state === "fail"
            ? "rgba(255,107,107,0.06)"
            : "rgba(255,255,255,0.03)",
        border: `1px solid ${
          state === "pass"
            ? "rgba(88,204,2,0.20)"
            : state === "fail"
            ? "rgba(255,107,107,0.20)"
            : "rgba(255,255,255,0.07)"
        }`,
      }}
    >
      {/* Toggle buttons */}
      <div className="flex gap-1.5 shrink-0 mt-0.5">
        <button
          onClick={() => onChange(item.id, state === "pass" ? "unchecked" : "pass")}
          className="rounded-lg p-1 transition-all hover:scale-110"
          style={{
            background: state === "pass" ? "rgba(88,204,2,0.20)" : "rgba(255,255,255,0.06)",
            color: state === "pass" ? "#58CC02" : "rgba(255,255,255,0.25)",
          }}
          aria-label={`Mark "${item.label}" as pass`}
        >
          <CheckCircle2 size={14} strokeWidth={2.5} aria-hidden="true" />
        </button>
        <button
          onClick={() => onChange(item.id, state === "fail" ? "unchecked" : "fail")}
          className="rounded-lg p-1 transition-all hover:scale-110"
          style={{
            background: state === "fail" ? "rgba(255,107,107,0.20)" : "rgba(255,255,255,0.06)",
            color: state === "fail" ? "#FF6B6B" : "rgba(255,255,255,0.25)",
          }}
          aria-label={`Mark "${item.label}" as fail`}
        >
          <XCircle size={14} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>

      {/* Label + description */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold" style={{ color }}>
          {item.label}
        </p>
        <p className="text-white/35 text-[10px] mt-0.5 leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

/* ─── Review status display ────────────────────────────────────── */

type ReviewVerdict = "pending" | "approved" | "changes" | "rejected";

const VERDICT_CONFIG: Record<
  ReviewVerdict,
  { label: string; color: string; Icon: React.ElementType }
> = {
  pending: { label: "Pending Review", color: "#667085", Icon: Clock },
  approved: { label: "Approved", color: "#58CC02", Icon: CheckCircle2 },
  changes: { label: "Changes Requested", color: "#FFC800", Icon: AlertTriangle },
  rejected: { label: "Rejected", color: "#FF6B6B", Icon: XCircle },
};

/* ─── Page ─────────────────────────────────────────────────────── */

export default function AdminAIReviewPage() {
  const [queueIndex, setQueueIndex] = useState(0);
  const [safetyChecks, setSafetyChecks] = useState<Record<string, CheckState>>({});
  const [alignmentChecks, setAlignmentChecks] = useState<Record<string, CheckState>>({});
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});
  const [verdicts, setVerdicts] = useState<Record<string, ReviewVerdict>>({});
  const [firedAction, setFiredAction] = useState<string | null>(null);

  const story = aiStories[queueIndex] ?? null;

  function resetForStory(id: string) {
    setSafetyChecks({});
    setAlignmentChecks({});
    // keep notes and verdicts across stories
    setFiredAction(null);
    void id;
  }

  function navigate(dir: -1 | 1) {
    const next = queueIndex + dir;
    if (next < 0 || next >= aiStories.length) return;
    setQueueIndex(next);
    resetForStory(aiStories[next].id);
  }

  function updateCheck(
    setter: React.Dispatch<React.SetStateAction<Record<string, CheckState>>>,
    id: string,
    state: CheckState
  ) {
    setter((prev) => ({ ...prev, [id]: state }));
  }

  function setVerdict(v: ReviewVerdict) {
    if (!story) return;
    setVerdicts((prev) => ({ ...prev, [story.id]: v }));
    setFiredAction(v);
    setTimeout(() => setFiredAction(null), 2500);
  }

  function safetyPassCount() {
    return SAFETY_CHECKS.filter((c) => safetyChecks[c.id] === "pass").length;
  }
  function safetyFailCount() {
    return SAFETY_CHECKS.filter((c) => safetyChecks[c.id] === "fail").length;
  }
  function alignPassCount() {
    return ALIGNMENT_CHECKS.filter((c) => alignmentChecks[c.id] === "pass").length;
  }
  function allSafetyPassed() {
    return SAFETY_CHECKS.every((c) => safetyChecks[c.id] === "pass");
  }
  function allAlignmentPassed() {
    return ALIGNMENT_CHECKS.every((c) => alignmentChecks[c.id] === "pass");
  }

  if (aiStories.length === 0) {
    return (
      <DashboardShell>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <Bot size={48} className="mx-auto text-white/15 mb-4" strokeWidth={1.2} aria-hidden="true" />
            <p className="text-white/50 text-sm">No AI-generated stories in the review queue.</p>
          </div>
        </div>
      </DashboardShell>
    );
  }

  const level = readingLevels.find((l) => l.id === story.readingLevelId);
  const skill = readingSkills.find((s) => s.id === story.targetSkillId);
  const accent = level?.colourTheme ?? "#7C5CFF";
  const currentVerdict = verdicts[story.id] ?? "pending";
  const verdictCfg = VERDICT_CONFIG[currentVerdict];
  const vocabDiff = vocabDifficulty(story);
  const reviewedCount = Object.keys(verdicts).filter((k) => verdicts[k] !== "pending").length;

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* ── Header ─────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="flex items-center gap-3 mb-2">
            <Bot size={26} strokeWidth={1.6} className="text-[#7C5CFF]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold text-white">AI Content Review</h1>
              <p className="text-white/50 text-sm mt-0.5">
                Review AI-generated stories before they reach learners
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-3">
            <NextLink href="/admin" className="text-sm text-white/40 hover:text-white/70 transition-colors">← Admin</NextLink>
            <span className="text-white/20">|</span>
            <NextLink href="/admin/stories" className="text-sm text-white/40 hover:text-white/70 transition-colors">Story Library →</NextLink>
          </div>
        </div>

        {/* ── Queue summary ───────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7">
          {[
            { label: "In Queue", value: aiStories.length, color: "#7C5CFF" },
            { label: "Reviewed", value: reviewedCount, color: "#1CB0F6" },
            { label: "Approved", value: Object.values(verdicts).filter((v) => v === "approved").length, color: "#58CC02" },
            { label: "Needs Action", value: Object.values(verdicts).filter((v) => v === "changes" || v === "rejected").length, color: "#FFC800" },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="rounded-2xl p-4 border"
              style={{
                background: `${color}10`,
                borderColor: `${color}25`,
                borderLeft: `3px solid ${color}`,
                backdropFilter: "blur(12px)",
              }}
            >
              <p className="text-xl font-bold" style={{ color }}>{value}</p>
              <p className="text-white/45 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* ── Queue nav ───────────────────────────────────────── */}
        <div
          className="flex items-center justify-between gap-3 mb-5 px-4 py-3 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <button
            onClick={() => navigate(-1)}
            disabled={queueIndex === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white/50 hover:text-white/80 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            style={{ background: "rgba(255,255,255,0.06)" }}
            aria-label="Previous story"
          >
            <ChevronLeft size={13} strokeWidth={2} aria-hidden="true" />
            Prev
          </button>

          <div className="text-center">
            <p className="text-white/70 text-sm font-semibold">
              Story {queueIndex + 1} of {aiStories.length}
            </p>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              {aiStories.map((s, i) => {
                const v = verdicts[s.id] ?? "pending";
                const dotColor =
                  v === "approved" ? "#58CC02" : v === "changes" ? "#FFC800" : v === "rejected" ? "#FF6B6B" : i === queueIndex ? "#7C5CFF" : "rgba(255,255,255,0.20)";
                return (
                  <button
                    key={s.id}
                    onClick={() => { setQueueIndex(i); resetForStory(s.id); }}
                    className="w-2 h-2 rounded-full transition-all hover:scale-125"
                    style={{ background: dotColor }}
                    aria-label={`Go to story ${i + 1}: ${s.title}`}
                  />
                );
              })}
            </div>
          </div>

          <button
            onClick={() => navigate(1)}
            disabled={queueIndex === aiStories.length - 1}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white/50 hover:text-white/80 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            style={{ background: "rgba(255,255,255,0.06)" }}
            aria-label="Next story"
          >
            Next
            <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* ── Two-column layout ───────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">

          {/* ── LEFT: Story content ────────────────────────────── */}
          <div className="space-y-5">

            {/* Story header card */}
            <GlassCard accent={accent}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <Bot size={14} strokeWidth={2} style={{ color: "#7C5CFF" }} aria-hidden="true" />
                    <span className="text-[10px] font-semibold text-[#7C5CFF] uppercase tracking-wider">
                      AI Generated
                    </span>
                    <span
                      className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        background: `${verdictCfg.color}18`,
                        color: verdictCfg.color,
                      }}
                    >
                      <verdictCfg.Icon size={9} strokeWidth={2.5} aria-hidden="true" />
                      {verdictCfg.label}
                    </span>
                  </div>
                  <h2 className="text-white font-bold text-lg leading-tight mb-1">
                    {story.illustrationPlaceholder} {story.title}
                  </h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {[
                      { Icon: Layers, label: level?.name ?? story.readingLevelId, color: accent },
                      { Icon: GraduationCap, label: skill?.name ?? story.targetSkillId, color: "#1CB0F6" },
                      { Icon: FileText, label: `${story.wordCount} words`, color: "#FFC800" },
                      { Icon: Clock, label: `~${story.estimatedMinutes} min`, color: "#667085" },
                    ].map(({ Icon, label, color }) => (
                      <span
                        key={label}
                        className="flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full"
                        style={{ background: `${color}15`, color }}
                      >
                        <Icon size={9} strokeWidth={2.5} aria-hidden="true" />
                        {label}
                      </span>
                    ))}
                    {/* Vocab difficulty */}
                    <span
                      className="flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full"
                      style={{ background: `${vocabDiff.color}15`, color: vocabDiff.color }}
                    >
                      <BookOpen size={9} strokeWidth={2.5} aria-hidden="true" />
                      Vocab difficulty: {vocabDiff.label}
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Story text */}
            <section aria-labelledby="story-text-heading">
              <p
                id="story-text-heading"
                className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
              >
                Story Text — {story.sections.length} sections
              </p>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {story.sections.map((section, i) => (
                  <div
                    key={i}
                    className="px-4 py-3 text-white/75 text-sm leading-relaxed"
                    style={{
                      background: i % 2 === 0 ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
                      borderBottom: i < story.sections.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    }}
                  >
                    <span className="text-white/20 text-[10px] font-mono mr-2">{i + 1}</span>
                    {section}
                  </div>
                ))}
              </div>
            </section>

            {/* Vocabulary words */}
            <section aria-labelledby="vocab-heading">
              <p
                id="vocab-heading"
                className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
              >
                Vocabulary Words ({story.vocabularyWords.length}) — difficulty: {vocabDiff.label}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {story.vocabularyWords.map((v, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-3"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <div className="flex items-baseline gap-2 mb-0.5">
                      <p className="text-white font-bold text-sm">{v.word}</p>
                      <p className="text-white/30 text-[10px] font-mono">{v.soundHint}</p>
                    </div>
                    <p className="text-white/55 text-[11px] leading-relaxed">{v.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Comprehension questions */}
            <section aria-labelledby="questions-heading">
              <p
                id="questions-heading"
                className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
              >
                Comprehension Questions ({story.comprehensionQuestions.length})
              </p>
              <div className="space-y-2.5">
                {story.comprehensionQuestions.map((q, i) => (
                  <div
                    key={q.id}
                    className="rounded-xl p-4"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <div className="flex items-start gap-2 mb-2.5">
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5"
                        style={{ background: `${accent}20`, color: accent }}
                      >
                        Q{i + 1}
                      </span>
                      <p className="text-white/80 text-sm font-medium leading-snug">{q.question}</p>
                    </div>
                    <div className="space-y-1 ml-8">
                      {q.options.map((opt, oi) => (
                        <div
                          key={oi}
                          className="flex items-center gap-2 text-xs rounded-lg px-2.5 py-1.5"
                          style={
                            oi === q.correctAnswer
                              ? { background: "rgba(88,204,2,0.10)", color: "#58CC02" }
                              : { color: "rgba(255,255,255,0.40)", background: "rgba(255,255,255,0.03)" }
                          }
                        >
                          <span className="font-mono text-[10px] shrink-0">{String.fromCharCode(65 + oi)}.</span>
                          {opt}
                          {oi === q.correctAnswer && (
                            <CheckCircle2 size={10} strokeWidth={2.5} className="ml-auto shrink-0" aria-hidden="true" />
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-2 ml-8">
                      <span
                        className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-semibold"
                        style={{ background: `${accent}15`, color: accent }}
                      >
                        {q.type}
                      </span>
                      <p className="text-white/30 text-[10px] italic">{q.explanation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ── RIGHT: Checklists + verdict ────────────────────── */}
          <div className="space-y-5">

            {/* Content safety checklist */}
            <section aria-labelledby="safety-heading">
              <div className="flex items-center justify-between mb-3">
                <p
                  id="safety-heading"
                  className="text-white/35 text-[11px] font-semibold uppercase tracking-wider"
                >
                  Content Safety
                </p>
                <div className="flex items-center gap-2 text-[10px]">
                  <span style={{ color: "#58CC02" }}>{safetyPassCount()} pass</span>
                  {safetyFailCount() > 0 && (
                    <span style={{ color: "#FF6B6B" }}>{safetyFailCount()} fail</span>
                  )}
                  <span className="text-white/25">/ {SAFETY_CHECKS.length}</span>
                </div>
              </div>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {/* Header progress bar */}
                <div
                  className="h-1.5"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(safetyPassCount() / SAFETY_CHECKS.length) * 100}%`,
                      background: safetyFailCount() > 0 ? "#FF6B6B" : "#58CC02",
                    }}
                  />
                </div>
                <div className="p-3 space-y-2">
                  {SAFETY_CHECKS.map((item) => (
                    <ChecklistItem
                      key={item.id}
                      item={item}
                      state={safetyChecks[item.id] ?? "unchecked"}
                      onChange={(id, state) =>
                        updateCheck(setSafetyChecks, id, state)
                      }
                    />
                  ))}
                </div>
                {allSafetyPassed() && (
                  <div
                    className="mx-3 mb-3 px-3 py-2 rounded-xl flex items-center gap-2"
                    style={{ background: "rgba(88,204,2,0.10)", border: "1px solid rgba(88,204,2,0.20)" }}
                  >
                    <ShieldCheck size={13} style={{ color: "#58CC02" }} strokeWidth={2} aria-hidden="true" />
                    <p className="text-xs font-semibold" style={{ color: "#58CC02" }}>
                      All safety checks passed
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Reading level alignment checklist */}
            <section aria-labelledby="alignment-heading">
              <div className="flex items-center justify-between mb-3">
                <p
                  id="alignment-heading"
                  className="text-white/35 text-[11px] font-semibold uppercase tracking-wider"
                >
                  Level Alignment
                </p>
                <div className="flex items-center gap-2 text-[10px]">
                  <span style={{ color: accent }}>{alignPassCount()} pass</span>
                  <span className="text-white/25">/ {ALIGNMENT_CHECKS.length}</span>
                </div>
              </div>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div
                  className="h-1.5"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(alignPassCount() / ALIGNMENT_CHECKS.length) * 100}%`,
                      background: accent,
                    }}
                  />
                </div>
                <div className="p-3 space-y-2">
                  {ALIGNMENT_CHECKS.map((item) => (
                    <ChecklistItem
                      key={item.id}
                      item={item}
                      state={alignmentChecks[item.id] ?? "unchecked"}
                      onChange={(id, state) =>
                        updateCheck(setAlignmentChecks, id, state)
                      }
                    />
                  ))}
                </div>
                {allAlignmentPassed() && (
                  <div
                    className="mx-3 mb-3 px-3 py-2 rounded-xl flex items-center gap-2"
                    style={{ background: `${accent}12`, border: `1px solid ${accent}30` }}
                  >
                    <CheckCircle2 size={13} style={{ color: accent }} strokeWidth={2} aria-hidden="true" />
                    <p className="text-xs font-semibold" style={{ color: accent }}>
                      Level alignment confirmed
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Review notes */}
            <section aria-labelledby="notes-heading">
              <p
                id="notes-heading"
                className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
              >
                Review Notes
              </p>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.09)" }}
              >
                <textarea
                  rows={4}
                  placeholder="Add review notes, change requests, or observations…"
                  value={reviewNotes[story.id] ?? ""}
                  onChange={(e) =>
                    setReviewNotes((prev) => ({ ...prev, [story.id]: e.target.value }))
                  }
                  className="w-full bg-transparent text-white/70 text-xs leading-relaxed p-4 outline-none resize-none placeholder-white/20"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                  aria-label="Review notes"
                />
                {reviewNotes[story.id] && (
                  <div
                    className="flex items-center justify-between px-4 py-2"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}
                  >
                    <p className="text-white/25 text-[10px]">
                      {reviewNotes[story.id].length} characters
                    </p>
                    <button
                      onClick={() => setReviewNotes((prev) => ({ ...prev, [story.id]: "" }))}
                      className="text-white/25 hover:text-white/50 transition-colors"
                      aria-label="Clear review notes"
                    >
                      <X size={11} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Verdict actions */}
            <section aria-labelledby="verdict-heading">
              <p
                id="verdict-heading"
                className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
              >
                Verdict
              </p>

              {/* Current verdict badge */}
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4"
                style={{
                  background: `${verdictCfg.color}10`,
                  border: `1px solid ${verdictCfg.color}25`,
                }}
              >
                <verdictCfg.Icon size={14} style={{ color: verdictCfg.color }} strokeWidth={2} aria-hidden="true" />
                <p className="text-sm font-semibold" style={{ color: verdictCfg.color }}>
                  {verdictCfg.label}
                </p>
              </div>

              {/* Action buttons */}
              <div className="grid grid-cols-1 gap-2.5">
                <button
                  onClick={() => setVerdict("approved")}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all hover:brightness-110 active:scale-[0.98]"
                  style={{
                    background:
                      firedAction === "approved"
                        ? "rgba(88,204,2,0.22)"
                        : "rgba(88,204,2,0.10)",
                    color: "#58CC02",
                    border: `1px solid ${firedAction === "approved" ? "rgba(88,204,2,0.50)" : "rgba(88,204,2,0.25)"}`,
                  }}
                  aria-label="Approve story"
                >
                  <ThumbsUp size={14} strokeWidth={2.5} aria-hidden="true" />
                  Approve
                  {firedAction === "approved" && (
                    <CheckCircle2 size={13} strokeWidth={2.5} className="ml-auto" aria-hidden="true" />
                  )}
                </button>

                <button
                  onClick={() => setVerdict("changes")}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all hover:brightness-110 active:scale-[0.98]"
                  style={{
                    background:
                      firedAction === "changes"
                        ? "rgba(255,200,0,0.18)"
                        : "rgba(255,200,0,0.08)",
                    color: "#FFC800",
                    border: `1px solid ${firedAction === "changes" ? "rgba(255,200,0,0.45)" : "rgba(255,200,0,0.22)"}`,
                  }}
                  aria-label="Request changes to story"
                >
                  <MessageSquare size={14} strokeWidth={2.5} aria-hidden="true" />
                  Request Changes
                  {firedAction === "changes" && (
                    <CheckCircle2 size={13} strokeWidth={2.5} className="ml-auto" aria-hidden="true" />
                  )}
                </button>

                <button
                  onClick={() => setVerdict("rejected")}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all hover:brightness-110 active:scale-[0.98]"
                  style={{
                    background:
                      firedAction === "rejected"
                        ? "rgba(255,107,107,0.18)"
                        : "rgba(255,107,107,0.07)",
                    color: "#FF6B6B",
                    border: `1px solid ${firedAction === "rejected" ? "rgba(255,107,107,0.45)" : "rgba(255,107,107,0.20)"}`,
                  }}
                  aria-label="Reject story"
                >
                  <X size={14} strokeWidth={2.5} aria-hidden="true" />
                  Reject
                  {firedAction === "rejected" && (
                    <CheckCircle2 size={13} strokeWidth={2.5} className="ml-auto" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Checklist readiness warning */}
              {currentVerdict === "pending" && (safetyPassCount() < SAFETY_CHECKS.length || alignPassCount() < ALIGNMENT_CHECKS.length) && (
                <div
                  className="mt-3 px-3 py-2.5 rounded-xl flex items-start gap-2"
                  style={{ background: "rgba(255,200,0,0.07)", border: "1px solid rgba(255,200,0,0.18)" }}
                >
                  <AlertTriangle size={12} style={{ color: "#FFC800" }} strokeWidth={2} className="shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-[10px] leading-relaxed" style={{ color: "#FFC800" }}>
                    Complete both checklists before approving. Unanswered items may indicate an incomplete review.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
