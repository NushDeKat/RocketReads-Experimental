import { ReactNode } from "react";
import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import { Rocket } from "lucide-react";

interface PublicShellProps {
  children: ReactNode;
}

const NAV_LINKS = [
  { href: "/learner", label: "Learner Demo" },
  { href: "/parent", label: "For Parents" },
  { href: "/teacher", label: "For Teachers" },
  { href: "/components-preview", label: "Design System" },
];

const FOOTER_LINKS = [
  { href: "/learner", label: "Start Reading" },
  { href: "/parent", label: "Parent View" },
  { href: "/teacher", label: "Teacher View" },
  { href: "/admin", label: "Admin View" },
];

/**
 * PublicShell — layout wrapper for the landing page and any public-facing pages.
 * Clean, light, and professional. Not space-themed — lets the landing hero set the tone.
 */
export function PublicShell({ children }: PublicShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ── Top navigation bar ──────────────────────────────── */}
      <header
        className="sticky top-0 z-50 border-b border-gray-100"
        style={{ background: "rgba(255,255,255,0.90)", backdropFilter: "blur(16px)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue rounded-xl">
            <Rocket size={22} strokeWidth={1.8} className="text-rocket-blue" aria-hidden="true" />
            <span className="font-nunito font-extrabold text-xl text-rocket-navy leading-none">
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-rocket-navy/60 hover:text-rocket-navy hover:bg-gray-100 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/learner"
              className="ml-2 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-rocket-blue"
              style={{ background: "#1CB0F6", boxShadow: "0 3px 0 #0d7ab8" }}
            >
              Try for Free
            </Link>
          </nav>

          {/* Mobile CTA */}
          <Link
            href="/learner"
            className="md:hidden px-4 py-2 rounded-xl text-sm font-bold text-white"
            style={{ background: "#1CB0F6", boxShadow: "0 3px 0 #0d7ab8" }}
          >
            Try Free
          </Link>
        </div>
      </header>

      {/* ── Page content ────────────────────────────────────── */}
      <main className="flex-1">{children}</main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-gray-100 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Rocket size={22} strokeWidth={1.8} className="text-rocket-blue" aria-hidden="true" />
            <div>
              <p className="font-nunito font-extrabold text-rocket-navy text-base leading-tight">
                {APP_NAME}
              </p>
              <p className="text-rocket-navy/40 text-xs">
                Reading adventures for young learners
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-rocket-navy/50 hover:text-rocket-navy transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-rocket-navy/30">
            © {new Date().getFullYear()} RocketReads
          </p>
        </div>
      </footer>
    </div>
  );
}
