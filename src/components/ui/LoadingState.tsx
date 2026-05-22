interface LoadingStateProps {
  message?: string;
  /** Size of spinner */
  size?: "sm" | "md" | "lg";
  dark?: boolean;
  className?: string;
}

const spinnerSize = {
  sm: "w-6 h-6 border-2",
  md: "w-10 h-10 border-3",
  lg: "w-14 h-14 border-4",
};

/**
 * LoadingState — CSS-only animated spinner with optional message.
 * No external animation libraries required.
 */
export function LoadingState({
  message = "Loading...",
  size = "md",
  dark = true,
  className = "",
}: LoadingStateProps) {
  return (
    <div
      className={[
        "flex flex-col items-center justify-center gap-3 py-12",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      role="status"
      aria-label={message}
    >
      {/* CSS-only spinner via inline keyframes — Tailwind animate-spin class */}
      <div
        className={[
          spinnerSize[size],
          "rounded-full animate-spin border-solid",
        ].join(" ")}
        style={{
          borderColor: dark
            ? "rgba(255,255,255,0.12)"
            : "rgba(28,176,246,0.15)",
          borderTopColor: "#1CB0F6",
        }}
        aria-hidden="true"
      />
      {message && (
        <p
          className={`text-sm font-medium ${dark ? "text-white/50" : "text-rocket-navy/50"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
