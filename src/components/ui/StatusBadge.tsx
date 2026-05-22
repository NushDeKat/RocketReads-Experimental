type StatusVariant =
  | "active"
  | "inactive"
  | "support"
  | "completed"
  | "locked"
  | "in-progress"
  | "pending"
  | "approved"
  | "rejected";

interface StatusBadgeProps {
  status: StatusVariant;
  /** Override label — defaults to capitalised status */
  label?: string;
  className?: string;
}

const statusConfig: Record<StatusVariant, { bg: string; color: string; icon: string }> = {
  active:      { bg: "rgba(88,204,2,0.15)",  color: "#58CC02",  icon: "●" },
  inactive:    { bg: "rgba(175,175,175,0.15)", color: "#AFAFAF", icon: "●" },
  support:     { bg: "rgba(255,200,0,0.15)",  color: "#b38c00",  icon: "!" },
  completed:   { bg: "rgba(88,204,2,0.15)",  color: "#58CC02",  icon: "ok" },
  locked:      { bg: "rgba(175,175,175,0.12)", color: "#AFAFAF", icon: "lock" },
  "in-progress": { bg: "rgba(28,176,246,0.15)", color: "#1CB0F6", icon: "→" },
  pending:     { bg: "rgba(255,200,0,0.15)",  color: "#b38c00",  icon: "○" },
  approved:    { bg: "rgba(88,204,2,0.15)",  color: "#58CC02",  icon: "ok" },
  rejected:    { bg: "rgba(255,107,107,0.15)", color: "#CC3030", icon: "x" },
};

/**
 * StatusBadge — shows a coloured status pill with a leading indicator icon.
 * Avoids harsh pure-red states.
 */
export function StatusBadge({
  status,
  label,
  className = "",
}: StatusBadgeProps) {
  const config = statusConfig[status];
  const displayLabel = label ?? status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={[
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ background: config.bg, color: config.color }}
    >
      <span aria-hidden="true">{config.icon}</span>
      {displayLabel}
    </span>
  );
}
