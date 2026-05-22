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

const NAV_ITEMS = [
  { label: "Home",     href: "/learner",               Icon: HomeIcon },
  { label: "Missions", href: "/learner/missions",      Icon: MapIcon },
  { label: "Read",     href: "/learner/read",          Icon: BookOpenIcon,  matchPrefix: "/learner/read" },
  { label: "Rewards",  href: "/learner/rewards",       Icon: TrophyIcon },
  { label: "Journey",  href: "/learner/progress",      Icon: GlobeAltIcon },
];

const LESSON_PATHS = ["/learner/launch-check"];

export function BottomNav() {
  const pathname = usePathname();

  if (LESSON_PATHS.some((p) => pathname.startsWith(p))) return null;

  return (
    <nav
      className="md:hidden w-full relative"
      aria-label="Main navigation"
      style={{
        background: "rgba(10,12,35,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 -4px 32px rgba(0,0,0,0.4)",
      }}
    >
      <div className="flex items-stretch">
        {NAV_ITEMS.map((item) => {
          const matchPrefix = item.matchPrefix ?? item.href;
          const isActive =
            item.href === "/learner"
              ? pathname === "/learner"
              : pathname.startsWith(matchPrefix);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-all ${
                isActive ? "text-[#1CB0F6]" : "text-white/40"
              }`}
            >
              {isActive && (
                <span className="absolute top-0 w-10 h-0.5 bg-[#1CB0F6] rounded-b-full" />
              )}
              <item.Icon
                className={`w-6 h-6 transition-transform ${isActive ? "scale-110" : "scale-100"}`}
                aria-hidden="true"
              />
              <span className={`text-[11px] font-bold ${isActive ? "text-[#1CB0F6]" : "text-white/40"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
