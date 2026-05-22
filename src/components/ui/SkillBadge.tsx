interface SkillBadgeProps {
  /** Skill name */
  skill: string;
  /** Whether the skill is mastered */
  mastered?: boolean;
  className?: string;
}

/**
 * SkillBadge — displays a reading skill with a mastery indicator dot.
 * Green dot = mastered, yellow dot = in progress.
 */
export function SkillBadge({
  skill,
  mastered = false,
  className = "",
}: SkillBadgeProps) {
  return (
    <div
      className={[
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-xs",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        background: mastered ? "#ECFBE4" : "#FFF7D6",
        color: mastered ? "#3d8f00" : "#9A7700",
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ background: mastered ? "#58CC02" : "#FFC800" }}
        aria-hidden="true"
      />
      {skill}

    </div>
  );
}
