import { Lock as LockIcon } from "lucide-react";
interface RewardBadgeProps {
  /** Emoji icon for the badge */
  icon: string;
  /** Badge name */
  name: string;
  /** Whether the badge has been earned */
  earned: boolean;
  /** Optional earned date */
  earnedAt?: string;
  /** Size */
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeConfig = {
  sm: { icon: "text-3xl", iconBox: "w-14 h-14", name: "text-xs", locked: "text-lg" },
  md: { icon: "text-4xl", iconBox: "w-20 h-20", name: "text-sm", locked: "text-xl" },
  lg: { icon: "text-5xl", iconBox: "w-24 h-24", name: "text-base", locked: "text-2xl" },
};

/**
 * RewardBadge — earned/locked badge display for the Treasure Room.
 * Earned = colourful glowing icon.
 * Locked = greyscale with lock overlay.
 */
export function RewardBadge({
  icon,
  name,
  earned,
  earnedAt,
  size = "md",
  className = "",
}: RewardBadgeProps) {
  const s = sizeConfig[size];

  return (
    <div
      className={[
        "flex flex-col items-center gap-2 text-center",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={earned ? `${name} — earned${earnedAt ? ` on ${earnedAt}` : ""}` : `${name} — locked`}
    >
      {/* Icon container */}
      <div className={`${s.iconBox} relative rounded-2xl flex items-center justify-center`}
        style={
          earned
            ? {
                background: "linear-gradient(135deg, #FFC800 0%, #FF9500 100%)",
                boxShadow: "0 4px 16px rgba(255,200,0,0.4)",
              }
            : {
                background: "rgba(175,175,175,0.12)",
                filter: "grayscale(1)",
              }
        }
      >
        <span className={s.icon} aria-hidden="true">{icon}</span>
        {!earned && (
          <span
            className={`absolute bottom-1 right-1 ${s.locked} leading-none`}
            aria-hidden="true"
          >
            <LockIcon size={18} strokeWidth={2} className="text-white" aria-hidden="true" />
          </span>
        )}
      </div>

      {/* Label */}
      <div>
        <p
          className={`font-bold leading-snug ${s.name}`}
          style={{ color: earned ? "#101828" : "#AFAFAF" }}
        >
          {name}
        </p>
        {earned && earnedAt && (
          <p className="text-xs text-green-600 mt-0.5">{earnedAt}</p>
        )}
        {!earned && (
          <p className="text-xs text-gray-400 mt-0.5">Locked</p>
        )}
      </div>
    </div>
  );
}
