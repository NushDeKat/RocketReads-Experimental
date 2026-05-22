"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Bot } from "lucide-react";

const LESSON_PATHS = ["/learner/launch-check", "/learner/read/"];

const MESSAGES = [
  { text: "You're doing amazing!", sub: "Keep reading!" },
  { text: "Ready for today's mission?", sub: "Let's blast off!" },
  { text: "Great reading, explorer! ⭐", sub: "You're a star!" },
  { text: "Let's power up that rocket!", sub: "Almost at Planet 4!" },
];

export function CoPilotFloat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [msgIdx] = useState(1);

  if (LESSON_PATHS.some((p) => pathname.startsWith(p))) return null;

  const msg = MESSAGES[msgIdx % MESSAGES.length];

  return (
    <div
      className="fixed z-30 flex flex-col items-end gap-2 right-4 md:right-6 bottom-[92px] md:bottom-6"
    >
      {/* Speech bubble */}
      {open && (
        <div className="bg-white rounded-2xl rounded-br-sm px-4 py-3 shadow-2xl max-w-[180px] animate-bounce-in relative">
          <div
            className="absolute -bottom-2 right-5 w-0 h-0"
            style={{
              borderLeft: "8px solid transparent",
              borderRight: "8px solid transparent",
              borderTop: "9px solid white",
            }}
          />
          <p className="text-[#101828] font-bold text-sm leading-snug">{msg.text}</p>
          <p className="text-gray-400 text-xs mt-1 font-semibold">{msg.sub}</p>
          <p className="text-[#7C5CFF] text-[10px] font-bold mt-1">Cosmo · Co-Pilot</p>
        </div>
      )}

      {/* Floating robot button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-2xl md:text-3xl animate-float"
        style={{
          background: "linear-gradient(135deg, #7C5CFF, #5A3FCC)",
          boxShadow: open
            ? "0 0 0 4px rgba(124,92,255,0.4), 0 8px 24px rgba(124,92,255,0.5)"
            : "0 4px 20px rgba(124,92,255,0.5)",
          animationDuration: "3.5s",
        }}
        aria-label="Ask Cosmo the Co-Pilot"
      >
        <Bot size={24} strokeWidth={1.6} className="text-white" aria-hidden="true" />
      </button>
    </div>
  );
}
