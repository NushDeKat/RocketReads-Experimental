"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { SpaceBackground } from "@/components/learner/SpaceBackground";

interface LearnerShellProps {
  children: ReactNode;
  /** Page title shown in the top bar */
  title?: string;
  /** If set, shows a ← back button that links here */
  backHref?: string;
  /** Optional label for the back button (default: "Back") */
  backLabel?: string;
  /** Optional slot rendered below the top bar — use for StepProgress, RocketFuelMeter, etc. */
  progressSlot?: ReactNode;
  /** Hide bottom navigation — useful during quizzes or focused reading */
  hideBottomNav?: boolean;
}

const BOTTOM_NAV = [
  { href: "/learner",          icon: "Home", label: "Home"     },
  { href: "/learner/missions", icon: "Map", label: "Missions" },
  { href: "/learner/read",     icon: "BookOpen", label: "Read"  },
  { href: "/learner/rewards",  icon: "Trophy", label: "Rewards"  },
  { href: "/learner/progress", icon: "Map", label: "Journey"  },
];

/**
 * LearnerShell — reusable full-screen shell for learner pages.
 *
 * Wraps content in the space background with a mobile-friendly top bar
 * and optional bottom navigation. Accepts an optional progress slot
 * (e.g. StepProgress, RocketFuelMeter) below the top bar.
 *
 * The existing app/learner/layout.tsx provides the route-level shell
 * (sidebar, co-pilot float). Use LearnerShell inside page components
 * that need a self-contained layout, or as a standalone page shell.
 */
export function LearnerShell({
  children,
  title,
  backHref,
  backLabel = "Back",
  progressSlot,
  hideBottomNav = false,
}: LearnerShellProps) {
  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden font-nunito">
      <SpaceBackground />

      {/* ── Top bar ─────────────────────────────────────────── */}
      <header
        className="relative z-20 shrink-0 flex items-center gap-3 px-4 pt-4 pb-2"
        style={{ minHeight: "52px" }}
      >
        {/* Back link */}
        {backHref ? (
          <Link
            href={backHref}
            className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue rounded-lg px-1"
            aria-label={`Back to ${backLabel}`}
          >
            <span aria-hidden="true">←</span>
            <span>{backLabel}</span>
          </Link>
        ) : (
          /* Spacer so title centres correctly when no back link */
          <div className="w-16 shrink-0" aria-hidden="true" />
        )}

        {/* Page title */}
        {title && (
          <h1 className="flex-1 text-center text-white font-bold text-base truncate">
            {title}
          </h1>
        )}

        {/* Right spacer to balance back link width */}
        <div className="w-16 shrink-0" aria-hidden="true" />
      </header>

      {/* ── Progress slot ────────────────────────────────────── */}
      {progressSlot && (
        <div className="relative z-20 shrink-0 px-4 pb-2">
          {progressSlot}
        </div>
      )}

      {/* ── Main scrollable content ──────────────────────────── */}
      <main className="relative z-10 flex-1 overflow-y-auto">
        {children}
      </main>

      {/* ── Bottom navigation ────────────────────────────────── */}
      {!hideBottomNav && (
        <nav
          className="relative z-20 shrink-0 flex items-stretch border-t border-white/10"
          style={{ background: "rgba(8,11,34,0.88)", backdropFilter: "blur(20px)" }}
          aria-label="Learner navigation"
        >
          {BOTTOM_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 py-3 text-white/50 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue"
            >
              <span className="text-xl leading-none" aria-hidden="true">{item.icon}</span>
              <span className="text-[10px] font-bold">{item.label}</span>
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
