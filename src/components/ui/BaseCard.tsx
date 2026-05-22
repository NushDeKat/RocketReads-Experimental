import { ReactNode } from "react";

interface BaseCardProps {
  children: ReactNode;
  className?: string;
  /** Padding preset */
  padding?: "none" | "sm" | "md" | "lg";
  onClick?: () => void;
}

const paddingStyles: Record<string, string> = {
  none: "",
  sm:   "p-3",
  md:   "p-5",
  lg:   "p-6",
};

/**
 * BaseCard — white rounded card for learner light surfaces.
 * Use for any floating card on the learner app background.
 */
export function BaseCard({
  children,
  className = "",
  padding = "md",
  onClick,
}: BaseCardProps) {
  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => { if (e.key === "Enter" || e.key === " ") onClick(); }
          : undefined
      }
      className={[
        "bg-white rounded-3xl shadow-sm border border-gray-100",
        "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-rocket-blue",
        onClick ? "cursor-pointer hover:shadow-md transition-shadow" : "",
        paddingStyles[padding],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
