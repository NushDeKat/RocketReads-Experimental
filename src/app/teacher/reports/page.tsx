"use client";

import { useState } from "react";
import {
  BarChart2, Users, Clock, BookOpen, Rocket,
  TrendingUp, AlertCircle, CheckCircle2, Download,
  Target, ArrowRight,
} from "lucide-react";
import { DynamicIcon } from "@/components/icons";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { teacherClassSummary } from "@/lib/mock-data/reports";
import Link from "next/link";

/* ─── Supplemental time-series data ───────────────────────────── */

const FLUENCY_GROWTH = [
  { week: "Wk 28 Apr", score: 56 },
  { week: "Wk 5 May",  score: 60 },
  { week: "Wk 12 May", score: 62 },
  { week: "Wk 19 May", score: 64 },
];

const COMP_GROWTH = [
  { week: "Wk 28 Apr", score: 60 },
  { week: "Wk 5 May",  score: 63 },
  { week: "Wk 12 May", score: 65 },
  { week: "Wk 19 May", score: 67 },
];

const WEEKLY_ACTIVITY = [
  { week: "Wk 28 Apr", minutes: 210, stories: 12, missions: 15 },
  { week: "Wk 5 May",  minutes: 245, stories: 15, missions: 18 },
  { week: "Wk 12 May", minutes: 260, stories: 16, missions: 20 },
  { week: "Wk 19 May", minutes: 284, stories: 18, missions: 22 },
];

const SKILL_MASTERY = [
  { skill: "Letter-Sound Knowledge", mastery: 70, color: "#1CB0F6", trend: "improving" as const },
  { skill: "Blending",               mastery: 52, color: "#FFC800", trend: "improving" as const },
  { skill: "Sight Words",            mastery: 61, color: "#58CC02", trend: "improving" as const },
  { skill: "Fluency",                mastery: 44, color: "#7C5CFF", trend: "needs-support" as const },
  { skill: "Comprehension",          mastery: 58, color: "#FF6B6B", trend: "steady" as const },
];

const URGENCY_STYLE: Record<string, { bg: string; color: string; label: string }> = {
  high:   { bg: "rgba(255,107,107,0.15)", color: "#FF6B6B", label: "High" },
  medium: { bg: "rgba(255,200,0,0.15)",   color: "#FFC800", label: "Medium" },
  low:    { bg: "rgba(88,204,2,0.15)",    color: "#58CC02", label: "Low" },
};

const TREND_LABEL: Record<string, { color: string; icon: string; text: string }> = {
  improving:       { color: "#58CC02", icon: "TrendingUp",   text: "Improving" },
  steady:          { color: "#1CB0F6", icon: "Minus",        text: "Steady" },
  "needs-support": { color: "#FF6B6B", icon: "TrendingDown", text: "Needs support" },
};

/* ─── BarSeries ────────────────────────────────────────────────── */

function BarSeries({
  data,
  valueKey,
  labelKey,
  color,
  unit = "",
  maxValue,
}: {
  data: Record<string, string | number>[];
  valueKey: string;
  labelKey: string;
  color: string;
  unit?: string;
  maxValue?: number;
}) {
  const vals = data.map((d) => Number(d[valueKey]));
  const max = maxValue ?? Math.max(...vals);
  return (
    <div className="flex items-end gap-3">
      {data.map((d, i) => {
        const val = Number(d[valueKey]);
        const pct = max > 0 ? (val / max) * 100 : 0;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
            <span className="text-white/60 text-[10px] font-semibold">
              {val}{unit}
            </span>
            <div
              className="w-full rounded-t-lg"
              style={{
                height: `${Math.max(6, Math.round(pct * 0.7))}px`,
                background: `linear-gradient(180deg, ${color}, ${color}88)`,
              }}
            />
            <span className="text-white/30 text-[9px] text-center leading-tight">
              {String(d[labelKey])}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function TeacherReportsPage() {
  const [exported, setExported] = useState(false);
  const { className, weekStart, weekEnd } = teacherClassSummary;

  const weekLabel = (() => {
    const s = new Date(weekStart);
    const e = new Date(weekEnd);
    return `${s.getDate()} ${s.toLocaleString("en-GB", { month: "short" })} – ${e.getDate()} ${e.toLocaleString("en-GB", { month: "short", year: "numeric" })}`;
  })();

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <BarChart2
                size={26}
                strokeWidth={1.6}
                className="text-[#1CB0F6]"
                aria-hidden="true"
              />
              <div>
                <h1 className="text-2xl font-bold text-white">Class Reports</h1>
                <p className="text-white/50 text-sm mt-0.5">
                  {className} · {weekLabel}
                </p>
              </div>
            </div>
            <button
              onClick={() => setExported(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:brightness-110 active:scale-[0.97]"
              style={
                exported
                  ? { background: "rgba(88,204,2,0.15)", color: "#58CC02", borderColor: "#58CC02" }
                  : { background: "rgba(28,176,246,0.12)", color: "#1CB0F6", borderColor: "rgba(28,176,246,0.35)" }
              }
              aria-label="Export PDF report"
            >
              {exported ? (
                <>
                  <CheckCircle2 size={14} strokeWidth={2.5} aria-hidden="true" />
                  Report Ready (PDF)
                </>
              ) : (
                <>
                  <Download size={14} strokeWidth={2} aria-hidden="true" />
                  Export PDF Report
                </>
              )}
            </button>
          </div>
          <div className="flex gap-3 mt-3">
            <Link
              href="/teacher"
              className="text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              ← Overview
            </Link>
            <span className="text-white/20">|</span>
            <Link
              href="/teacher/learners"
              className="text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              All Learners →
            </Link>
          </div>
        </div>

        {/* ── 1. Weekly class activity ─────────────────────────── */}
        <section aria-labelledby="activity-heading" className="mb-7">
          <p
            id="activity-heading"
            className="text-white/40 text-[11px] font-semibold uppercase tracking-wider mb-3"
          >
            Weekly Class Activity
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
            {[
              {
                label: "Active Learners",
                value: teacherClassSummary.activeThisWeek,
                sub: `of ${teacherClassSummary.totalLearners} enrolled`,
                Icon: Users,
                accent: "#58CC02",
              },
              {
                label: "Reading Minutes",
                value: teacherClassSummary.readingMinutesTotal,
                sub: "this week",
                Icon: Clock,
                accent: "#1CB0F6",
              },
              {
                label: "Stories Completed",
                value: teacherClassSummary.storiesCompletedTotal,
                sub: "this week",
                Icon: BookOpen,
                accent: "#7C5CFF",
              },
              {
                label: "Missions Done",
                value: teacherClassSummary.missionsCompletedTotal,
                sub: "this week",
                Icon: Rocket,
                accent: "#FFC800",
              },
            ].map(({ label, value, sub, Icon, accent }) => (
              <GlassCard key={label} accent={accent}>
                <Icon
                  size={16}
                  strokeWidth={1.8}
                  className="mb-2"
                  style={{ color: accent }}
                  aria-hidden="true"
                />
                <p className="text-2xl font-bold leading-none" style={{ color: accent }}>
                  {value}
                </p>
                <p className="text-white font-medium text-xs mt-1">{label}</p>
                <p className="text-white/35 text-[10px] mt-0.5">{sub}</p>
              </GlassCard>
            ))}
          </div>

          {/* Reading minutes 4-week bar chart */}
          <GlassCard>
            <p className="text-white font-semibold text-sm mb-0.5">
              Reading Minutes — 4-Week Trend
            </p>
            <p className="text-white/40 text-xs mb-4">Total class reading time per week</p>
            <BarSeries
              data={WEEKLY_ACTIVITY as Record<string, string | number>[]}
              valueKey="minutes"
              labelKey="week"
              color="#1CB0F6"
              unit=" min"
            />
            <div
              className="mt-5 pt-4 grid grid-cols-2 gap-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div>
                <p className="text-white/35 text-[10px] uppercase tracking-wider mb-2">
                  Stories completed per week
                </p>
                <BarSeries
                  data={WEEKLY_ACTIVITY as Record<string, string | number>[]}
                  valueKey="stories"
                  labelKey="week"
                  color="#7C5CFF"
                  maxValue={25}
                />
              </div>
              <div>
                <p className="text-white/35 text-[10px] uppercase tracking-wider mb-2">
                  Missions completed per week
                </p>
                <BarSeries
                  data={WEEKLY_ACTIVITY as Record<string, string | number>[]}
                  valueKey="missions"
                  labelKey="week"
                  color="#FFC800"
                  maxValue={25}
                />
              </div>
            </div>
          </GlassCard>
        </section>

        {/* ── 2. Skill mastery ────────────────────────────────── */}
        <section aria-labelledby="skill-heading" className="mb-7">
          <GlassCard>
            <p id="skill-heading" className="text-white font-semibold text-sm mb-0.5">
              Skill Mastery — Class Average
            </p>
            <p className="text-white/40 text-xs mb-5">
              Percentage of learners demonstrating mastery per skill
            </p>
            <div className="space-y-5">
              {SKILL_MASTERY.map((s) => {
                const trendInfo = TREND_LABEL[s.trend];
                return (
                  <div key={s.skill}>
                    <div className="flex justify-between items-end mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-white/80 text-sm font-medium">{s.skill}</p>
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                          style={{
                            background: `${trendInfo.color}18`,
                            color: trendInfo.color,
                          }}
                        >
                          <DynamicIcon name={trendInfo.icon} size={10} strokeWidth={2} />
                          {trendInfo.text}
                        </span>
                      </div>
                      <p
                        className="text-sm font-bold shrink-0"
                        style={{ color: s.color }}
                      >
                        {s.mastery}%
                      </p>
                    </div>
                    <div
                      className="h-2.5 rounded-full overflow-hidden"
                      style={{ background: "rgba(255,255,255,0.08)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${s.mastery}%`,
                          background: `linear-gradient(90deg, ${s.color}88, ${s.color})`,
                        }}
                        role="progressbar"
                        aria-valuenow={s.mastery}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${s.skill} mastery: ${s.mastery}%`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div
              className="mt-5 pt-4 flex flex-wrap gap-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
            >
              {Object.entries(TREND_LABEL).map(([key, t]) => (
                <div key={key} className="text-xs text-white/40 flex items-center gap-1.5">
                  <span style={{ color: t.color }}>●</span>
                  {t.text}
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        {/* ── 3 & 4. Fluency + comprehension growth ───────────── */}
        <section aria-label="Fluency and comprehension growth" className="mb-7">
          <div className="grid md:grid-cols-2 gap-4">

            {/* Fluency growth */}
            <GlassCard accent="#7C5CFF">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp size={15} className="text-[#7C5CFF]" strokeWidth={2} aria-hidden="true" />
                <p className="text-white font-semibold text-sm">Fluency Growth</p>
              </div>
              <p className="text-white/40 text-xs mb-4">
                Class average fluency score — 4 weeks
              </p>
              <BarSeries
                data={FLUENCY_GROWTH as Record<string, string | number>[]}
                valueKey="score"
                labelKey="week"
                color="#7C5CFF"
                maxValue={100}
              />
              <div
                className="mt-4 pt-3 grid grid-cols-3 gap-2"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div>
                  <p className="text-white/35 text-[10px] uppercase tracking-wider">Now</p>
                  <p className="text-xl font-bold text-[#7C5CFF]">
                    {teacherClassSummary.averageFluencyScore}
                  </p>
                </div>
                <div>
                  <p className="text-white/35 text-[10px] uppercase tracking-wider">4-wk gain</p>
                  <p className="text-xl font-bold text-[#58CC02]">
                    +{FLUENCY_GROWTH[FLUENCY_GROWTH.length - 1].score - FLUENCY_GROWTH[0].score}
                  </p>
                </div>
                <div>
                  <p className="text-white/35 text-[10px] uppercase tracking-wider">Target</p>
                  <p className="text-xl font-bold text-white/40">75</p>
                </div>
              </div>
            </GlassCard>

            {/* Comprehension growth */}
            <GlassCard accent="#FF6B6B">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp size={15} className="text-[#FF6B6B]" strokeWidth={2} aria-hidden="true" />
                <p className="text-white font-semibold text-sm">Comprehension Growth</p>
              </div>
              <p className="text-white/40 text-xs mb-4">
                Class average comprehension score — 4 weeks
              </p>
              <BarSeries
                data={COMP_GROWTH as Record<string, string | number>[]}
                valueKey="score"
                labelKey="week"
                color="#FF6B6B"
                maxValue={100}
              />
              <div
                className="mt-4 pt-3 grid grid-cols-3 gap-2"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div>
                  <p className="text-white/35 text-[10px] uppercase tracking-wider">Now</p>
                  <p className="text-xl font-bold text-[#FF6B6B]">
                    {teacherClassSummary.averageComprehensionScore}
                  </p>
                </div>
                <div>
                  <p className="text-white/35 text-[10px] uppercase tracking-wider">4-wk gain</p>
                  <p className="text-xl font-bold text-[#58CC02]">
                    +{COMP_GROWTH[COMP_GROWTH.length - 1].score - COMP_GROWTH[0].score}
                  </p>
                </div>
                <div>
                  <p className="text-white/35 text-[10px] uppercase tracking-wider">Target</p>
                  <p className="text-xl font-bold text-white/40">80</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ── 5. Recommended focus for next week ──────────────── */}
        <section aria-labelledby="focus-heading" className="mb-7">
          <GlassCard accent="#FFC800">
            <div className="flex items-center gap-2 mb-3">
              <Target size={16} className="text-[#FFC800]" strokeWidth={1.8} aria-hidden="true" />
              <p id="focus-heading" className="text-white font-semibold">
                Recommended Focus — Next Week
              </p>
              <span
                className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                style={{ background: "rgba(255,200,0,0.15)", color: "#FFC800" }}
              >
                AI suggestion
              </span>
            </div>
            <p className="text-white/75 text-sm leading-relaxed mb-4">
              {teacherClassSummary.recommendedClassFocus}
            </p>
            <div className="space-y-2">
              {teacherClassSummary.learnersNeedingSupport.map((l) => {
                const style = URGENCY_STYLE[l.urgency] ?? URGENCY_STYLE.low;
                return (
                  <div
                    key={l.learnerId}
                    className="flex items-start gap-3 rounded-xl p-3"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <span
                      className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded-full mt-0.5"
                      style={{ background: style.bg, color: style.color }}
                    >
                      {style.label}
                    </span>
                    <div className="min-w-0">
                      <p className="text-white/80 text-sm font-medium">{l.learnerName}</p>
                      <p className="text-white/45 text-xs leading-relaxed mt-0.5">
                        {l.recommendedAction}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div
              className="mt-4 pt-3 flex items-center justify-between"
              style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
            >
              <p className="text-white/40 text-xs">
                <AlertCircle
                  size={11}
                  className="inline mr-1 text-[#FFC800]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                {
                  teacherClassSummary.learnersNeedingSupport.filter(
                    (l) => l.urgency === "high"
                  ).length
                }{" "}
                high-urgency learners this week
              </p>
              <Link
                href="/teacher/groups"
                className="flex items-center gap-1.5 text-[#FFC800] text-xs font-semibold hover:brightness-125 transition-all"
              >
                View Groups
                <ArrowRight size={12} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </GlassCard>
        </section>

        {/* ── Trend summary footer ─────────────────────────────── */}
        <div
          className="rounded-2xl px-5 py-4 flex items-start gap-3"
          style={{
            background: "rgba(88,204,2,0.07)",
            border: "1px solid rgba(88,204,2,0.15)",
          }}
        >
          <TrendingUp
            size={16}
            className="text-[#58CC02] shrink-0 mt-0.5"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <div>
            <p className="text-[#58CC02] text-xs font-semibold mb-0.5">
              Class trend:{" "}
              {teacherClassSummary.weeklyTrend === "improving"
                ? "Improving"
                : teacherClassSummary.weeklyTrend === "steady"
                ? "Steady"
                : "Declining"}
            </p>
            <p className="text-white/40 text-xs leading-relaxed">
              Overall, the class is making measurable progress. Fluency and blending remain
              the priority skill gaps. Comprehension is trending steadily upward. Continued
              small-group support for the 3 flagged learners is recommended this week.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
