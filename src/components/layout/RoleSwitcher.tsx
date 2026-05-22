"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface RoleSwitcherProps {
  /** Show as a compact bar (default) or a floating pill */
  variant?: "bar" | "floating";
  className?: string;
}

const ROLES = [
  { label: "Learner",  icon: "Rocket", href: "/learner",  activePrefix: "/learner"  },
  { label: "Parent",   icon: "Users", href: "/parent",   activePrefix: "/parent"   },
  { label: "Teacher",  icon: "GraduationCap", href: "/teacher",  activePrefix: "/teacher"  },
  { label: "Admin",    icon: "Settings", href: "/admin",    activePrefix: "/admin"    },
];

/**
 * RoleSwitcher — temporary mock navigation widget for switching between
 * learner, parent, teacher, and admin areas during development.
 *
 * Remove or gate behind an auth check before production.
 */
export function RoleSwitcher({ variant = "bar", className = "" }: RoleSwitcherProps) {
  const pathname = usePathname();

  if (variant === "floating") {
    return (
      <div
        className={[
          "fixed bottom-6 right-6 z-50 flex items-center gap-1 rounded-2xl px-2 py-2 border border-white/15",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ background: "rgba(8,11,34,0.92)", backdropFilter: "blur(16px)" }}
        role="navigation"
        aria-label="Switch role"
      >
        <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest px-2">
          Role
        </span>
        {ROLES.map((role) => {
          const isActive = pathname.startsWith(role.activePrefix);
          return (
            <Link
              key={role.href}
              href={role.href}
              title={role.label}
              aria-label={`Switch to ${role.label} view`}
              aria-current={isActive ? "page" : undefined}
              className="w-9 h-9 flex items-center justify-center rounded-xl text-lg transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue"
              style={
                isActive
                  ? { background: "rgba(28,176,246,0.25)", boxShadow: "0 0 0 1.5px #1CB0F6" }
                  : { background: "transparent" }
              }
            >
              {role.icon}
            </Link>
          );
        })}
      </div>
    );
  }

  // Default: bar variant
  return (
    <div
      className={[
        "flex items-center gap-1 rounded-2xl px-2 py-1.5 border border-white/10",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ background: "rgba(8,11,34,0.80)", backdropFilter: "blur(12px)" }}
      role="navigation"
      aria-label="Switch role"
    >
      <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest px-2 hidden sm:block">
        View
      </span>
      {ROLES.map((role) => {
        const isActive = pathname.startsWith(role.activePrefix);
        return (
          <Link
            key={role.href}
            href={role.href}
            aria-label={`Switch to ${role.label} view`}
            aria-current={isActive ? "page" : undefined}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue"
            style={
              isActive
                ? { background: "rgba(28,176,246,0.20)", color: "#1CB0F6", border: "1px solid rgba(28,176,246,0.4)" }
                : { color: "rgba(255,255,255,0.40)", border: "1px solid transparent" }
            }
          >
            <span aria-hidden="true">{role.icon}</span>
            <span className="hidden sm:inline">{role.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
