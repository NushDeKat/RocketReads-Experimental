import { ReactNode } from "react";

interface EmptyStateProps {
  /** Emoji or icon */
  icon?: string;
  title: string;
  description?: string;
  /** Optional CTA button content */
  action?: ReactNode;
  /** Dark mode (for use on space background) */
  dark?: boolean;
  className?: string;
}

/**
 * EmptyState — friendly empty / zero-data state for learner and dashboard pages.
 */
export function EmptyState({
  icon = "Rocket",
  title,
  description,
  action,
  dark = false,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={[
        "flex flex-col items-center text-center gap-3 py-12 px-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="text-5xl" aria-hidden="true">{icon}</span>
      <p
        className={`font-bold text-lg ${dark ? "text-white/80" : "text-rocket-navy"}`}
      >
        {title}
      </p>
      {description && (
        <p className={`text-sm max-w-xs ${dark ? "text-white/50" : "text-rocket-navy/50"}`}>
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
