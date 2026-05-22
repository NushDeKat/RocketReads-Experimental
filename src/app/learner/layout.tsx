import { SpaceBackground } from "@/components/learner/SpaceBackground";
import { LearnerSidebar } from "@/components/learner/LearnerSidebar";
import { LearnerTopBar } from "@/components/learner/LearnerTopBar";
import { CoPilotFloat } from "@/components/learner/CoPilotFloat";
import { BottomNav } from "@/components/learner/BottomNav";

export default function LearnerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 flex overflow-hidden">
      {/* Persistent full-screen space environment */}
      <SpaceBackground />

      {/* Sidebar — desktop only (hidden on mobile) */}
      <LearnerSidebar />

      {/* Main panel */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10 overflow-hidden">
        {/* Top bar — mobile only */}
        <LearnerTopBar />

        {/* Scrollable content — lesson pages use fixed z-[60] to overlay the shell */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>

        {/* Bottom nav — mobile only */}
        <BottomNav />
      </div>

      {/* Floating Co-Pilot */}
      <CoPilotFloat />
    </div>
  );
}
