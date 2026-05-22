"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  MapIcon,
  BookOpenIcon,
  TrophyIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/solid";
import { Rocket, Flame, Star, Gauge, BarChart2 } from "lucide-react";
import { learnerData } from "@/lib/mock-data";

const NAV_ITEMS = [
  { label: "Mission Control", href: "/learner",               Icon: HomeIcon,    exact: true },
  { label: "Missions",        href: "/learner/missions",      Icon: MapIcon },
  { label: "Read",            href: "/learner/read",          Icon: BookOpenIcon, matchPrefix: "/learner/read" },
  { label: "Rewards",         href: "/learner/rewards",       Icon: TrophyIcon },
  { label: "Journey",         href: "/learner/progress",      Icon: GlobeAltIcon },
];

const LESSON_PATHS = ["/learner/launch-check"];

export function LearnerSidebar() {
  const pathname = usePathname();

  if (LESSON_PATHS.some((p) => pathname.startsWith(p))) return null;

  return (
    <aside
      className="hidden md:flex flex-col w-[220px] shrink-0 relative z-20 border-r border-white/10"
      style={{ background: "rgba(8,11,34,0.88)", backdropFilter: "blur(24px)" }}
    >
      {/* Logo */}
      <div className="px-5 pt-6 pb-5 border-b border-white/10">
        <Link href="/learner" className="flex items-center gap-2.5">
          <Rocket size={28} className="text-[#1CB0F6] animate-float" style={{ animationDuration: "4s" }} strokeWidth={1.8} />
          <div>
            <span className="font-extrabold text-white font-nunito text-base block leading-tight">
              RocketReads
            </span>
            <span className="text-white/30 text-[10px] font-semibold tracking-widest uppercase">
              Mission Control
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 pt-4 space-y-1 overflow-y-auto" aria-label="Learner navigation">
        <p className="text-white/25 text-[10px] font-bold uppercase tracking-widest px-3 mb-3">
          Navigate
        </p>
        {NAV_ITEMS.map((item) => {
          const matchPrefix = item.matchPrefix ?? item.href;
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(matchPrefix);

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all"
              style={
                isActive
                  ? {
                      background: "rgba(28,176,246,0.15)",
                      borderLeft: "3px solid #1CB0F6",
                      color: "white",
                    }
                  : { color: "rgba(255,255,255,0.38)", borderLeft: "3px solid transparent" }
              }
            >
              <item.Icon
                className="w-5 h-5 shrink-0"
                aria-hidden="true"
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* HUD Stats */}
      <div className="px-4 py-4 border-t border-white/10 border-b border-white/10 space-y-2">
        <p className="text-white/25 text-[10px] font-bold uppercase tracking-widest mb-3">
          Your Stats
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame size={16} className="text-orange-400" aria-hidden="true" />
            <span className="text-white/60 text-xs font-semibold">Streak</span>
          </div>
          <span className="text-white font-extrabold text-sm">{learnerData.streak} days</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star size={16} className="text-yellow-400" aria-hidden="true" />
            <span className="text-white/60 text-xs font-semibold">Stars</span>
          </div>
          <span className="text-white font-extrabold text-sm">{learnerData.stars}</span>
        </div>
        {/* Fuel bar */}
        <div className="mt-1">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Gauge size={14} className="text-white/60" aria-hidden="true" />
              <span className="text-white/60 text-xs font-semibold">Rocket Fuel</span>
            </div>
            <span className="text-[#58CC02] font-extrabold text-xs">{learnerData.rocketFuel}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden" role="progressbar" aria-valuenow={learnerData.rocketFuel} aria-valuemin={0} aria-valuemax={100} aria-label="Rocket fuel">
            <div
              className="h-full bg-[#58CC02] rounded-full"
              style={{ width: `${learnerData.rocketFuel}%` }}
            />
          </div>
        </div>
      </div>

      {/* Switch to Parent View */}
      <div className="p-4">
        <Link
          href="/parent"
          className="flex items-center gap-3 bg-white/8 hover:bg-white/12 rounded-xl px-4 py-3 transition-colors"
        >
          <BarChart2 size={18} className="text-white/60 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          <div>
            <p className="text-white font-bold text-sm leading-tight">Parent View</p>
            <p className="text-white/40 text-xs mt-0.5">Switch dashboard →</p>
          </div>
        </Link>
      </div>
    </aside>
  );
}
