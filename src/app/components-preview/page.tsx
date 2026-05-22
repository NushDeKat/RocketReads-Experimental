import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SpaceBackground } from "@/components/learner/SpaceBackground";
import { GlassCard } from "@/components/ui/GlassCard";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="text-white/40 text-xs uppercase tracking-widest mb-4 pb-2 border-b border-white/10">
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function ComponentsPreviewPage() {
  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden font-sans">
      <SpaceBackground />

      {/* Topbar */}
      <div
        className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0"
        style={{ background: "rgba(8,11,34,0.88)", backdropFilter: "blur(16px)" }}
      >
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
            ← Home
          </Link>
          <span className="text-white/20">|</span>
          <span className="text-white font-bold">Components Preview</span>
        </div>
        <p className="text-white/30 text-xs hidden md:block">
          RocketReads Design System — v0.1
        </p>
      </div>

      {/* Scrollable content */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 py-8 md:px-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Component Library</h1>
          <p className="text-white/50 mb-8">
            A reference of all base UI components used in RocketReads.
          </p>

          {/* ── Buttons ─────────────────────────────────────────── */}
          <Section title="Buttons — ui/Button">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary Button</Button>
              <Button variant="success">Success Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="primary" size="large">Large Primary</Button>
              <Button variant="success" size="large">Large Success</Button>
            </div>
          </Section>

          {/* ── Game buttons ────────────────────────────────────── */}
          <Section title="Game Buttons — inline style">
            <div className="flex flex-wrap gap-3">
              <button
                className="px-6 py-3 rounded-2xl font-bold text-white text-base"
                style={{ background: "#58CC02", boxShadow: "0 4px 0 #3d8f00" }}
              >
                Start Mission
              </button>
              <button
                className="px-6 py-3 rounded-2xl font-bold text-white text-base"
                style={{ background: "#1CB0F6", boxShadow: "0 4px 0 #0d7ab8" }}
              >
                Read Story
              </button>
              <button
                className="px-6 py-3 rounded-2xl font-bold text-white text-base"
                style={{ background: "#7C5CFF", boxShadow: "0 4px 0 #5841c0" }}
              >
                Claim Reward
              </button>
            </div>
          </Section>

          {/* ── Cards ──────────────────────────────────────────── */}
          <Section title="Cards — ui/Card">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Card variant="default"><p className="font-semibold text-navy">Default Card</p><p className="text-sm text-gray-500 mt-1">Standard surface card</p></Card>
              <Card variant="blue"><p className="font-semibold text-navy">Blue Card</p><p className="text-sm text-gray-500 mt-1">Soft blue surface</p></Card>
              <Card variant="green"><p className="font-semibold text-navy">Green Card</p><p className="text-sm text-gray-500 mt-1">Soft green surface</p></Card>
              <Card variant="yellow"><p className="font-semibold text-navy">Yellow Card</p><p className="text-sm text-gray-500 mt-1">Soft yellow surface</p></Card>
              <Card variant="purple"><p className="font-semibold text-navy">Purple Card</p><p className="text-sm text-gray-500 mt-1">Soft purple surface</p></Card>
            </div>
          </Section>

          {/* ── Glass Cards ─────────────────────────────────────── */}
          <Section title="Glass Cards — dark dashboard style">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <GlassCard accent="#1CB0F6">
                <p className="text-[#1CB0F6] font-bold">Rocket Blue</p>
                <p className="text-white/50 text-sm mt-1">#1CB0F6 accent glass card</p>
              </GlassCard>
              <GlassCard accent="#58CC02">
                <p className="text-[#58CC02] font-bold">Rocket Green</p>
                <p className="text-white/50 text-sm mt-1">#58CC02 accent glass card</p>
              </GlassCard>
              <GlassCard accent="#FFC800">
                <p className="text-[#FFC800] font-bold">Star Yellow</p>
                <p className="text-white/50 text-sm mt-1">#FFC800 accent glass card</p>
              </GlassCard>
              <GlassCard accent="#7C5CFF">
                <p className="text-[#7C5CFF] font-bold">Space Purple</p>
                <p className="text-white/50 text-sm mt-1">#7C5CFF accent glass card</p>
              </GlassCard>
              <GlassCard accent="#FF6B6B">
                <p className="text-[#FF6B6B] font-bold">Coral Red</p>
                <p className="text-white/50 text-sm mt-1">#FF6B6B accent glass card</p>
              </GlassCard>
              <GlassCard>
                <p className="text-white font-bold">No Accent</p>
                <p className="text-white/50 text-sm mt-1">Plain glass card</p>
              </GlassCard>
            </div>
          </Section>

          {/* ── Progress Bars ───────────────────────────────────── */}
          <Section title="Progress Bar — ui/ProgressBar">
            <div className="space-y-4">
              <ProgressBar value={65} label="Rocket Fuel" />
              <ProgressBar value={42} label="Reading Power" />
              <ProgressBar value={88} label="Missions Complete" />
            </div>
          </Section>

          {/* ── Colour Palette ──────────────────────────────────── */}
          <Section title="Colour Palette — @theme tokens">
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {[
                { name: "Rocket Blue", hex: "#1CB0F6" },
                { name: "Rocket Green", hex: "#58CC02" },
                { name: "Star Yellow", hex: "#FFC800" },
                { name: "Space Purple", hex: "#7C5CFF" },
                { name: "Coral Red", hex: "#FF6B6B" },
                { name: "Deep Navy", hex: "#101828" },
              ].map((c) => (
                <div key={c.hex} className="text-center">
                  <div
                    className="w-full h-12 rounded-xl mb-2"
                    style={{ background: c.hex }}
                  />
                  <p className="text-white/70 text-xs font-medium">{c.name}</p>
                  <p className="text-white/30 text-xs">{c.hex}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* ── Pills / Badges ──────────────────────────────────── */}
          <Section title="Pills and Badges — inline style">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "#58CC02" }}>Earned</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(28,176,246,0.2)", color: "#1CB0F6", border: "1px solid #1CB0F6" }}>Planet 3</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(255,200,0,0.2)", color: "#FFC800", border: "1px solid #FFC800" }}>5 day streak</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(124,92,255,0.2)", color: "#7C5CFF", border: "1px solid #7C5CFF" }}>42 stars</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-white/40" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}>Locked</span>
            </div>
          </Section>

          {/* ── Feedback states ─────────────────────────────────── */}
          <Section title="Feedback States — globals.css classes">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="feedback-correct rounded-2xl p-4">
                <p className="font-bold text-sm">Correct!</p>
                <p className="text-sm mt-1 opacity-80">Great work! +5 Fuel added to your rocket.</p>
              </div>
              <div className="feedback-wrong rounded-2xl p-4">
                <p className="font-bold text-sm">Almost! Try again</p>
                <p className="text-sm mt-1 opacity-80">Break the word into sounds. You&apos;ve got this!</p>
              </div>
            </div>
          </Section>

          {/* ── Typography ──────────────────────────────────────── */}
          <Section title="Typography">
            <div className="space-y-3">
              <p className="text-4xl font-bold text-white">Heading 1 — 4xl bold</p>
              <p className="text-3xl font-bold text-white">Heading 2 — 3xl bold</p>
              <p className="text-2xl font-bold text-white">Heading 3 — 2xl bold</p>
              <p className="text-xl font-semibold text-white/80">Heading 4 — xl semibold</p>
              <p className="text-base text-white/70">Body text — base, white/70</p>
              <p className="text-sm text-white/50">Small text — sm, white/50</p>
              <p className="text-xs text-white/40 uppercase tracking-wider">Caption / label — xs, uppercase, tracking-wider</p>
            </div>
          </Section>

          {/* ── Quick links ─────────────────────────────────────── */}
          <Section title="Routes — All pages in this build">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {[
                ["/", "Landing"],
                ["/learner", "Mission Control"],
                ["/learner/launch-check", "Launch Check"],
                ["/learner/missions", "Missions"],
                ["/learner/read/moon-cat", "Story Reader"],
                ["/learner/rewards", "Treasure Room"],
                ["/learner/progress", "Journey Map"],
                ["/parent", "Parent Dashboard"],
                ["/parent/child-progress", "Child Progress"],
                ["/parent/recommendations", "Recommendations"],
                ["/teacher", "Teacher Dashboard"],
                ["/teacher/learners", "Learners"],
                ["/teacher/groups", "Groups"],
                ["/teacher/reports", "Reports"],
                ["/teacher/missions", "Mission Assignment"],
                ["/admin", "Admin Overview"],
                ["/admin/curriculum", "Curriculum"],
                ["/admin/stories", "Stories"],
                ["/admin/ai-review", "AI Review"],
                ["/admin/programmes", "Programmes"],
                ["/components-preview", "This page"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="px-3 py-2 rounded-xl text-sm text-white/60 hover:text-white border border-white/10 hover:border-white/30 transition-all"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
