import { ReactNode } from "react";

interface PillProps {
  children: ReactNode;
  variant?: "blue" | "green" | "yellow" | "purple" | "coral" | "white" | "dark";
  size?: "sm" | "md";
  className?: string;
}

const variantStyles: Record<string, { bg: string; color: string; border?: string }> = {
  blue:   { bg: "#EAF7FF", color: "#1CB0F6" },
  green:  { bg: "#ECFBE4", color: "#3d8f00" },
  yellow: { bg: "#FFF7D6", color: "#9A7700" },
  purple: { bg: "#F1EDFF", color: "#7C5CFF" },
  coral:  { bg: "#FFE5E5", color: "#CC3030" },
  white:  { bg: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.8)" },
  dark:   { bg: "rgba(8,11,34,0.6)", color: "rgba(255,255,255,0.6)" },
};

const sizeStyles: Record<string, string> = {
  sm: "text-xs px-2 py-0.5",
  md: "text-sm px-3 py-1",
};

/**
 * Pill — small rounded badge/label.
 * Used for skill tags, level indicators, status badges.
 */
export function Pill({
  children,
  variant = "blue",
  size = "sm",
  className = "",
}: PillProps) {
  const style = variantStyles[variant];
  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-full font-semibold leading-none",
        sizeStyles[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ background: style.bg, color: style.color }}
    >
      {children}
    </span>
  );
}
