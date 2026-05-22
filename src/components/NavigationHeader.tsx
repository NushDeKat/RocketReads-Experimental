"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Rocket } from "lucide-react";
import { NAV_ROUTES, APP_NAME } from "@/lib/constants";

export function NavigationHeader() {
  const pathname = usePathname();

  // Learner routes and adult dashboards use their own dedicated navigation
  if (
    pathname.startsWith("/learner") ||
    pathname.startsWith("/parent") ||
    pathname.startsWith("/teacher") ||
    pathname.startsWith("/admin")
  ) return null;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Rocket size={24} className="text-rocket-blue" strokeWidth={2} />
          <span className="font-nunito font-extrabold text-xl text-rocket-navy">
            {APP_NAME}
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {NAV_ROUTES.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                pathname === route.href
                  ? "bg-rocket-blue/10 text-rocket-blue"
                  : "text-rocket-navy/60 hover:text-rocket-navy hover:bg-gray-100"
              }`}
            >
              {route.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
