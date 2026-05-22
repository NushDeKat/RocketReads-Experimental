interface StepProgressProps {
  /** Current step (1-based) */
  current: number;
  /** Total steps */
  total: number;
  /** Optional label shown in centre */
  label?: string;
  /** Accent colour */
  accent?: string;
  className?: string;
}

/**
 * StepProgress — segmented step indicator for multi-step flows
 * (quiz, launch check, story pages).
 */
export function StepProgress({
  current,
  total,
  label,
  accent = "#1CB0F6",
  className = "",
}: StepProgressProps) {
  return (
    <div className={["flex flex-col gap-1.5", className].filter(Boolean).join(" ")}>
      {label && (
        <div className="flex justify-between items-center">
          <span className="text-xs text-white/50">{label}</span>
          <span className="text-xs font-bold" style={{ color: accent }}>
            {current} / {total}
          </span>
        </div>
      )}
      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className="flex-1 h-2 rounded-full transition-all duration-300"
            style={{
              background:
                i < current
                  ? accent
                  : i === current
                  ? `${accent}55`
                  : "rgba(255,255,255,0.12)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
