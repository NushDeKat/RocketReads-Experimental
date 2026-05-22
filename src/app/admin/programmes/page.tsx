"use client";

import { useState } from "react";
import {
  Building2, Users, BookOpen, Bot, TrendingUp, Clock,
  CheckCircle2, AlertTriangle, Lightbulb, Globe, CalendarDays,
  School, BarChart3, FileText,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { programmeSummary } from "@/lib/mock-data/reports";
import NextLink from "next/link";

/* ─── Bar ──────────────────────────────────────────────────────── */

function Bar({
  value,
  max,
  color,
  height = 28,
  label,
  sublabel,
}: {
  value: number;
  max: number;
  color: string;
  height?: number;
  label?: string;
  sublabel?: string;
}) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div>
      {(label || sublabel) && (
        <div className="flex items-center justify-between mb-1">
          {label && <p className="text-white/60 text-xs">{label}</p>}
          {sublabel && <p className="text-xs font-semibold" style={{ color }}>{sublabel}</p>}
        </div>
      )}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height, background: "rgba(255,255,255,0.07)" }}
      >
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function AdminProgrammesPage() {
  const p = programmeSummary;
  const [reportFired, setReportFired] = useState(false);

  function handleReport() {
    setReportFired(true);
    setTimeout(() => setReportFired(false), 2500);
  }

  // Engagement chart: find max active learners for normalisation
  const maxActive = Math.max(...p.weeklyEngagement.map((w) => w.activeLearners));
  const maxMinutes = Math.max(...p.weeklyEngagement.map((w) => w.readingMinutes));

  // Format dates
  function fmtDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-ZA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  const insightCards = [
    {
      key: "access",
      label: "Access & Engagement",
      text: p.insights.accessInsight,
      color: "#1CB0F6",
      Icon: Users,
    },
    {
      key: "learning",
      label: "Learning Progress",
      text: p.insights.learningProgressInsight,
      color: "#58CC02",
      Icon: TrendingUp,
    },
    {
      key: "intervention",
      label: "Intervention Signal",
      text: p.insights.interventionInsight,
      color: "#FFC800",
      Icon: AlertTriangle,
    },
  ];

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* ── Header ─────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
            <div className="flex items-center gap-3">
              <Building2 size={26} strokeWidth={1.6} className="text-[#1CB0F6]" aria-hidden="true" />
              <div>
                <h1 className="text-2xl font-bold text-white">Programme Dashboard</h1>
                <p className="text-white/50 text-sm mt-0.5">
                  Sponsor impact · School performance · Engagement data
                </p>
              </div>
            </div>
            {/* Generate report button */}
            <button
              onClick={handleReport}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:brightness-110 active:scale-[0.97]"
              style={{
                background: reportFired ? "rgba(88,204,2,0.20)" : "rgba(28,176,246,0.15)",
                color: reportFired ? "#58CC02" : "#1CB0F6",
                border: `1px solid ${reportFired ? "rgba(88,204,2,0.40)" : "rgba(28,176,246,0.35)"}`,
              }}
              aria-label="Generate sponsor report"
            >
              {reportFired ? (
                <CheckCircle2 size={14} strokeWidth={2.5} aria-hidden="true" />
              ) : (
                <FileText size={14} strokeWidth={2} aria-hidden="true" />
              )}
              {reportFired ? "Report Queued" : "Generate Sponsor Report"}
            </button>
          </div>
          <div className="flex gap-3 mt-3">
            <NextLink href="/admin" className="text-sm text-white/40 hover:text-white/70 transition-colors">← Admin</NextLink>
          </div>
        </div>

        {/* ── 1. Programme overview ───────────────────────────── */}
        <section aria-labelledby="overview-heading" className="mb-7">
          <p
            id="overview-heading"
            className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
          >
            Programme Overview
          </p>
          <GlassCard accent="#1CB0F6" className="p-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
              {[
                {
                  Icon: Building2,
                  label: "Programme",
                  value: p.programmeName,
                  color: "#1CB0F6",
                },
                {
                  Icon: Lightbulb,
                  label: "Sponsor",
                  value: p.sponsorName,
                  color: "#FFC800",
                },
                {
                  Icon: Globe,
                  label: "Region",
                  value: p.region,
                  color: "#7C5CFF",
                },
                {
                  Icon: CalendarDays,
                  label: "Active period",
                  value: `${fmtDate(p.activeFrom)} – ${fmtDate(p.activeTo)}`,
                  color: "#667085",
                },
                {
                  Icon: School,
                  label: "Schools enrolled",
                  value: `${p.numberOfSchools} schools`,
                  color: "#58CC02",
                },
                {
                  Icon: Users,
                  label: "Learners enrolled",
                  value: `${p.numberOfLearners} learners`,
                  color: "#FF6B6B",
                },
              ].map(({ Icon, label, value, color }) => (
                <div key={label} className="flex items-start gap-3">
                  <div
                    className="rounded-xl p-2 shrink-0 mt-0.5"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={14} strokeWidth={1.8} style={{ color }} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-white/35 text-[10px] uppercase tracking-wider">{label}</p>
                    <p className="text-white/85 text-sm font-semibold mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        {/* ── 2. Impact KPIs ──────────────────────────────────── */}
        <section aria-labelledby="kpi-heading" className="mb-7">
          <p
            id="kpi-heading"
            className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
          >
            Impact KPIs — Programme to Date
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              {
                label: "Learners Reached",
                value: p.numberOfLearners,
                suffix: "",
                color: "#1CB0F6",
                Icon: Users,
              },
              {
                label: "Active Learners",
                value: `${p.activeLearnersPercent}%`,
                suffix: "",
                color: "#58CC02",
                Icon: TrendingUp,
              },
              {
                label: "Reading Minutes",
                value: p.readingMinutesTotal.toLocaleString(),
                suffix: "",
                color: "#7C5CFF",
                Icon: Clock,
              },
              {
                label: "Stories Completed",
                value: p.storiesCompletedTotal.toLocaleString(),
                suffix: "",
                color: "#FFC800",
                Icon: BookOpen,
              },
              {
                label: "AI Coaching Sessions",
                value: p.aiCoachingSessionsTotal.toLocaleString(),
                suffix: "",
                color: "#FF6B6B",
                Icon: Bot,
              },
              {
                label: "Avg. Reading Growth",
                value: `+${p.averageReadingGrowthLevels}`,
                suffix: " levels",
                color: "#58CC02",
                Icon: BarChart3,
              },
            ].map(({ label, value, suffix, color, Icon }) => (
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
                <Icon size={13} style={{ color }} strokeWidth={1.8} className="mb-1.5" aria-hidden="true" />
                <p className="text-xl font-bold" style={{ color }}>
                  {value}
                  {suffix && <span className="text-sm font-medium">{suffix}</span>}
                </p>
                <p className="text-white/40 text-[10px] mt-0.5 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">

            {/* ── 3. School comparison ──────────────────────────── */}
            <section aria-labelledby="schools-heading">
              <p
                id="schools-heading"
                className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
              >
                School Comparison ({p.numberOfSchools} schools)
              </p>
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                }}
              >
                {/* Column headers */}
                <div
                  className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-4 py-2.5"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {["School", "Learners", "Active %", "Stories", "Growth"].map((h) => (
                    <p key={h} className="text-[10px] font-semibold text-white/30 uppercase tracking-wider text-right first:text-left">
                      {h}
                    </p>
                  ))}
                </div>

                {p.schools.map((school, idx) => {
                  const isTop = school.averageLevelGrowth === Math.max(...p.schools.map((s) => s.averageLevelGrowth));
                  return (
                    <div
                      key={school.schoolName}
                      className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-4 py-3 items-center"
                      style={{
                        borderBottom: idx < p.schools.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                        background: isTop ? "rgba(88,204,2,0.04)" : undefined,
                      }}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-white/80 text-sm font-medium truncate">{school.schoolName}</p>
                          {isTop && (
                            <span
                              className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0"
                              style={{ background: "rgba(88,204,2,0.15)", color: "#58CC02" }}
                            >
                              Top performer
                            </span>
                          )}
                        </div>
                        {/* Active bar */}
                        <div className="mt-1.5">
                          <div
                            className="h-1 rounded-full overflow-hidden"
                            style={{ background: "rgba(255,255,255,0.08)" }}
                          >
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${school.activePercent}%`,
                                background:
                                  school.activePercent >= 75
                                    ? "#58CC02"
                                    : school.activePercent >= 65
                                    ? "#FFC800"
                                    : "#FF6B6B",
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Learners */}
                      <p className="text-white/65 text-sm font-mono text-right">{school.totalLearners}</p>

                      {/* Active % */}
                      <p
                        className="text-sm font-bold text-right"
                        style={{
                          color:
                            school.activePercent >= 75
                              ? "#58CC02"
                              : school.activePercent >= 65
                              ? "#FFC800"
                              : "#FF6B6B",
                        }}
                      >
                        {school.activePercent}%
                      </p>

                      {/* Stories */}
                      <p className="text-white/65 text-sm font-mono text-right">{school.storiesCompleted.toLocaleString()}</p>

                      {/* Growth */}
                      <div className="text-right">
                        <p className="text-sm font-bold" style={{ color: "#58CC02" }}>
                          +{school.averageLevelGrowth}
                        </p>
                        <p className="text-[9px] text-white/25">levels</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ── 4. Weekly engagement ──────────────────────────── */}
            <section aria-labelledby="engagement-heading">
              <p
                id="engagement-heading"
                className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
              >
                Engagement by Week — Active Learners & Reading Minutes
              </p>
              <GlassCard className="p-4">
                <div className="space-y-2.5">
                  {p.weeklyEngagement.map((week) => (
                    <div key={week.weekLabel}>
                      <div className="flex items-center justify-between mb-1 gap-2">
                        <p className="text-white/45 text-[10px] shrink-0 w-36">{week.weekLabel}</p>
                        <div className="flex-1 flex items-center gap-2">
                          {/* Active learners bar */}
                          <div
                            className="flex-1 rounded-full overflow-hidden"
                            style={{ height: 10, background: "rgba(28,176,246,0.12)" }}
                          >
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${(week.activeLearners / maxActive) * 100}%`,
                                background: "#1CB0F6",
                              }}
                            />
                          </div>
                          <p className="text-xs font-bold text-right shrink-0 w-10" style={{ color: "#1CB0F6" }}>
                            {week.activeLearners}
                          </p>
                        </div>
                        <div className="flex-1 flex items-center gap-2">
                          {/* Reading minutes bar */}
                          <div
                            className="flex-1 rounded-full overflow-hidden"
                            style={{ height: 10, background: "rgba(124,92,255,0.12)" }}
                          >
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${(week.readingMinutes / maxMinutes) * 100}%`,
                                background: "#7C5CFF",
                              }}
                            />
                          </div>
                          <p className="text-xs font-bold text-right shrink-0 w-14" style={{ color: "#7C5CFF" }}>
                            {week.readingMinutes.toLocaleString()} min
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 mt-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  {[
                    { color: "#1CB0F6", label: "Active Learners" },
                    { color: "#7C5CFF", label: "Reading Minutes" },
                  ].map(({ color, label }) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <div className="w-3 h-2 rounded-full" style={{ background: color }} aria-hidden="true" />
                      <p className="text-[10px] text-white/35">{label}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </section>
          </div>

          {/* ── RIGHT: Insights ────────────────────────────────── */}
          <div>
            <section aria-labelledby="insights-heading">
              <p
                id="insights-heading"
                className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3"
              >
                Sponsor-Ready Insights
              </p>
              <div className="space-y-4">
                {insightCards.map(({ key, label, text, color, Icon }) => (
                  <div
                    key={key}
                    className="rounded-2xl p-5"
                    style={{
                      background: `linear-gradient(135deg, ${color}14 0%, rgba(255,255,255,0.04) 100%)`,
                      border: `1px solid ${color}28`,
                      borderLeft: `3px solid ${color}`,
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2.5">
                      <div
                        className="rounded-lg p-1.5"
                        style={{ background: `${color}18` }}
                        aria-hidden="true"
                      >
                        <Icon size={13} strokeWidth={2} style={{ color }} />
                      </div>
                      <p className="text-xs font-bold" style={{ color }}>{label}</p>
                    </div>
                    <p className="text-white/65 text-xs leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>

              {/* Sponsor report CTA */}
              <div
                className="mt-5 rounded-2xl p-5"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <p className="text-white/40 text-[10px] uppercase tracking-wider mb-2">
                  Report generation
                </p>
                <p className="text-white/55 text-xs leading-relaxed mb-4">
                  Generate a sponsor-ready PDF report with programme overview, KPIs, school comparison,
                  and AI-generated insights formatted for CSI/ESG reporting.
                </p>
                <button
                  onClick={handleReport}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all hover:brightness-110 active:scale-[0.97]"
                  style={{
                    background: reportFired ? "rgba(88,204,2,0.18)" : "rgba(28,176,246,0.12)",
                    color: reportFired ? "#58CC02" : "#1CB0F6",
                    border: `1px solid ${reportFired ? "rgba(88,204,2,0.35)" : "rgba(28,176,246,0.30)"}`,
                  }}
                  aria-label="Generate sponsor report"
                >
                  {reportFired ? (
                    <CheckCircle2 size={14} strokeWidth={2.5} aria-hidden="true" />
                  ) : (
                    <FileText size={14} strokeWidth={2} aria-hidden="true" />
                  )}
                  {reportFired ? "Report Queued" : "Generate Sponsor Report"}
                </button>
                <p className="text-white/20 text-[10px] text-center mt-2">
                  PDF export not yet implemented — placeholder only
                </p>
              </div>

              {/* Quick stats */}
              <div
                className="mt-5 rounded-2xl p-4 grid grid-cols-2 gap-3"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {[
                  { label: "Stories / learner", value: (p.storiesCompletedTotal / p.numberOfLearners).toFixed(1), color: "#FFC800" },
                  { label: "Mins / learner", value: Math.round(p.readingMinutesTotal / p.numberOfLearners).toString(), color: "#7C5CFF" },
                  { label: "AI sessions / learner", value: (p.aiCoachingSessionsTotal / p.numberOfLearners).toFixed(1), color: "#FF6B6B" },
                  { label: "Active schools", value: `${p.numberOfSchools}/${p.numberOfSchools}`, color: "#58CC02" },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="rounded-xl p-3 text-center"
                    style={{ background: `${color}08`, border: `1px solid ${color}18` }}
                  >
                    <p className="text-sm font-bold" style={{ color }}>{value}</p>
                    <p className="text-white/30 text-[9px] mt-0.5 leading-tight">{label}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
