"use client";

import Link from "next/link";
import { Rocket, Flame, Star, BookOpen, Zap, Bot, ChevronRight, Clock, Trophy, GlobeIcon, Gauge, Volume2, PenLine, Lightbulb } from "lucide-react";
import { learnerData, planetSections } from "@/lib/mock-data";
import { missions } from "@/lib/mock-data/missions";

/* ── Mock teacher-assigned missions (replace with Supabase learner_missions query once auth is live) */
const teacherAssigned = [
  { id: "ta-1", title: "Blending Sounds Practice", dueLabel: "Due today",      urgent: true,  category: "Sound Missions", accent: "#F59E0B", skillLabel: "Blending",    href: "/learner/missions/mission-sound-blend-words" },
  { id: "ta-2", title: "Read: The Moon Cat",        dueLabel: "Due tomorrow",   urgent: false, category: "Story Missions", accent: "#1CB0F6", skillLabel: "CVC Words",   href: "/learner/read/moon-cat" },
  { id: "ta-3", title: "Sight Word Blast",           dueLabel: "Due this week",  urgent: false, category: "Word Missions",  accent: "#1CB0F6", skillLabel: "Sight Words", href: "/learner/missions/mission-word-sight-words" },
];

export default function LearnerPage() {
  const fuelToNext = 100 - learnerData.rocketFuel;
  const nextPlanet = planetSections.find((p) => p.number === learnerData.currentPlanet.number + 1);
  const availableMissions = missions.filter((m) => m.status === "available" || m.status === "in-progress").slice(0, 6);
  const currentPlanetMissions = planetSections.find((p) => p.number === learnerData.currentPlanet.number)?.missions ?? [];

  return (
    <div className="min-h-full pb-24">

      {/* ══════════════════ HERO BANNER ══════════════════ */}
      <div className="relative overflow-hidden" style={{ background: "linear-gradient(160deg, #0C1445 0%, #0F2060 40%, #091830 100%)", minHeight: 320 }}>
        {/* ambient glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(28,176,246,0.18) 0%, transparent 70%)" }} />
        {/* star field */}
        {[...Array(18)].map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white" style={{ width: i % 4 === 0 ? 3 : 2, height: i % 4 === 0 ? 3 : 2, opacity: 0.12 + (i % 5) * 0.06, top: `${8 + (i * 23) % 75}%`, left: `${5 + (i * 17) % 90}%` }} />
        ))}

        <div className="relative z-10 px-5 md:px-8 lg:px-12 pt-8 pb-10 max-w-6xl mx-auto">
          {/* Greeting row */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-white/45 text-sm font-semibold tracking-wide mb-1">Mission Control</p>
              <h1 className="text-white font-extrabold text-4xl md:text-5xl lg:text-6xl leading-none tracking-tight">Hi, {learnerData.name}!</h1>
              <p className="text-white/50 text-base mt-2 font-medium">Your teacher has set work waiting for you.</p>
            </div>
            {/* Streak pill — amber */}
            <div className="hidden sm:flex items-center gap-2.5 rounded-2xl px-4 py-3 shrink-0" style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)" }}>
              <Flame size={22} className="text-amber-400" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <p className="text-white font-extrabold text-xl leading-none">{learnerData.streak}</p>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-wide">Day Streak</p>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="flex items-center gap-4 md:gap-6 flex-wrap">
            {/* Fuel bar */}
            <div className="flex items-center gap-3 flex-1 min-w-[180px] max-w-xs">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(28,176,246,0.2)" }}>
                <Gauge size={20} className="text-[#1CB0F6]" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-white/55 text-xs font-semibold">Rocket Fuel</span>
                  <span className="text-[#1CB0F6] font-extrabold text-xs">{learnerData.rocketFuel}%</span>
                </div>
                <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }} role="progressbar" aria-valuenow={learnerData.rocketFuel} aria-valuemin={0} aria-valuemax={100} aria-label="Rocket fuel progress">
                  <div className="h-full rounded-full" style={{ width: `${learnerData.rocketFuel}%`, background: "linear-gradient(90deg, #1CB0F6 0%, #0E8FD4 100%)" }} />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-semibold">
              <Star size={15} className="text-amber-400" strokeWidth={2} />
              <span className="text-white font-bold">{learnerData.stars}</span>
              <span className="text-white/40">stars</span>
            </div>
            {nextPlanet && <p className="text-white/40 text-sm font-medium hidden md:block"><span className="text-white/60 font-bold">{fuelToNext} fuel</span> to unlock Planet {nextPlanet.number}</p>}
            <div className="flex items-center gap-2 rounded-xl px-3 py-2" style={{ background: "rgba(28,176,246,0.12)", border: "1px solid rgba(28,176,246,0.25)" }}>
              <GlobeIcon size={16} className="text-[#1CB0F6]" strokeWidth={1.8} />
              <span className="text-white font-bold text-sm">Planet {learnerData.currentPlanet.number}: {learnerData.currentPlanet.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════ CONTENT ROWS ══════════════════ */}
      <div className="px-5 md:px-8 lg:px-12 max-w-6xl mx-auto pt-8 space-y-10">

        {/* Co-Pilot strip */}
        <div className="flex items-center gap-4 rounded-2xl px-5 py-4" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <Bot size={30} className="text-[#1CB0F6] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-white/75 text-sm leading-snug font-medium">
            <span className="text-white font-bold">Cosmo says:</span> &ldquo;Ready for lift-off, {learnerData.name}? Your best reading mission is waiting!&rdquo;
          </p>
        </div>

        {/* ── TRACK 1: TEACHER ASSIGNED ── */}
        <section aria-labelledby="assigned-heading">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full" style={{ background: "rgba(245,158,11,0.2)", color: "#F59E0B" }}>From Ms Patel</span>
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full" style={{ background: "rgba(239,68,68,0.15)", color: "#F87171" }}>1 due today</span>
              </div>
              <h2 id="assigned-heading" className="text-white font-extrabold text-xl md:text-2xl">Your Teacher Set This</h2>
            </div>
            <Link href="/learner/missions" className="flex items-center gap-1 text-[#1CB0F6] text-sm font-bold hover:text-white transition-colors">See all <ChevronRight size={16} strokeWidth={2.5} /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {teacherAssigned.map((item) => (
              <Link key={item.id} href={item.href}
                className="group block rounded-2xl overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                style={{ background: item.urgent ? "linear-gradient(145deg, #2D1A00 0%, #3D2200 100%)" : "linear-gradient(145deg, #0A1628 0%, #0F1F3D 100%)", border: item.urgent ? "1px solid rgba(245,158,11,0.4)" : "1px solid rgba(28,176,246,0.2)" }}>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1"
                      style={{ background: item.urgent ? "rgba(245,158,11,0.2)" : "rgba(28,176,246,0.15)", color: item.urgent ? "#F59E0B" : "#1CB0F6" }}>
                      <Clock size={10} strokeWidth={2.5} />{item.dueLabel}
                    </span>
                    {item.urgent && <span className="text-[10px] font-extrabold px-2 py-1 rounded-full" style={{ background: "rgba(239,68,68,0.2)", color: "#F87171" }}>Urgent</span>}
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${item.accent}20`, border: `1px solid ${item.accent}30` }}>
                      {item.category.includes("Sound") && <Volume2 size={28} className="text-white/80" strokeWidth={1.5} />}
                      {item.category.includes("Story") && <BookOpen size={28} className="text-white/80" strokeWidth={1.5} />}
                      {item.category.includes("Word") && <PenLine size={28} className="text-white/80" strokeWidth={1.5} />}
                      {!item.category.includes("Sound") && !item.category.includes("Story") && !item.category.includes("Word") && <Lightbulb size={28} className="text-white/80" strokeWidth={1.5} />}
                    </div>
                    <div>
                      <p className="text-white font-extrabold text-base leading-tight">{item.title}</p>
                      <p className="text-white/45 text-xs mt-0.5 font-medium">{item.skillLabel}</p>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-center gap-2 rounded-xl py-3 font-extrabold text-sm transition-all group-hover:brightness-110"
                    style={{ background: item.urgent ? "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)" : "linear-gradient(135deg, #1CB0F6 0%, #0E8FD4 100%)", boxShadow: item.urgent ? "0 4px 0 0 #B45309" : "0 4px 0 0 #0A70A8", color: item.urgent ? "#101828" : "white" }}>
                    <Rocket size={15} strokeWidth={2.5} />Start Mission
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── TRACK 2: KEEP READING ── */}
        <section aria-labelledby="continue-heading">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 id="continue-heading" className="text-white font-extrabold text-xl md:text-2xl">Keep Reading</h2>
              <p className="text-white/40 text-sm font-medium">Pick up where you left off</p>
            </div>
            <Link href="/learner/missions" className="flex items-center gap-1 text-[#1CB0F6] text-sm font-bold hover:text-white transition-colors">See all <ChevronRight size={16} strokeWidth={2.5} /></Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            {availableMissions.map((item) => (
              <Link key={item.id} href={item.storyId ? `/learner/read/${item.storyId}` : "/learner/missions"}
                className="group block shrink-0 rounded-2xl overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                style={{ width: 200, background: "linear-gradient(160deg, #0A1628 0%, #0F2040 100%)", border: "1px solid rgba(28,176,246,0.15)" }}>
                <div className="h-28 flex items-center justify-center relative overflow-hidden" style={{ background: "linear-gradient(160deg, #0D1E40 0%, #0A2550 100%)" }}>
                  <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(28,176,246,0.2) 0%, transparent 70%)" }} />
                  <BookOpen size={44} strokeWidth={1.2} className="relative z-10 text-[#1CB0F6]/60" />
                </div>
                <div className="p-3.5">
                  <p className="text-white font-bold text-sm leading-snug line-clamp-2 mb-2">{item.title}</p>
                  <p className="text-[#1CB0F6]/80 text-[10px] font-bold uppercase tracking-wide mb-3">{item.targetSkillId.replace("skill-", "").replace(/-/g, " ")}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40 text-xs flex items-center gap-1"><Clock size={10} strokeWidth={2} />{item.estimatedMinutes} min</span>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-400"><Trophy size={11} strokeWidth={2} />+{item.rewardValue}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── TRACK 3: COMPLETE YOUR PLANET ── */}
        <section aria-labelledby="planet-heading">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 id="planet-heading" className="text-white font-extrabold text-xl md:text-2xl">Complete Your Planet</h2>
              <p className="text-white/40 text-sm font-medium">Planet {learnerData.currentPlanet.number}: {learnerData.currentPlanet.name}</p>
            </div>
            <Link href="/learner/missions" className="flex items-center gap-1 text-[#1CB0F6] text-sm font-bold hover:text-white transition-colors">See all <ChevronRight size={16} strokeWidth={2.5} /></Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            {currentPlanetMissions.map((item) => (
              <Link key={item.id} href="/learner/missions"
                className="group block shrink-0 rounded-2xl overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                style={{ width: 200, background: "linear-gradient(160deg, #1A1200 0%, #261A00 100%)", border: "1px solid rgba(245,158,11,0.2)" }}>
                <div className="h-28 flex items-center justify-center relative overflow-hidden" style={{ background: "linear-gradient(160deg, #1E1500 0%, #2A1C00 100%)" }}>
                  <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(245,158,11,0.2) 0%, transparent 70%)" }} />
                  <Zap size={44} strokeWidth={1.2} className="relative z-10 text-amber-400/60" />
                </div>
                <div className="p-3.5">
                  <p className="text-white font-bold text-sm leading-snug line-clamp-2 mb-2">{item.title}</p>
                  <p className="text-amber-400/80 text-[10px] font-bold uppercase tracking-wide mb-3">{item.skill}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40 text-xs flex items-center gap-1"><Clock size={10} strokeWidth={2} />{item.estMins} min</span>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-400"><Trophy size={11} strokeWidth={2} />+{item.reward}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── QUICK-NAV GRID ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pb-6">
          {[
            { label: "Missions",   href: "/learner/missions",  Icon: Zap,       accent: "#1CB0F6" },
            { label: "Read",       href: "/learner/read",      Icon: BookOpen,  accent: "#F59E0B" },
            { label: "Rewards",    href: "/learner/rewards",   Icon: Trophy,    accent: "#F59E0B" },
            { label: "My Journey", href: "/learner/progress",  Icon: GlobeIcon, accent: "#1CB0F6" },
          ].map((nav) => (
            <Link key={nav.label} href={nav.href}
              className="flex flex-col items-center justify-center gap-2 rounded-2xl py-5 font-bold text-sm text-white transition-all hover:brightness-110 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <nav.Icon size={20} strokeWidth={1.8} style={{ color: nav.accent }} />
              {nav.label}
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
