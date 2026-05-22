import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  accent?: string;
  selected?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = "",
  accent,
  selected,
  onClick,
}: GlassCardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-all ${
        onClick ? "cursor-pointer hover:brightness-110" : ""
      } ${className}`}
      style={{
        background: selected
          ? accent
            ? `linear-gradient(135deg, ${accent}28 0%, rgba(255,255,255,0.07) 100%)`
            : "rgba(255,255,255,0.12)"
          : accent
          ? `linear-gradient(135deg, ${accent}22 0%, rgba(255,255,255,0.05) 100%)`
          : "rgba(255,255,255,0.07)",
        backdropFilter: "blur(12px)",
        borderColor: selected
          ? accent ?? "rgba(255,255,255,0.35)"
          : accent
          ? `${accent}30`
          : "rgba(255,255,255,0.10)",
        borderLeft: accent ? `3px solid ${accent}` : undefined,
        boxShadow: selected ? `0 0 0 1px ${accent ?? "#fff"}22` : undefined,
      }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
