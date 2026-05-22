"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Lock, Clock, BookOpen, Plus, Wand2 } from "lucide-react";
import { DynamicIcon } from "@/components/icons";
import { stories } from "@/lib/mock-data/stories";
import { readingLevels } from "@/lib/mock-data/reading-levels";
import { currentLearner } from "@/lib/mock-data/learners";
import { getSkillById } from "@/lib/mock-data/skills";

/* ─── Helpers ──────────────────────────────────────────────────── */

function getLevelOrder(levelId: string): number {
  const level = readingLevels.find((l) => l.id === levelId);
  return level?.order ?? 99;
}

const currentLevelOrder = getLevelOrder(currentLearner.currentReadingLevelId);

/* ─── Book Cover Card ──────────────────────────────────────────── */

function BookCover({
  storyId,
  title,
  icon,
  colourTheme,
  wordCount,
  minutes,
  skillName,
  locked,
  coverImageUrl,
}: {
  storyId: string;
  title: string;
  icon: string;
  colourTheme: string;
  wordCount: number;
  minutes: number;
  skillName: string;
  locked: boolean;
  coverImageUrl?: string;
}) {
  const inner = (
    <div
      className="relative flex flex-col items-center justify-between rounded-2xl overflow-hidden shrink-0 transition-transform hover:scale-[1.03] active:scale-[0.98]"
      style={{
        width: 156,
        height: 220,
        background: locked
          ? "rgba(255,255,255,0.04)"
          : `linear-gradient(160deg, ${colourTheme}55 0%, ${colourTheme}22 100%)`,
        border: `1px solid ${locked ? "rgba(255,255,255,0.06)" : `${colourTheme}44`}`,
      }}
    >
      {/* Cover image or icon area */}
      <div className="flex-1 flex items-center justify-center w-full relative overflow-hidden">
        {locked ? (
          <Lock size={36} className="text-white/15" strokeWidth={1.5} />
        ) : coverImageUrl ? (
          <Image
            src={coverImageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="156px"
            unoptimized={coverImageUrl.startsWith("data:")}
          />
        ) : (
          <DynamicIcon
            name={icon}
            size={48}
            strokeWidth={1.2}
            className="opacity-80"
            style={{ color: colourTheme }}
          />
        )}
      </div>

      {/* Title + meta */}
      <div className="w-full px-3 pb-3">
        <p
          className={`text-xs font-bold leading-tight mb-1.5 line-clamp-2 ${
            locked ? "text-white/20" : "text-white"
          }`}
        >
          {title}
        </p>
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
            style={{
              background: locked ? "rgba(255,255,255,0.05)" : `${colourTheme}30`,
              color: locked ? "rgba(255,255,255,0.2)" : colourTheme,
            }}
          >
            <Clock size={9} strokeWidth={2} /> {minutes}m
          </span>
          <span
            className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
            style={{
              background: locked ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.08)",
              color: locked ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.6)",
            }}
          >
            {wordCount}w
          </span>
        </div>
        {!locked && skillName && (
          <p className="text-[9px] text-white/40 font-medium mt-1 truncate">
            {skillName}
          </p>
        )}
      </div>

      {/* Locked overlay */}
      {locked && (
        <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      )}
    </div>
  );

  if (locked) return inner;
  return (
    <Link href={`/learner/read/${storyId}`} className="shrink-0">
      {inner}
    </Link>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function ReadLibraryPage() {
  // Fetch saved AI-generated stories
  const [savedStories, setSavedStories] = useState<
    { id: string; title: string; coverImageUrl?: string; wordCount: number; estimatedMinutes: number }[]
  >([]);

  useEffect(() => {
    fetch("/api/ai/saved-stories")
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) setSavedStories(json.data);
      })
      .catch(() => {});
  }, []);

  // Group stories by reading level, sorted by level order
  const rows = useMemo(() => {
    const grouped = new Map<string, typeof stories>();
    for (const story of stories) {
      const list = grouped.get(story.readingLevelId) ?? [];
      list.push(story);
      grouped.set(story.readingLevelId, list);
    }

    return readingLevels
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((level) => ({
        level,
        stories: grouped.get(level.id) ?? [],
        locked: level.order > currentLevelOrder,
      }))
      .filter((row) => row.stories.length > 0);
  }, []);

  return (
    <div className="px-4 md:px-8 pt-6 pb-24 max-w-[1200px] mx-auto">
      {/* ── Page header ─────────────────────────────────────────── */}
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <BookOpen size={28} className="text-white" strokeWidth={1.8} aria-hidden="true" />
          <h1 className="text-white font-extrabold text-3xl md:text-4xl font-nunito">Story Library</h1>
        </div>
        <p className="text-white/55 text-sm mt-1">Pick a story and power up your reading!</p>
      </div>

      {/* ── Hero: Create Your Own Story ─────────────────────────── */}
      <Link
        href="/learner/read/create"
        className="w-full rounded-3xl p-6 md:p-8 mb-8 text-left transition-transform hover:scale-[1.01] active:scale-[0.99] block"
        style={{
          background: "linear-gradient(135deg, #7C5CFF33 0%, #1CB0F622 50%, #58CC0222 100%)",
          border: "1px solid rgba(124,92,255,0.25)",
        }}
      >
        <div className="flex items-center gap-4 md:gap-6">
          <div
            className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: "rgba(124,92,255,0.2)", border: "1px solid rgba(124,92,255,0.3)" }}
          >
            <Wand2 size={32} className="text-[#7C5CFF]" strokeWidth={1.5} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-white font-extrabold text-lg md:text-xl">
                Create Your Own Story
              </h2>
              <Sparkles size={18} className="text-[#FFC800] shrink-0" strokeWidth={2} />
            </div>
            <p className="text-white/50 text-sm md:text-base leading-relaxed">
              Pick your favourite topic and we&apos;ll write a story just for you at your reading level.
            </p>
          </div>
          <Plus size={28} className="text-white/30 shrink-0 hidden md:block" strokeWidth={1.5} />
        </div>
      </Link>

      {/* ── Your AI Stories ─────────────────────────────────────── */}
      {savedStories.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center gap-2.5 mb-3 px-1">
            <Sparkles size={18} strokeWidth={1.6} className="text-[#FFC800]" />
            <h3 className="font-bold text-sm text-white/85">Your Stories</h3>
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "rgba(255,200,0,0.15)", color: "#FFC800" }}
            >
              {savedStories.length} {savedStories.length === 1 ? "book" : "books"}
            </span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {savedStories.map((s) => (
              <Link key={s.id} href={`/learner/read/${s.id}`} className="shrink-0">
                <div
                  className="relative flex flex-col items-center justify-between rounded-2xl overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.98]"
                  style={{
                    width: 156,
                    height: 220,
                    background: "linear-gradient(160deg, rgba(255,200,0,0.2) 0%, rgba(124,92,255,0.15) 100%)",
                    border: "1px solid rgba(255,200,0,0.3)",
                  }}
                >
                  <div className="flex-1 flex items-center justify-center w-full relative overflow-hidden">
                    {s.coverImageUrl ? (
                      <Image
                        src={s.coverImageUrl}
                        alt={s.title}
                        fill
                        className="object-cover"
                        sizes="156px"
                      />
                    ) : (
                      <Wand2 size={48} strokeWidth={1.2} className="text-[#FFC800] opacity-60" />
                    )}
                  </div>
                  <div className="w-full px-3 pb-3">
                    <p className="text-xs font-bold leading-tight mb-1.5 line-clamp-2 text-white">
                      {s.title}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(255,200,0,0.2)", color: "#FFC800" }}>
                        <Clock size={9} strokeWidth={2} /> {s.estimatedMinutes}m
                      </span>
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)" }}>
                        {s.wordCount}w
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── Library Rows ────────────────────────────────────────── */}
      <div className="space-y-8">
        {rows.map(({ level, stories: levelStories, locked }) => (
          <section key={level.id}>
            {/* Row header */}
            <div className="flex items-center gap-2.5 mb-3 px-1">
              <DynamicIcon
                name={level.icon}
                size={18}
                strokeWidth={1.6}
                style={{ color: locked ? "rgba(255,255,255,0.2)" : level.colourTheme }}
              />
              <h3
                className="font-bold text-sm"
                style={{ color: locked ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.85)" }}
              >
                {level.planetName}
              </h3>
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: locked ? "rgba(255,255,255,0.04)" : `${level.colourTheme}20`,
                  color: locked ? "rgba(255,255,255,0.2)" : level.colourTheme,
                }}
              >
                {levelStories.length} {levelStories.length === 1 ? "book" : "books"}
              </span>
              {locked && (
                <span className="ml-auto flex items-center gap-1 text-white/20 text-[10px] font-semibold">
                  <Lock size={10} strokeWidth={2} /> Locked
                </span>
              )}
            </div>

            {/* Horizontal scroll row */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {levelStories.map((story) => {
                const skill = getSkillById(story.targetSkillId);
                return (
                  <BookCover
                    key={story.id}
                    storyId={story.id}
                    title={story.title}
                    icon={story.illustrationPlaceholder}
                    colourTheme={level.colourTheme}
                    wordCount={story.wordCount}
                    minutes={story.estimatedMinutes}
                    skillName={skill?.learnerFriendlyLabel ?? ""}
                    locked={locked}
                    coverImageUrl={story.coverImageUrl}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>

    </div>
  );
}
