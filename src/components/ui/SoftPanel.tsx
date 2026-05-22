import { ReactNode } from "react";

type SoftVariant = "blue" | "green" | "yellow" | "purple" | "white";

interface SoftPanelProps {
  children: ReactNode;
  className?: string;
  variant?: SoftVariant;
  rounded?: "lg" | "xl" | "2xl" | "3xl";
}

const variantStyles: Record<SoftVariant, string> = {
  blue:   "bg-surface-blue",
  green:  "bg-surface-green",
  yellow: "bg-surface-yellow",
  purple: "bg-surface-purple",
  white:  "bg-white/60",
};

/**
 * SoftPanel — coloured soft-background panel for learner UI.
 * Lighter than a card, used for inline tips, fact boxes, co-pilot bubbles.
 */
export function SoftPanel({
  children,
  className = "",
  variant = "blue",
  rounded = "2xl",
}: SoftPanelProps) {
  return (
    <div
      className={[
        "p-4",
        `rounded-${rounded}`,
        variantStyles[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
