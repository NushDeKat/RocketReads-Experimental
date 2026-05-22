import Link from "next/link";
import {
  Map, GlobeIcon, Gauge, Zap, BookOpen, FileText, Timer, Target,
  Lock, CheckCircle2,
} from "lucide-react";
import { DynamicIcon } from "@/components/icons";
import { planetSections, learnerData } from "@/lib/mock-data";

/* ── Skills grouped by planet ─────────────────────────────────────────────── */
const PLANET_SKILLS: Record<number, { name: string; mastered: boolean }[]> = {
  1: [
    { name: "Letter names",     mastered: true  },
    { name: "Short vowels",     mastered: true  },
    { name: "Beginning sounds", mastered: true  },
  ],
  2: [
    { name: "Phonics",      mastered: true  },
    { name: "Blending",     mastered: true  },
    { name: "CVC words",    mastered: false },
  ],
  3: [
    { name: "Word building", mastered: false },
    { name: "Sight words",   mastered: false },
    { name: "Rhyming",       mastered: false },
  ],
  4: [
    { name: "Sentences",    mastered: false },
    { name: "Punctuation",  mastered: false },
    { name: "Word order",   mastered: false },
  ],
  5: [
    { name: "Fluency",          mastered: false },
    { name: "Comprehension",    mastered: false },
    { name: "Story structure",  mastered: false },
  ],
};

/* ── Reading Power = blended score 0–100 ─────────────────────────────────── */
const readingPower = Math.round((learnerData.rocketFuel * 0.6) + (learnerData.stars * 0.1));
const clampedPower = Math.min(readingPower, 100);

const statCards = [
  { Icon: BookOpen, value: "8",   label: "Stories read", accent: "#7C5CFF", bg: "rgba(124,92,255,0.15)", border: "rgba(124,92,255,0.3)" },
  { Icon: FileText, value: "247", label: "Words read",   accent: "#1CB0F6", bg: "rgba(28,176,246,0.15)",  border: "rgba(28,176,246,0.3)" },
  { Icon: Timer,    value: "47m", label: "This week",    accent: "#FF9500", bg: "rgba(255,149,0,0.15)",   border: "rgba(255,149,0,0.3)" },
  { Icon: Target,   value: "82%", label: "Accuracy",     accent: "#58CC02", bg: "rgba(88,204,2,0.15)",    border: "rgba(88,204,2,0.3)" },
];

export default function ProgressPage() {
  const currentPlanetNum = learnerData.currentPlanet.number;
  const nextPlanet = planetSections.find((p) => p.number === currentPlanetNum + 1);

  return (
    <div className="px-4 md:px-6 lg:px-10 py-5 md:py-6">

      {/* ── Page header ─────────────────────────────────────────────── */}
      <div className="mb-5 md:mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{ background: "rgba(88,204,2,0.2)", color: "#58CC02", border: "1px solid rgba(88,204,2,0.3)" }}
          >
            <Map size={12} strokeWidth={2} aria-hidden="true" />
            Your Journey
          </span>
        </div>
        <div className="flex items-center gap-2">
          <GlobeIcon size={30} className="text-white" strokeWidth={1.6} aria-hidden="true" />
          <h1 className="text-white font-extrabold text-3xl md:text-4xl leading-tight">
            Journey Map
          </h1>
        </div>
        <p className="text-white/50 text-sm font-semibold mt-1">
          You&apos;ve come so far, {learnerData.name}! Keep exploring.
        </p>
      </div>

      {/* ── Main 2-col grid on desktop ──────────────────────────────── */}
      <div className="flex flex-col md:grid md:grid-cols-[1fr_0.85fr] gap-5 md:gap-6">

        {/* ══ LEFT COLUMN ══════════════════════════════════════════════ */}
        <div className="flex flex-col gap-5">

          {/* Current planet hero */}
          <div
            className="rounded-3xl p-5 md:p-6 relative overflow-hidden"
            style={{ background: "linear-gradient(145deg, #7C5CFF 0%, #5A3FCC 100%)" }}
          >
            {/* Decorative background icon */}
            <GlobeIcon
              className="absolute -right-3 -top-3 text-white pointer-events-none select-none"
              style={{ width: 100, height: 100, opacity: 0.1 }}
              strokeWidth={1}
              aria-hidden="true"
            />

            <div className="flex items-center gap-4 relative z-10 mb-4">
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <div className="absolute inset-[-5px] rounded-full border-2 border-white/30 animate-spin-slow" style={{ borderStyle: "dashed" }} />
                <GlobeIcon size={36} className="text-white animate-float" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <p className="text-white/60 text-[11px] font-bold uppercase tracking-wide">You&apos;re here</p>
                <p className="text-white font-extrabold text-xl leading-tight">
                  Planet {currentPlanetNum}: {learnerData.currentPlanet.name}
                </p>
              </div>
            </div>

            {/* Fuel bar */}
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-1.5">
                <span className="flex items-center gap-1 text-white/60 text-xs font-bold">
                  <Gauge size={12} strokeWidth={2} aria-hidden="true" />
                  Rocket Fuel
                </span>
                <span className="text-[#58CC02] font-extrabold text-xs">{learnerData.rocketFuel}/100</span>
              </div>
              <div className="h-3.5 bg-black/25 rounded-full overflow-hidden" role="progressbar" aria-valuenow={learnerData.rocketFuel} aria-valuemin={0} aria-valuemax={100} aria-label="Rocket fuel">
                <div
                  className="h-full bg-[#58CC02] rounded-full animate-glow-green"
                  style={{ width: `${learnerData.rocketFuel}%` }}
                />
              </div>
              {nextPlanet && (
                <p className="text-white/45 text-xs mt-1.5 text-center">
                  {100 - learnerData.rocketFuel} more fuel to unlock Planet {nextPlanet.number}!
                </p>
              )}
            </div>
          </div>

          {/* Reading Power meter */}
          <div
            className="rounded-3xl p-5 relative overflow-hidden"
            style={{ background: "linear-gradient(145deg, #1CB0F6 0%, #0E8FD4 100%)" }}
          >
            <Zap
              className="absolute -right-2 -bottom-2 text-white pointer-events-none select-none"
              style={{ width: 80, height: 80, opacity: 0.1 }}
              strokeWidth={1}
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 text-white/70 text-[11px] font-extrabold uppercase tracking-widest mb-3">
                <Zap size={13} strokeWidth={2.5} aria-hidden="true" />
                Reading Power
              </div>
              <div className="flex items-end gap-4 mb-4">
                <span className="font-extrabold text-white" style={{ fontSize: "3.5rem", lineHeight: 1 }}>
                  {clampedPower}
                </span>
                <span className="text-white/50 font-bold text-xl mb-1">/100</span>
              </div>
              <div className="h-4 bg-black/20 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${clampedPower}%`,
                    background: "linear-gradient(90deg, rgba(255,255,255,0.8) 0%, white 100%)",
                    boxShadow: "0 0 12px rgba(255,255,255,0.4)",
                  }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-white/40 text-[10px] font-bold">Beginner</span>
                <span className="text-white/40 text-[10px] font-bold">Galaxy Master</span>
              </div>
            </div>
          </div>

          {/* Stats cards — 2×2 */}
          <div className="grid grid-cols-2 gap-3">
            {statCards.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-4 text-center flex flex-col items-center gap-1"
                style={{ background: s.bg, border: `1px solid ${s.border}` }}
              >
                <s.Icon size={22} strokeWidth={1.8} style={{ color: s.accent }} aria-hidden="true" />
                <span className="font-extrabold text-xl text-white block">{s.value}</span>
                <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: s.accent }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ══ RIGHT COLUMN ══════════════════════════════════════════════ */}
        <div className="flex flex-col gap-5">

          {/* Planet journey path */}
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-white/40 mb-3">
              <GlobeIcon size={13} strokeWidth={2} aria-hidden="true" />
              Planet Journey
            </div>

            <div className="relative">
              {/* Vertical connector line */}
              <div
                className="absolute left-6 top-7 bottom-7 w-0.5"
                style={{ background: "rgba(255,255,255,0.1)" }}
              />

              <div className="flex flex-col gap-0">
                {planetSections.map((planet, idx) => {
                  const isPast    = planet.number < currentPlanetNum;
                  const isCurrent = planet.number === currentPlanetNum;
                  const isFuture  = planet.number > currentPlanetNum;
                  const isLast    = idx === planetSections.length - 1;
                  const skills    = PLANET_SKILLS[planet.number] ?? [];

                  return (
                    <div key={planet.number} className="flex gap-3">
                      {/* Node */}
                      <div className="flex flex-col items-center shrink-0 w-12">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center z-10 relative shrink-0"
                          style={
                            isPast
                              ? { background: "linear-gradient(135deg, #58CC02, #3F9900)", boxShadow: "0 0 0 4px rgba(88,204,2,0.2)" }
                              : isCurrent
                              ? { background: "linear-gradient(135deg, #7C5CFF, #5A3FCC)", boxShadow: "0 0 0 5px rgba(124,92,255,0.25)" }
                              : { background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.12)" }
                          }
                        >
                          {isPast
                            ? <CheckCircle2 size={22} className="text-white" strokeWidth={2.5} aria-label="Completed" />
                            : <DynamicIcon name={planet.icon} size={22} className="text-white" strokeWidth={1.6} aria-hidden="true" />
                          }
                        </div>
                        {!isLast && (
                          <div
                            className="flex-1 w-0.5 my-1"
                            style={{
                              background: isPast
                                ? "rgba(88,204,2,0.4)"
                                : "rgba(255,255,255,0.08)",
                              minHeight: 12,
                            }}
                          />
                        )}
                      </div>

                      {/* Card */}
                      <div className={`flex-1 pb-3 ${isFuture ? "opacity-45" : ""}`}>
                        <div
                          className="rounded-2xl p-3.5"
                          style={
                            isCurrent
                              ? { background: "rgba(124,92,255,0.18)", border: "1.5px solid rgba(124,92,255,0.45)" }
                              : isPast
                              ? { background: "rgba(88,204,2,0.12)", border: "1px solid rgba(88,204,2,0.25)" }
                              : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }
                          }
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p
                                className="text-[10px] font-extrabold uppercase tracking-wide"
                                style={{
                                  color: isCurrent ? "#B49EFF" : isPast ? "#58CC02" : "rgba(255,255,255,0.3)",
                                }}
                              >
                                Planet {planet.number}
                              </p>
                              <p className="text-white font-extrabold text-sm">
                                {planet.name}
                              </p>
                            </div>
                            {isCurrent && (
                              <span
                                className="text-[9px] font-extrabold px-2 py-0.5 rounded-full shrink-0"
                                style={{ background: "rgba(124,92,255,0.4)", color: "#D0C5FF" }}
                              >
                                HERE
                              </span>
                            )}
                            {isFuture && (
                              <Lock size={14} className="text-white/25 shrink-0" strokeWidth={2} aria-label="Locked" />
                            )}
                          </div>

                          {/* Skill dots */}
                          <div className="flex flex-wrap gap-1.5">
                            {skills.map((skill) => {
                              const active = isPast || (isCurrent && skill.mastered);
                              return (
                                <span
                                  key={skill.name}
                                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                  style={
                                    active
                                      ? isPast
                                        ? { background: "rgba(88,204,2,0.2)", color: "#58CC02" }
                                        : { background: "rgba(124,92,255,0.25)", color: "#B49EFF" }
                                      : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.3)" }
                                  }
                                >
                                  {active ? "· " : "○ "}
                                  {skill.name}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Next Goal card */}
          {nextPlanet && (
            <div
              className="rounded-3xl p-5 relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, #FF9500 0%, #CC7700 100%)" }}
            >
              {/* Decorative background icon */}
              <div
                className="absolute -right-3 -bottom-3 pointer-events-none select-none"
                style={{ opacity: 0.1 }}
                aria-hidden="true"
              >
                <DynamicIcon name={nextPlanet.icon} size={80} strokeWidth={1} className="text-white" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-1.5 text-white/70 text-[11px] font-extrabold uppercase tracking-widest mb-1">
                  <Target size={13} strokeWidth={2.5} aria-hidden="true" />
                  Next Goal
                </div>
                <p className="text-white font-extrabold text-xl leading-tight mb-1">
                  Unlock Planet {nextPlanet.number}: {nextPlanet.name}
                </p>
                <p className="text-white/65 text-sm mb-4">
                  {100 - learnerData.rocketFuel} more rocket fuel to blast off!
                </p>
                <Link href="/learner/missions">
                  <button
                    className="flex items-center gap-1.5 font-extrabold text-sm py-3 px-6 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.95)", color: "#CC7700", boxShadow: "0 4px 0 0 rgba(0,0,0,0.15)" }}
                  >
                    <Map size={15} strokeWidth={2} aria-hidden="true" />
                    Go to Missions
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
