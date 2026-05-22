
import { CheckCircle2 } from "lucide-react";interface SuccessMessageProps {
  message: string;
  subMessage?: string;
  className?: string;
}

/**
 * SuccessMessage — inline green confirmation banner.
 * Friendly, non-clinical success feedback.
 */
export function SuccessMessage({
  message,
  subMessage,
  className = "",
}: SuccessMessageProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "flex items-start gap-3 rounded-2xl p-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        background: "linear-gradient(135deg, #ECFBE4 0%, #d4f7c0 100%)",
        border: "1.5px solid #58CC02",
      }}
    >
      <CheckCircle2 size={22} className="text-[#58CC02] mt-0.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <div>
        <p className="font-bold text-[#3d8f00] text-sm">{message}</p>
        {subMessage && (
          <p className="text-[#3d8f00]/70 text-xs mt-0.5">{subMessage}</p>
        )}
      </div>
    </div>
  );
}
