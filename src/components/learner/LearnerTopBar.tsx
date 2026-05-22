"use client";

import { Rocket, Flame, Star, GlobeIcon, Gauge, BarChart2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { learnerData } from "@/lib/mock-data";

const LESSON_PATHS = ["/learner/launch-check", "/learner/read/"];

export function LearnerTopBar() {
  const pathname = usePathname();
  if (LESSON_PATHS.some((p) => pathname.startsWith(p))) return null;

  return (
    <div className="md:hidden flex justify-center z-40">
      <div
        className="glass-dark w-full h-16 flex items-center justify-between px-4"
      >
        {/* Left: Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Rocket size={24} className="text-[#1CB0F6] animate-float" style={{ animationDuration: "4s" }} strokeWidth={1.8} aria-hidden="true" />
          <div className="hidden sm:block">
            <span className="text-white font-extrabold text-base tracking-tight">RocketReads</span>
            <span className="text-white/40 text-xs ml-2 hidden md:inline">Mission Control</span>
          </div>
        </div>

        {/* Center: current planet pill — tablet+ only */}
        <div className="hidden md:flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5">
          <GlobeIcon size={16} className="text-[#7C5CFF]" strokeWidth={1.8} aria-hidden="true" />
          <span className="text-white font-bold text-sm">
            Planet {learnerData.currentPlanet.number}: {learnerData.currentPlanet.name}
          </span>
        </div>

        {/* Right: Stats */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Streak */}
          <div className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-1.5">
            <Flame size={14} className="text-orange-400" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-white font-extrabold text-sm">{learnerData.streak}</span>
          </div>
          {/* Stars */}
          <div className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-1.5">
            <Star size={14} className="text-yellow-400" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-white font-extrabold text-sm">{learnerData.stars}</span>
          </div>
          {/* Fuel mini bar — md+ */}
          <div className="hidden md:flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
            <Gauge size={14} className="text-white/60" strokeWidth={1.8} aria-hidden="true" />
            <div className="w-14 h-2 bg-white/20 rounded-full overflow-hidden" role="progressbar" aria-valuenow={learnerData.rocketFuel} aria-valuemin={0} aria-valuemax={100} aria-label="Rocket fuel">
              <div
                className="h-full bg-[#58CC02] rounded-full"
                style={{ width: `${learnerData.rocketFuel}%` }}
              />
            </div>
            <span className="text-white text-xs font-bold">{learnerData.rocketFuel}%</span>
          </div>
          {/* Parent view link — lg+ */}
          <Link
            href="/parent"
            className="hidden lg:flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5 hover:bg-white/20 transition-colors"
          >
            <BarChart2 size={14} className="text-white/60" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-white/70 text-xs font-bold">Parent View</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
