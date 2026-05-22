import { ReactNode } from "react";

interface ActionCardProps {
  /** Emoji or icon */
  icon: ReactNode;
  title: string;
  description?: string;
  /** CTA button label */
  actionLabel: string;
  onAction: () => void;
  /** Accent colour for button */
  accent?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * ActionCard — card with an icon, title, optional description, and a CTA button.
 * Used for mission cards, recommendation cards, feature highlights.
 */
export function ActionCard({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  accent = "#58CC02",
  disabled = false,
  className = "",
}: ActionCardProps) {
  return (
    <div
      className={[
        "bg-white rounded-3xl border border-gray-100 shadow-sm p-5 flex flex-col gap-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
          style={{ background: `${accent}18` }}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-rocket-navy text-base leading-snug">{title}</p>
          {description && (
            <p className="text-rocket-navy/60 text-sm mt-0.5 leading-snug">{description}</p>
          )}
        </div>
      </div>

      <button
        onClick={onAction}
        disabled={disabled}
        className="w-full py-3 rounded-2xl font-bold text-white text-base transition-all duration-150 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2"
        style={{
          background: disabled ? "#E5E5E5" : accent,
          boxShadow: disabled ? "none" : `0 4px 0 ${darken(accent)}`,
          color: disabled ? "#AFAFAF" : "white",
          cursor: disabled ? "not-allowed" : "pointer",
          outlineColor: accent,
        }}
      >
        {actionLabel}
      </button>
    </div>
  );
}

/** Very simple hex darkening for the button shadow — keeps the component self-contained */
function darken(hex: string): string {
  const map: Record<string, string> = {
    "#58CC02": "#3d8f00",
    "#1CB0F6": "#0d7ab8",
    "#7C5CFF": "#5841c0",
    "#FFC800": "#b38c00",
    "#FF6B6B": "#cc3030",
  };
  return map[hex] ?? "rgba(0,0,0,0.3)";
}
