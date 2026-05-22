import { AlertTriangle } from "lucide-react";
interface GentleErrorMessageProps {
  message: string;
  subMessage?: string;
  onRetry?: () => void;
  className?: string;
}

/**
 * GentleErrorMessage — non-harsh error state using warm orange.
 * No harsh red — keeps the learner-friendly tone.
 */
export function GentleErrorMessage({
  message,
  subMessage,
  onRetry,
  className = "",
}: GentleErrorMessageProps) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={[
        "flex items-start gap-3 rounded-2xl p-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        background: "linear-gradient(135deg, #FFF3E0 0%, #FFE5B4 100%)",
        border: "1.5px solid #FF9500",
      }}
    >
      <AlertTriangle size={22} className="text-orange-400 mt-0.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
      <div className="flex-1 min-w-0">
        <p className="font-bold text-[#b85c00] text-sm">{message}</p>
        {subMessage && (
          <p className="text-[#b85c00]/70 text-xs mt-0.5">{subMessage}</p>
        )}
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-2 text-xs font-bold text-[#b85c00] underline underline-offset-2 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9500] rounded"
          >
            Try again →
          </button>
        )}
      </div>
    </div>
  );
}
