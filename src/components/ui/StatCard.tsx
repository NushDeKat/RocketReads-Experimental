import { ReactNode } from "react";

interface StatCardProps {
  /** Large displayed value */
  value: string | number;
  /** Label below the value */
  label: string;
  /** Optional icon/emoji */
  icon?: ReactNode;
  /** Accent hex colour for the value and optional border */
  accent?: string;
  className?: string;
}

/**
 * StatCard — compact metric display card.
 * Used in KPI rows on learner and dashboard pages.
 */
export function StatCard({
  value,
  label,
  icon,
  accent = "#1CB0F6",
  className = "",
}: StatCardProps) {
  return (
    <div
      className={[
        "rounded-2xl border border-white/10 p-4 flex flex-col gap-1",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        background: `linear-gradient(135deg, ${accent}18 0%, rgba(255,255,255,0.04) 100%)`,
        borderLeft: `3px solid ${accent}`,
      }}
    >
      {icon && <div className="text-2xl leading-none">{icon}</div>}
      <p
        className="text-2xl font-bold leading-none"
        style={{ color: accent }}
      >
        {value}
      </p>
      <p className="text-white/50 text-xs">{label}</p>
    </div>
  );
}
