import Link from "next/link";
import { DynamicIcon } from "@/components/icons";
import { DashboardShell } from "@/components/DashboardShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { teacherData } from "@/lib/mock-data";
import { getLearnersNeedingSupport } from "@/lib/mock-data/learners";
import { getTeacherRecommendedAction } from "@/lib/reading-engine/recommendations";

const teacherAction = getTeacherRecommendedAction(getLearnersNeedingSupport());

export default function TeacherPage() {
  const engagementPct = Math.round(
    (teacherData.activeToday / teacherData.totalLearners) * 100
  );
  const maxLevelCount = Math.max(...teacherData.levelDistribution.map((l) => l.count));

  return (
    <DashboardShell>

      {/* ── Sub-page Navigation ────────────────────────────────── */}
      <nav className="flex items-center gap-2 mb-6 flex-wrap" aria-label="Teacher pages">
        {[
          { href: "/teacher", label: "Overview" },
          { href: "/teacher/learners", label: "Learners" },
          { href: "/teacher/groups", label: "Groups" },
          { href: "/teacher/reports", label: "Reports" },
          { href: "/teacher/missions", label: "Missions" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-4 py-2 rounded-xl text-sm font-bold transition-colors text-white/50 hover:text-white hover:bg-white/10"
            style={item.href === "/teacher" ? { background: "rgba(88,204,2,0.15)", color: "#58CC02" } : undefined}
            aria-current={item.href === "/teacher" ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* ── Stat Cards ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { icon: "Users",       value: teacherData.totalLearners,        label: "Total Learners", accent: "#1CB0F6" },
          { icon: "Activity",    value: teacherData.activeToday,          label: "Active Today",   accent: "#58CC02" },
          { icon: "Gauge",       value: teacherData.averageLevel.toFixed(1), label: "Avg Level",   accent: "#7C5CFF" },
          { icon: "Zap",         value: `${engagementPct}%`,              label: "Engagement",     accent: "#FFC800" },
        ].map((s) => (
          <GlassCard key={s.label} accent={s.accent} className="text-center">
            <span className="block mb-2" style={{ color: s.accent }}>
              <DynamicIcon name={s.icon} size={28} strokeWidth={1.5} className="mx-auto" />
            </span>
            <span className="text-white font-extrabold text-2xl block">{s.value}</span>
            <span className="text-white/45 text-xs font-bold uppercase tracking-wide">{s.label}</span>
          </GlassCard>
        ))}
      </div>

      {/* ── Main Grid ──────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mb-5">

        {/* Level Distribution — takes 3 of 5 cols */}
        <GlassCard className="col-span-1 md:col-span-3">
          <h3 className="text-white font-extrabold text-base mb-5 flex items-center gap-2">
            <span></span> Reading Level Distribution — {teacherData.className}
          </h3>
          <div className="space-y-4">
            {teacherData.levelDistribution.map((level) => {
              const pct = (level.count / maxLevelCount) * 100;
              const colors = ["#1CB0F6", "#7C5CFF", "#58CC02", "#FF9500", "#FFC800"];
              const idx = teacherData.levelDistribution.indexOf(level);
              return (
                <div key={level.level} className="flex items-center gap-4">
                  <span className="text-white/60 text-xs font-semibold w-28 md:w-44 shrink-0 truncate">
                    {level.level}
                  </span>
                  <div className="flex-1 h-8 bg-white/10 rounded-xl overflow-hidden relative">
                    <div
                      className="h-full rounded-xl flex items-center px-3 transition-all duration-700"
                      style={{ width: `${pct}%`, background: colors[idx] + "CC" }}
                    >
                      <span className="text-white font-extrabold text-sm whitespace-nowrap">
                        {level.count} learners
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Mini engagement bar */}
          <div
            className="mt-6 rounded-xl px-4 py-3 flex items-center gap-4"
            style={{ background: "rgba(88,204,2,0.12)" }}
          >
            <span className="text-2xl"></span>
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-white/70 text-xs font-bold">Today&apos;s Engagement</span>
                <span className="text-[#58CC02] font-extrabold text-xs">{teacherData.activeToday}/{teacherData.totalLearners} active</span>
              </div>
              <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#58CC02] rounded-full"
                  style={{ width: `${engagementPct}%` }}
                />
              </div>
            </div>
            <span className="text-[#58CC02] font-extrabold text-lg">{engagementPct}%</span>
          </div>
        </GlassCard>

        {/* Needs Support — takes 2 of 5 cols */}
        <GlassCard accent="#FFC800" className="col-span-1 md:col-span-2">
          <h3 className="text-white font-extrabold text-base mb-5 flex items-center gap-2">
            <span>️</span> Needs Support
          </h3>
          <div className="space-y-3">
            {teacherData.needingSupport.map((learner) => (
              <div
                key={learner.name}
                className="flex items-center justify-between rounded-xl px-4 py-3"
                style={{ background: "rgba(255,200,0,0.1)", border: "1px solid rgba(255,200,0,0.2)" }}
              >
                <div>
                  <p className="text-white font-bold text-sm">{learner.name}</p>
                  <p className="text-white/45 text-xs">Level {learner.level}</p>
                </div>
                <span
                  className="text-xs font-bold px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(255,200,0,0.2)", color: "#FFC800" }}
                >
                  {learner.area}
                </span>
              </div>
            ))}
          </div>
          <div
            className="mt-4 rounded-xl px-4 py-3"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <p className="text-white/40 text-xs font-bold uppercase tracking-wide mb-1">Recommended Action</p>
            <p className="text-white/60 text-xs leading-relaxed">
              {teacherAction.action}
            </p>
            <p className="text-white/30 text-[10px] mt-1">{teacherAction.reason}</p>
          </div>
        </GlassCard>
      </div>

      {/* ── Recent Assignments ──────────────────────────────────── */}
      <GlassCard>
        <h3 className="text-white font-extrabold text-base mb-5 flex items-center gap-2">
          Recent Assignments
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teacherData.recentAssignments.map((a) => {
            const done = a.completionRate === 100;
            return (
              <div
                key={a.title}
                className="flex items-center justify-between rounded-xl px-5 py-4"
                style={{
                  background: done
                    ? "rgba(88,204,2,0.12)"
                    : "rgba(255,255,255,0.05)",
                  border: `1px solid ${done ? "rgba(88,204,2,0.3)" : "rgba(255,255,255,0.08)"}`,
                }}
              >
                <div>
                  <p className="text-white font-bold text-sm">{a.title}</p>
                  <p className="text-white/40 text-xs mt-0.5">→ {a.assignedTo}</p>
                </div>
                <div className="text-right">
                  <p
                    className="font-extrabold text-lg"
                    style={{ color: done ? "#58CC02" : "#FFC800" }}
                  >
                    {a.completionRate}%
                  </p>
                  <p className="text-white/35 text-xs">complete</p>
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

    </DashboardShell>
  );
}
