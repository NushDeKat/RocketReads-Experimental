import {
  Trophy, Star, Rocket, Flame, GlobeIcon, Lock, Gauge, CheckCircle2,
} from "lucide-react";
import { DynamicIcon } from "@/components/icons";
import {
  badges,
  rocketUpgrades,
  unlockedPlanets,
  streakRewards,
  currentLearnerRewardSummary,
  getEarnedBadges,
  getLockedBadges,
  getNextStreakReward,
} from "@/lib/mock-data/rewards";

/* ─── Category labels & accent colours ──────────────────────── */
const CATEGORY_META: Record<
  string,
  { label: string; colour: string; soft: string }
> = {
  reading:       { label: "Reading",       colour: "#1CB0F6", soft: "#EAF7FF" },
  fluency:       { label: "Fluency",       colour: "#58CC02", soft: "#ECFBE4" },
  streak:        { label: "Streak",        colour: "#FF9500", soft: "#FFF3D6" },
  comprehension: { label: "Comprehension", colour: "#7C5CFF", soft: "#F1EDFF" },
  milestone:     { label: "Milestone",     colour: "#FFC800", soft: "#FFF7D6" },
  bonus:         { label: "Bonus",         colour: "#FF6B6B", soft: "#FFF0F0" },
};

export default function RewardsPage() {
  const earned      = getEarnedBadges();
  const locked      = getLockedBadges();
  const nextStreak  = getNextStreakReward();
  const { totalStars, rocketFuel, streakDays, planetsUnlocked } = currentLearnerRewardSummary;

  const unlockedUpgrades = rocketUpgrades.filter((u) => u.unlocked);
  const lockedUpgrades   = rocketUpgrades.filter((u) => !u.unlocked);

  const stats = [
    { Icon: Star,      value: String(totalStars),    label: "Stars",   colour: "#FFC800", bg: "rgba(255,200,0,0.15)",   border: "rgba(255,200,0,0.3)"   },
    { Icon: Rocket,    value: `${rocketFuel}`,        label: "Fuel",    colour: "#58CC02", bg: "rgba(88,204,2,0.15)",    border: "rgba(88,204,2,0.3)"    },
    { Icon: Flame,     value: `${streakDays}d`,       label: "Streak",  colour: "#FF9500", bg: "rgba(255,149,0,0.15)",   border: "rgba(255,149,0,0.3)"   },
    { Icon: GlobeIcon, value: `${planetsUnlocked}`,   label: "Planets", colour: "#7C5CFF", bg: "rgba(124,92,255,0.15)",  border: "rgba(124,92,255,0.3)"  },
  ];

  return (
    <div className="px-4 md:px-6 py-6 pb-28 font-nunito">

      {/* ── Page header ──────────────────────────────────────── */}
      <div className="mb-6">
        <span
          className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full inline-flex w-fit mb-2"
          style={{ background: "rgba(255,200,0,0.2)", color: "#FFC800", border: "1px solid rgba(255,200,0,0.3)" }}
        >
          <Trophy size={12} strokeWidth={2} aria-hidden="true" />
          Treasure Room
        </span>
        <h1 className="text-white font-extrabold text-3xl leading-tight">
          Your Rewards
        </h1>
        <p className="text-white/50 text-sm font-semibold mt-1">
          Every star, badge, and upgrade you&apos;ve earned!
        </p>
      </div>

      {/* ── Stats bar ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-7">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl py-4 flex flex-col items-center gap-1 text-center"
            style={{ background: s.bg, border: `1.5px solid ${s.border}` }}
          >
            <s.Icon size={20} strokeWidth={1.8} style={{ color: s.colour }} aria-hidden="true" />
            <span className="font-extrabold text-lg leading-none" style={{ color: s.colour }}>{s.value}</span>
            <span className="text-white/45 text-[10px] font-semibold uppercase tracking-wide">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── Streak progress card ─────────────────────────────── */}
      <section aria-label="Streak progress" className="mb-7">
        <div
          className="rounded-3xl px-5 py-5"
          style={{ background: "rgba(255,149,0,0.12)", border: "1.5px solid rgba(255,149,0,0.3)" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="flex items-center gap-2">
                <Flame size={18} className="text-orange-400" strokeWidth={1.8} aria-hidden="true" />
                <p className="font-extrabold text-white text-base">Day Streak</p>
              </div>
              <p className="text-white/50 text-xs font-semibold mt-0.5">
                You&apos;ve read {streakDays} days in a row!
              </p>
            </div>
            <span className="font-extrabold text-3xl" style={{ color: "#FF9500" }}>
              {streakDays}
            </span>
          </div>

          {/* Progress dots for streak rewards */}
          <div className="flex items-center gap-2 flex-wrap">
            {streakRewards.map((sr) => (
              <div key={sr.streakDays} className="flex flex-col items-center gap-1">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: sr.earned ? "rgba(255,149,0,0.3)" : "rgba(255,255,255,0.08)",
                    border: `2px solid ${sr.earned ? "#FF9500" : "rgba(255,255,255,0.12)"}`,
                    filter: sr.earned ? "none" : "grayscale(1)",
                    opacity: sr.earned ? 1 : 0.45,
                  }}
                  title={sr.label}
                  aria-label={`${sr.label}${sr.earned ? " — earned" : " — locked"}`}
                >
                  <DynamicIcon name={sr.icon} size={18} strokeWidth={1.8} className="text-white" />
                </div>
                <span
                  className="text-[9px] font-bold"
                  style={{ color: sr.earned ? "#FF9500" : "rgba(255,255,255,0.3)" }}
                >
                  {sr.streakDays}d
                </span>
              </div>
            ))}
          </div>

          {nextStreak && (
            <p className="text-white/45 text-xs font-semibold mt-3">
              Next reward at {nextStreak.streakDays} days: {nextStreak.label}
            </p>
          )}
        </div>
      </section>

      {/* ── Earned Badges ────────────────────────────────────── */}
      <section aria-label="Earned badges" className="mb-7">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-white font-extrabold text-xl">Badges Earned</h2>
          <span
            className="text-xs font-extrabold px-2.5 py-1 rounded-full"
            style={{ background: "rgba(88,204,2,0.2)", color: "#58CC02" }}
          >
            {earned.length}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {earned.map((badge) => {
            const meta = CATEGORY_META[badge.category] ?? CATEGORY_META.bonus;
            return (
              <div
                key={badge.id}
                className="rounded-3xl flex flex-col items-center gap-2 py-5 px-2 text-center"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: `2px solid ${meta.colour}40`,
                }}
                title={badge.description}
                aria-label={`${badge.name} badge — earned`}
              >
                <DynamicIcon name={badge.icon} size={32} strokeWidth={1.5} className="text-white/80" aria-hidden="true" />
                <span className="font-extrabold text-white text-xs leading-snug">{badge.name}</span>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: `${meta.colour}25`, color: meta.colour }}
                >
                  {meta.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Locked Badges ────────────────────────────────────── */}
      <section aria-label="Locked badges" className="mb-7">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-white font-extrabold text-xl">Badges to Unlock</h2>
          <span
            className="text-xs font-extrabold px-2.5 py-1 rounded-full"
            style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.45)" }}
          >
            {locked.length}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {locked.map((badge) => (
            <div
              key={badge.id}
              className="rounded-3xl flex flex-col items-center gap-2 py-5 px-2 text-center"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "2px solid rgba(255,255,255,0.08)",
              }}
              aria-label={`${badge.name} badge — locked`}
            >
              <DynamicIcon name={badge.icon} size={32} strokeWidth={1.5} className="text-white/20" aria-hidden="true" />
              <span className="font-extrabold text-white/35 text-xs leading-snug">{badge.name}</span>
              <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/8 text-white/25">
                <Lock size={9} strokeWidth={2} aria-hidden="true" />
                Locked
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Planets Unlocked ─────────────────────────────────── */}
      <section aria-label="Planets unlocked" className="mb-7">
        <div className="flex items-center gap-2 mb-3">
          <GlobeIcon size={20} className="text-white/70" strokeWidth={1.8} aria-hidden="true" />
          <h2 className="text-white font-extrabold text-xl">Planets Unlocked</h2>
        </div>
        <div className="flex flex-col gap-3">
          {unlockedPlanets.map((planet) => (
            <div
              key={planet.readingLevelId}
              className="rounded-3xl px-5 py-4 flex items-center gap-4"
              style={{
                background: "rgba(124,92,255,0.12)",
                border: "1.5px solid rgba(124,92,255,0.3)",
              }}
            >
              <div className="shrink-0" aria-hidden="true">
                <DynamicIcon name={planet.icon} size={32} strokeWidth={1.5} className="text-white/70" />
              </div>
              <div>
                <p className="font-extrabold text-white text-sm">{planet.planetName}</p>
                <p className="text-white/45 text-xs font-semibold mt-0.5">
                  Unlocked {new Date(planet.unlockedAt).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}
                </p>
              </div>
              <span
                className="ml-auto flex items-center gap-1 text-xs font-extrabold px-3 py-1.5 rounded-full shrink-0"
                style={{ background: "rgba(88,204,2,0.2)", color: "#58CC02" }}
              >
                <CheckCircle2 size={12} strokeWidth={2.5} aria-hidden="true" />
                Unlocked
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Rocket Upgrades ──────────────────────────────────── */}
      <section aria-label="Rocket upgrades">
        <div className="flex items-center gap-2 mb-3">
          <Rocket size={20} className="text-white/70" strokeWidth={1.8} aria-hidden="true" />
          <h2 className="text-white font-extrabold text-xl">Rocket Upgrades</h2>
        </div>
        <div className="flex flex-col gap-3">
          {[...unlockedUpgrades, ...lockedUpgrades].map((upgrade) => (
            <div
              key={upgrade.id}
              className="rounded-3xl px-5 py-4 flex items-center gap-4"
              style={{
                background: upgrade.unlocked
                  ? "rgba(28,176,246,0.12)"
                  : "rgba(255,255,255,0.04)",
                border: upgrade.unlocked
                  ? "1.5px solid rgba(28,176,246,0.3)"
                  : "1.5px solid rgba(255,255,255,0.08)",
                opacity: upgrade.unlocked ? 1 : 0.6,
              }}
            >
              <div
                className="shrink-0"
                aria-hidden="true"
              >
                <DynamicIcon name={upgrade.icon} size={28} strokeWidth={1.5} className={upgrade.unlocked ? "text-white/80" : "text-white/25"} />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="font-extrabold text-sm"
                  style={{ color: upgrade.unlocked ? "white" : "rgba(255,255,255,0.35)" }}
                >
                  {upgrade.name}
                </p>
                <p
                  className="text-xs font-semibold mt-0.5 truncate"
                  style={{ color: upgrade.unlocked ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)" }}
                >
                  {upgrade.description}
                </p>
              </div>
              {upgrade.unlocked ? (
                <span
                  className="shrink-0 flex items-center gap-1 text-xs font-extrabold px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(28,176,246,0.2)", color: "#1CB0F6" }}
                >
                  <CheckCircle2 size={12} strokeWidth={2.5} aria-hidden="true" />
                  Active
                </span>
              ) : (
                <span
                  className="shrink-0 flex items-center gap-1 text-xs font-extrabold px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.3)" }}
                >
                  <Lock size={11} strokeWidth={2} aria-hidden="true" />
                  {upgrade.fuelCost}
                  <Gauge size={11} strokeWidth={2} aria-hidden="true" />
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
