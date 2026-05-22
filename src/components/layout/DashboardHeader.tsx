import { ReactNode } from "react";

interface DashboardHeaderProps {
  /** Page icon (emoji or ReactNode) */
  icon?: ReactNode;
  /** Main heading */
  title: string;
  /** Optional subtitle/description */
  subtitle?: string;
  /** Optional breadcrumb text */
  breadcrumb?: string;
  /** Optional right-side actions slot (buttons, pills, etc.) */
  actions?: ReactNode;
  /** Optional meta pills slot (status badges, counts, etc.) */
  meta?: ReactNode;
  className?: string;
}

/**
 * DashboardHeader — reusable page header for all dashboard pages.
 *
 * Use at the top of each dashboard page's content area (inside DashboardShell).
 * Provides consistent heading hierarchy, optional actions slot, and meta pills.
 */
export function DashboardHeader({
  icon,
  title,
  subtitle,
  breadcrumb,
  actions,
  meta,
  className = "",
}: DashboardHeaderProps) {
  return (
    <div
      className={[
        "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Left: icon + text */}
      <div className="flex items-start gap-3 min-w-0">
        {icon && (
          <div
            className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
            style={{ background: "rgba(255,255,255,0.08)" }}
            aria-hidden="true"
          >
            {icon}
          </div>
        )}

        <div className="min-w-0">
          {breadcrumb && (
            <p className="text-white/30 text-xs font-semibold uppercase tracking-wider mb-0.5">
              {breadcrumb}
            </p>
          )}
          <h2 className="text-white font-extrabold text-xl sm:text-2xl leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-white/50 text-sm mt-1 leading-snug">{subtitle}</p>
          )}
          {meta && (
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {meta}
            </div>
          )}
        </div>
      </div>

      {/* Right: actions */}
      {actions && (
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
