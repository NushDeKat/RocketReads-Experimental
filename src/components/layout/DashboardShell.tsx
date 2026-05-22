"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Rocket,
  Users,
  GraduationCap,
  Settings,
  User,
  Flame,
  Star,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { SpaceBackground } from "@/components/learner/SpaceBackground";
import { learnerData } from "@/lib/mock-data";

/* ── Role navigation config ───────────────────────────────── */
const ROLES: {
  label: string;
  Icon: LucideIcon;
  href: string;
  activePrefix: string;
  accent: string;
  accentBg: string;
}[] = [
  {
    label: "Student App",
    Icon: Rocket,
    href: "/learner",
    activePrefix: "/learner",
    accent: "#1CB0F6",
    accentBg: "rgba(28,176,246,0.15)",
  },
  {
    label: "Parent View",
    Icon: Users,
    href: "/parent",
    activePrefix: "/parent",
    accent: "#1CB0F6",
    accentBg: "rgba(28,176,246,0.15)",
  },
  {
    label: "Teacher View",
    Icon: GraduationCap,
    href: "/teacher",
    activePrefix: "/teacher",
    accent: "#58CC02",
    accentBg: "rgba(88,204,2,0.15)",
  },
  {
    label: "Admin",
    Icon: Settings,
    href: "/admin",
    activePrefix: "/admin",
    accent: "#7C5CFF",
    accentBg: "rgba(124,92,255,0.15)",
  },
];

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeRole = ROLES.find((r) => pathname.startsWith(r.activePrefix));

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="px-5 pt-6 pb-5 border-b border-white/10 shrink-0">
        <Link
          href="/"
          className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue rounded-xl"
          onClick={() => setMobileOpen(false)}
        >
          <Rocket size={28} className="text-[#1CB0F6]" strokeWidth={1.8} aria-hidden="true" />
          <div>
            <span className="font-extrabold text-white font-nunito text-base block leading-tight">
              RocketReads
            </span>
            <span className="text-white/30 text-[10px] font-semibold tracking-widest uppercase">
              Mission Hub
            </span>
          </div>
        </Link>
      </div>

      {/* Role navigation */}
      <nav className="flex-1 p-3 pt-4 space-y-1 overflow-y-auto" aria-label="Dashboard navigation">
        <p className="text-white/25 text-[10px] font-bold uppercase tracking-widest px-3 mb-3">
          Switch View
        </p>
        {ROLES.map((role) => {
          const isActive = pathname.startsWith(role.activePrefix);
          return (
            <Link
              key={role.href}
              href={role.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue"
              style={
                isActive
                  ? {
                      background: role.accentBg,
                      borderLeft: `3px solid ${role.accent}`,
                      color: "white",
                    }
                  : { color: "rgba(255,255,255,0.38)", borderLeft: "3px solid transparent" }
              }
              aria-current={isActive ? "page" : undefined}
            >
              <role.Icon
                size={18}
                strokeWidth={isActive ? 2.2 : 1.8}
                aria-hidden="true"
              />
              {role.label}
            </Link>
          );
        })}
      </nav>

      {/* Child app quick-link */}
      <div className="p-4 border-t border-white/10 shrink-0">
        <Link
          href="/learner"
          className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-white/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue"
          onClick={() => setMobileOpen(false)}
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <User size={18} strokeWidth={1.8} className="text-white/60 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-white font-bold text-sm leading-tight">
              {learnerData.name}&apos;s App
            </p>
            <p className="text-white/40 text-xs mt-0.5">Open learner view →</p>
          </div>
        </Link>
      </div>
    </>
  );

  return (
    <div className="fixed inset-0 flex overflow-hidden font-inter">
      <SpaceBackground />

      {/* ── Desktop sidebar ─────────────────────────────────── */}
      <aside
        className="hidden md:flex relative z-20 w-[220px] shrink-0 flex-col border-r border-white/10"
        style={{ background: "rgba(8,11,34,0.88)", backdropFilter: "blur(24px)" }}
        aria-label="Sidebar"
      >
        <SidebarContent />
      </aside>

      {/* ── Mobile drawer backdrop ───────────────────────────── */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/60"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile drawer ────────────────────────────────────── */}
      <aside
        className={[
          "md:hidden fixed inset-y-0 left-0 z-40 w-[260px] flex flex-col border-r border-white/10 transition-transform duration-200",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        style={{ background: "rgba(8,11,34,0.97)", backdropFilter: "blur(24px)" }}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 text-white/50 hover:text-white p-1.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue"
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
        <SidebarContent />
      </aside>

      {/* ── Main panel ──────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Top bar */}
        <header
          className="shrink-0 flex items-center justify-between px-4 md:px-8 py-4 border-b border-white/10"
          style={{ background: "rgba(8,11,34,0.65)", backdropFilter: "blur(16px)" }}
        >
          {/* Left: mobile hamburger + role label */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-white/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue rounded p-1"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
            >
              <Menu size={22} />
            </button>

            {activeRole && (
              <div className="flex items-center gap-2.5">
                <activeRole.Icon
                  size={20}
                  strokeWidth={1.8}
                  className="hidden sm:block text-white/60"
                  aria-hidden="true"
                />
                <div>
                  <h1 className="text-white font-extrabold text-base leading-tight">
                    {activeRole.label} Dashboard
                  </h1>
                  <p className="text-white/35 text-xs font-medium hidden sm:block">
                    RocketReads · {learnerData.name}&apos;s programme
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right: stat pills */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1">
              <Flame size={14} className="text-orange-400" aria-hidden="true" />
              <span className="text-white font-bold text-xs">{learnerData.streak}d</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1">
              <Star size={14} className="text-yellow-400" aria-hidden="true" />
              <span className="text-white font-bold text-xs">{learnerData.stars}</span>
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
