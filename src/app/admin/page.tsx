"use client";

import { useState } from "react";
import {
  Users, BookOpen, BookText, Search,
  Shield, TrendingUp, Globe, CheckCircle2,
  AlertCircle, Clock, Rocket, Plus, Eye,
  ChevronRight, BarChart2, GraduationCap,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { adminImpactSummary, programmeSummary } from "@/lib/mock-data/reports";
import Link from "next/link";

/* ─── Curriculum coverage (derived from mock data counts) ──────── */

const CURRICULUM_COVERAGE = [
  { label: "Reading Levels", count: 9, total: 9, color: "#1CB0F6" },
  { label: "Skills",         count: 18, total: 18, color: "#7C5CFF" },
  { label: "Published Stories", count: adminImpactSummary.storiesPublished, total: 12, color: "#58CC02" },
  { label: "Active Missions",   count: 18, total: 18, color: "#FFC800" },
];

/* ─── Pipeline status styles ───────────────────────────────────── */

const PIPELINE_STYLE: Record<string, { bg: string; color: string; label: string }> = {
  generated:    { bg: "rgba(28,176,246,0.15)",  color: "#1CB0F6",  label: "Generated" },
  inReview:     { bg: "rgba(255,200,0,0.15)",   color: "#FFC800",  label: "In Review" },
  approved:     { bg: "rgba(88,204,2,0.15)",    color: "#58CC02",  label: "Approved" },
  needsChanges: { bg: "rgba(255,159,67,0.15)",  color: "#FF9F43",  label: "Needs Changes" },
  rejected:     { bg: "rgba(255,107,107,0.15)", color: "#FF6B6B",  label: "Rejected" },
};

/* ─── SectionTitle ─────────────────────────────────────────────── */

function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <p id={id} className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-3">
      {children}
    </p>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function AdminPage() {
  const [actionFired, setActionFired] = useState<string | null>(null);

  const { contentPipeline, topReadingLevelsByEnrolment } = adminImpactSummary;
  const pipelineTotal =
    contentPipeline.generated +
    contentPipeline.inReview +
    contentPipeline.approved +
    contentPipeline.needsChanges +
    contentPipeline.rejected;

  function fireAction(label: string) {
    setActionFired(label);
    setTimeout(() => setActionFired(null), 2000);
  }

  return (
    <DashboardShell>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="mb-7">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={26} strokeWidth={1.6} className="text-[#7C5CFF]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Overview</h1>
              <p className="text-white/50 text-sm mt-0.5">
                Platform health · Content pipeline · Programme impact
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-3">
            <Link href="/admin/curriculum" className="text-sm text-white/40 hover:text-white/70 transition-colors">Curriculum →</Link>
            <span className="text-white/20">|</span>
            <Link href="/admin/stories" className="text-sm text-white/40 hover:text-white/70 transition-colors">Stories →</Link>
            <span className="text-white/20">|</span>
            <Link href="/admin/ai-review" className="text-sm text-white/40 hover:text-white/70 transition-colors">AI Review →</Link>
            <span className="text-white/20">|</span>
            <Link href="/admin/programmes" className="text-sm text-white/40 hover:text-white/70 transition-colors">Programmes →</Link>
          </div>
        </div>

        {/* ── 1. Platform KPIs ────────────────────────────────── */}
        <section aria-labelledby="kpi-heading" className="mb-7">
          <SectionTitle id="kpi-heading">Platform KPIs</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              {
                label: "Total Learners",
                value: adminImpactSummary.totalLearners.toLocaleString(),
                Icon: Users,
                accent: "#1CB0F6",
              },
              {
                label: "Active Learners",
                value: adminImpactSummary.activeLearners.toLocaleString(),
                Icon: TrendingUp,
                accent: "#58CC02",
              },
              {
                label: "Stories Published",
                value: adminImpactSummary.storiesPublished,
                Icon: BookOpen,
                accent: "#7C5CFF",
              },
              {
                label: "AI Stories in Review",
                value: adminImpactSummary.aiStoriesInReview,
                Icon: Search,
                accent: "#FFC800",
              },
              {
                label: "Active Programmes",
                value: adminImpactSummary.activeProgrammes,
                Icon: Globe,
                accent: "#FF6B6B",
              },
            ].map(({ label, value, Icon, accent }) => (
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
                <p className="text-white/50 text-xs font-medium mt-1">{label}</p>
              </GlassCard>
            ))}
          </div>

          {/* Active rate bar */}
          <div
            className="mt-3 rounded-xl px-4 py-3 flex items-center gap-4"
            style={{ background: "rgba(88,204,2,0.07)", border: "1px solid rgba(88,204,2,0.12)" }}
          >
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-white/50">Active learner rate</span>
                <span className="text-[#58CC02] font-semibold">
                  {Math.round((adminImpactSummary.activeLearners / adminImpactSummary.totalLearners) * 100)}%
                </span>
              </div>
              <div
                className="h-2 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(adminImpactSummary.activeLearners / adminImpactSummary.totalLearners) * 100}%`,
                    background: "linear-gradient(90deg, #58CC0288, #58CC02)",
                  }}
                  role="progressbar"
                  aria-valuenow={Math.round((adminImpactSummary.activeLearners / adminImpactSummary.totalLearners) * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Active learner rate"
                />
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-white/30 text-[10px]">Schools</p>
              <p className="text-white/70 text-sm font-bold">{adminImpactSummary.activeSchools}</p>
            </div>
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-6 mb-7">

          {/* ── 2. Content pipeline ──────────────────────────── */}
          <section aria-labelledby="pipeline-heading">
            <GlassCard accent="#FFC800">
              <SectionTitle id="pipeline-heading">Content Pipeline</SectionTitle>
              <div className="space-y-3">
                {(
                  [
                    ["generated",    contentPipeline.generated],
                    ["inReview",     contentPipeline.inReview],
                    ["approved",     contentPipeline.approved],
                    ["needsChanges", contentPipeline.needsChanges],
                    ["rejected",     contentPipeline.rejected],
                  ] as [keyof typeof PIPELINE_STYLE, number][]
                ).map(([key, count]) => {
                  const style = PIPELINE_STYLE[key];
                  const pct = pipelineTotal > 0 ? (count / pipelineTotal) * 100 : 0;
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                            style={{ background: style.bg, color: style.color }}
                          >
                            {style.label}
                          </span>
                        </div>
                        <span className="text-sm font-bold" style={{ color: style.color }}>
                          {count}
                        </span>
                      </div>
                      <div
                        className="h-1.5 rounded-full overflow-hidden"
                        style={{ background: "rgba(255,255,255,0.07)" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${pct}%`,
                            background: style.color,
                          }}
                          role="progressbar"
                          aria-valuenow={count}
                          aria-valuemin={0}
                          aria-valuemax={pipelineTotal}
                          aria-label={`${style.label}: ${count} stories`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div
                className="mt-4 pt-3 flex items-center justify-between"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p className="text-white/35 text-xs">{pipelineTotal} total stories in pipeline</p>
                <Link
                  href="/admin/ai-review"
                  className="flex items-center gap-1 text-[#FFC800] text-xs font-semibold hover:brightness-125 transition-all"
                >
                  Review queue <ChevronRight size={12} strokeWidth={2.5} aria-hidden="true" />
                </Link>
              </div>
            </GlassCard>
          </section>

          {/* ── 3. Curriculum coverage ───────────────────────── */}
          <section aria-labelledby="curriculum-heading">
            <GlassCard accent="#7C5CFF">
              <SectionTitle id="curriculum-heading">Curriculum Coverage</SectionTitle>
              <div className="space-y-4">
                {CURRICULUM_COVERAGE.map((c) => (
                  <div key={c.label}>
                    <div className="flex justify-between items-end mb-1.5">
                      <p className="text-white/70 text-sm">{c.label}</p>
                      <p className="text-sm font-bold" style={{ color: c.color }}>
                        {c.count} / {c.total}
                      </p>
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{ background: "rgba(255,255,255,0.08)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(c.count / c.total) * 100}%`,
                          background: `linear-gradient(90deg, ${c.color}88, ${c.color})`,
                        }}
                        role="progressbar"
                        aria-valuenow={c.count}
                        aria-valuemin={0}
                        aria-valuemax={c.total}
                        aria-label={`${c.label}: ${c.count} of ${c.total}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Reading level enrolment breakdown */}
              <div
                className="mt-4 pt-4"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p className="text-white/35 text-[10px] font-semibold uppercase tracking-wider mb-3">
                  Learners by reading level
                </p>
                <div className="space-y-1.5">
                  {topReadingLevelsByEnrolment.slice(0, 5).map((lv) => {
                    const maxCount = Math.max(
                      ...topReadingLevelsByEnrolment.map((l) => l.learnerCount)
                    );
                    return (
                      <div key={lv.levelName} className="flex items-center gap-2">
                        <p className="text-white/50 text-[11px] w-36 shrink-0 truncate">
                          {lv.levelName.split(":")[0]}
                        </p>
                        <div
                          className="flex-1 h-1.5 rounded-full overflow-hidden"
                          style={{ background: "rgba(255,255,255,0.07)" }}
                        >
                          <div
                            className="h-full rounded-full bg-[#7C5CFF]"
                            style={{ width: `${(lv.learnerCount / maxCount) * 100}%` }}
                          />
                        </div>
                        <p className="text-white/40 text-[11px] w-6 text-right shrink-0">
                          {lv.learnerCount}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className="mt-3 pt-3 flex items-center justify-end"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
              >
                <Link
                  href="/admin/curriculum"
                  className="flex items-center gap-1 text-[#7C5CFF] text-xs font-semibold hover:brightness-125 transition-all"
                >
                  Full curriculum map <ChevronRight size={12} strokeWidth={2.5} aria-hidden="true" />
                </Link>
              </div>
            </GlassCard>
          </section>
        </div>

        {/* ── 4. Programme impact ──────────────────────────────── */}
        <section aria-labelledby="impact-heading" className="mb-7">
          <GlassCard accent="#1CB0F6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <SectionTitle id="impact-heading">Programme Impact Summary</SectionTitle>
                <p className="text-white font-semibold">{programmeSummary.programmeName}</p>
                <p className="text-white/40 text-xs mt-0.5">
                  Sponsored by {programmeSummary.sponsorName} · {programmeSummary.region}
                </p>
              </div>
              <Link
                href="/admin/programmes"
                className="flex items-center gap-1.5 text-[#1CB0F6] text-xs font-semibold hover:brightness-125 transition-all shrink-0"
              >
                Full report <ChevronRight size={12} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              {[
                {
                  label: "Learners Reached",
                  value: programmeSummary.numberOfLearners.toLocaleString(),
                  Icon: Users,
                  color: "#1CB0F6",
                },
                {
                  label: "Schools",
                  value: programmeSummary.numberOfSchools,
                  Icon: GraduationCap,
                  color: "#58CC02",
                },
                {
                  label: "Reading Sessions",
                  value: adminImpactSummary.readingSessionsTotal.toLocaleString(),
                  Icon: BookText,
                  color: "#7C5CFF",
                },
                {
                  label: "AI Coaching Sessions",
                  value: adminImpactSummary.aiCoachingSessionsTotal.toLocaleString(),
                  Icon: Rocket,
                  color: "#FFC800",
                },
                {
                  label: "Stories Completed",
                  value: adminImpactSummary.storiesCompletedTotal.toLocaleString(),
                  Icon: CheckCircle2,
                  color: "#58CC02",
                },
                {
                  label: "Avg Level Growth",
                  value: `+${programmeSummary.averageReadingGrowthLevels}`,
                  Icon: TrendingUp,
                  color: "#FF6B6B",
                },
              ].map(({ label, value, Icon, color }) => (
                <div
                  key={label}
                  className="rounded-xl p-3"
                  style={{ background: `${color}10`, border: `1px solid ${color}20` }}
                >
                  <Icon size={14} style={{ color }} strokeWidth={1.8} className="mb-1.5" aria-hidden="true" />
                  <p className="text-lg font-bold leading-none" style={{ color }}>
                    {value}
                  </p>
                  <p className="text-white/45 text-[11px] mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Platform trend */}
            <div
              className="rounded-xl px-4 py-3 flex items-center gap-3"
              style={{ background: "rgba(88,204,2,0.08)", border: "1px solid rgba(88,204,2,0.15)" }}
            >
              <TrendingUp size={14} className="text-[#58CC02] shrink-0" strokeWidth={2} aria-hidden="true" />
              <p className="text-white/55 text-xs leading-relaxed">
                <span className="text-[#58CC02] font-semibold">Platform trend: {adminImpactSummary.platformTrend}</span>
                {" — "}Average reading growth of{" "}
                <span className="text-white/80 font-medium">
                  {adminImpactSummary.averageReadingGrowthLevels} levels
                </span>{" "}
                per learner since programme launch.
              </p>
            </div>
          </GlassCard>
        </section>

        {/* ── 5. Quick actions ────────────────────────────────── */}
        <section aria-labelledby="actions-heading" className="mb-7">
          <SectionTitle id="actions-heading">Admin Quick Actions</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              {
                id: "review-story",
                label: "Review AI Story",
                description: `${adminImpactSummary.aiStoriesInReview} awaiting review`,
                Icon: Eye,
                accent: "#FFC800",
                href: "/admin/ai-review",
              },
              {
                id: "add-level",
                label: "Add Reading Level",
                description: "9 levels currently active",
                Icon: Plus,
                accent: "#1CB0F6",
                href: "/admin/curriculum",
              },
              {
                id: "create-mission",
                label: "Create Mission",
                description: "18 missions in library",
                Icon: Rocket,
                accent: "#7C5CFF",
                href: "/teacher/missions",
              },
              {
                id: "programme-report",
                label: "View Programme Report",
                description: `${programmeSummary.numberOfLearners} learners tracked`,
                Icon: BarChart2,
                accent: "#58CC02",
                href: "/admin/programmes",
              },
            ].map(({ id, label, description, Icon, accent, href }) => (
              <Link key={id} href={href}>
                <button
                  onClick={() => fireAction(id)}
                  className="w-full text-left rounded-2xl p-4 border transition-all hover:brightness-110 active:scale-[0.98]"
                  style={{
                    background:
                      actionFired === id
                        ? `${accent}22`
                        : "rgba(255,255,255,0.05)",
                    borderColor:
                      actionFired === id
                        ? accent
                        : "rgba(255,255,255,0.09)",
                    borderLeft: `3px solid ${accent}`,
                  }}
                  aria-label={label}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.8}
                    className="mb-2.5"
                    style={{ color: accent }}
                    aria-hidden="true"
                  />
                  <p className="text-white font-semibold text-sm leading-tight">{label}</p>
                  <p className="text-white/40 text-[11px] mt-1">{description}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-[11px] font-medium" style={{ color: accent }}>
                      Go
                    </span>
                    <ChevronRight size={11} strokeWidth={2.5} style={{ color: accent }} aria-hidden="true" />
                  </div>
                </button>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Platform health footer ───────────────────────────── */}
        <div
          className="rounded-2xl px-5 py-4 flex items-start gap-3"
          style={{ background: "rgba(124,92,255,0.07)", border: "1px solid rgba(124,92,255,0.15)" }}
        >
          <AlertCircle size={15} className="text-[#9B7BFF] shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
          <div>
            <p className="text-[#9B7BFF] text-xs font-semibold mb-0.5">Platform note</p>
            <p className="text-white/40 text-xs leading-relaxed">
              {adminImpactSummary.aiStoriesInReview} AI-generated stories are awaiting safety review before publication.
              {" "}{contentPipeline.needsChanges} stories in the pipeline need content changes.
              Review and approve stories in the{" "}
              <Link href="/admin/ai-review" className="text-[#9B7BFF] hover:brightness-125 font-medium">
                AI Review queue
              </Link>{" "}
              before they can be assigned to learners.
            </p>
          </div>
          <div className="ml-auto shrink-0 flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5">
              <Clock size={11} className="text-white/25" strokeWidth={2} aria-hidden="true" />
              <p className="text-white/25 text-[10px]">
                Last updated: {new Date(adminImpactSummary.reportDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
